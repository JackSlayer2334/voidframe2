import os
import pickle
from typing import List, Dict, Any

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer


class FaissVectorStore:

    def __init__(
        self,
        persist_dir: str,
        model_name: str = "all-MiniLM-L6-v2",
        device: str = "cpu"
    ):

        self.persist_dir = persist_dir
        os.makedirs(self.persist_dir, exist_ok=True)

        print(f"[INFO] Loading embedding model: {model_name}")

        self.model = SentenceTransformer(
            model_name,
            device=device
        )

        self.index = None
        self.metadata: List[Dict[str, Any]] = []

    # ---------------------------------------------------
    # Load Existing Index
    # ---------------------------------------------------

    def safe_load(self) -> bool:

        faiss_path = os.path.join(self.persist_dir, "faiss.index")
        meta_path = os.path.join(self.persist_dir, "metadata.pkl")

        if not os.path.exists(faiss_path):
            print("[WARN] FAISS index file missing.")
            return False

        if not os.path.exists(meta_path):
            print("[WARN] Metadata file missing.")
            return False

        try:
            self.index = faiss.read_index(faiss_path)

            with open(meta_path, "rb") as f:
                self.metadata = pickle.load(f)

            print("[INFO] Vector store loaded successfully.")
            print(f"[INFO] Total vectors: {self.index.ntotal}")

            return True

        except Exception as e:
            print(f"[ERROR] Failed to load vector store: {e}")
            return False

    # ---------------------------------------------------
    # Build Index from Documents
    # ---------------------------------------------------

    def build_from_documents(
        self,
        docs,
        batch_size: int = 32
    ):

        if not docs:
            raise ValueError("No documents provided.")

        print(f"[INFO] Building vector store from {len(docs)} chunks...")

        texts = [doc.page_content for doc in docs]

        # Preserve metadata
        self.metadata = []

        for doc in docs:

            self.metadata.append({
                "text": doc.page_content,
                "metadata": doc.metadata
            })

        # Generate embeddings
        embeddings = self.model.encode(
            texts,
            batch_size=batch_size,
            show_progress_bar=True,
            convert_to_numpy=True,
            normalize_embeddings=True
        ).astype("float32")

        dim = embeddings.shape[1]

        print(f"[INFO] Embedding dimension: {dim}")

        # Cosine similarity index
        self.index = faiss.IndexFlatIP(dim)

        self.index.add(embeddings)

        print(f"[INFO] Added {self.index.ntotal} vectors to FAISS index.")

    # ---------------------------------------------------
    # Save Index
    # ---------------------------------------------------

    def save(self):

        if self.index is None:
            raise ValueError("No FAISS index to save.")

        faiss_path = os.path.join(self.persist_dir, "faiss.index")
        meta_path = os.path.join(self.persist_dir, "metadata.pkl")

        try:

            faiss.write_index(self.index, faiss_path)

            with open(meta_path, "wb") as f:
                pickle.dump(self.metadata, f)

            print("[INFO] Vector store saved successfully.")

        except Exception as e:
            print(f"[ERROR] Failed to save vector store: {e}")

    # ---------------------------------------------------
    # Semantic Search
    # ---------------------------------------------------

    def query(
        self,
        query_text: str,
        top_k: int = 5
    ) -> List[Dict[str, Any]]:

        if self.index is None:
            raise ValueError("FAISS index not loaded.")

        # Query embedding
        query_embedding = self.model.encode(
            [query_text],
            convert_to_numpy=True,
            normalize_embeddings=True
        ).astype("float32")

        scores, indices = self.index.search(query_embedding, top_k)

        results = []

        for score, idx in zip(scores[0], indices[0]):

            if idx < 0:
                continue

            results.append({
                "score": float(score),
                "text": self.metadata[idx]["text"],
                "metadata": self.metadata[idx]["metadata"]
            })

        return results