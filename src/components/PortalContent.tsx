'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, User } from '@/lib/auth';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useDocuments, UploadedDocument } from '@/contexts/DocumentContext';

/* ======================================================================
   WRAPPER – DECIDES WHICH DASHBOARD TO SHOW
====================================================================== */
const PortalContent: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!auth.isAuthenticated()) {
      router.push('/login');
      return;
    }
    setUser(auth.getUser());
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="page-wrapper">
        <Navigation />
        <main className="page-content flex items-center justify-center">
          <div className="text-white text-xl animate-pulse">Loading...</div>
        </main>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="page-wrapper">
      <Navigation />
      <main className="page-content">
        <div className="section-wrapper">
          <div className="section-content">
            {user.role === 'mdoner' ? <MDoNERDashboard /> : <ClientDashboard />}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

/* ======================================================================
   ADMIN (MDoNER) DASHBOARD
====================================================================== */
const MDoNERDashboard: React.FC = () => {
  const { getAllDocuments, updateDocumentStatus } = useDocuments();
  const [selectedFilter, setSelectedFilter] = useState<'all' | UploadedDocument['status']>('all');

  const all = getAllDocuments();

  const filtered =
    selectedFilter === 'all' ? all : all.filter(doc => doc.status === selectedFilter);

  const counts = {
    pending: all.filter(d => d.status === 'pending').length,
    'under-review': all.filter(d => d.status === 'under-review').length,
    approved: all.filter(d => d.status === 'approved').length,
    rejected: all.filter(d => d.status === 'rejected').length,
    viewed: all.filter(d => d.status === 'viewed').length,
  };

  const handleStatusUpdate = (id: string, status: UploadedDocument['status']) => {
    const msg = {
      pending: 'Pending review.',
      viewed: 'Document viewed.',
      'under-review': 'Review started.',
      approved: 'Approved successfully.',
      rejected: 'Rejected due to issues.',
    };
    updateDocumentStatus(id, status, msg[status], {
      name: "MDoNER Admin",
      email: "admin@mdoner.gov.in",
    });
  };

  return (
    <div className="w-full">
      {/* Title */}
      <h2 className="heading-lg text-white mb-10">📊 MDoNER Dashboard</h2>

      {/* Status Cards */}
      <div className="grid md:grid-cols-5 gap-6 mb-12">
        {Object.entries(counts).map(([key, val]) => (
          <div
            key={key}
            className="card-default"
          >
            <p className="text-secondary text-sm capitalize">{key.replace('-', ' ')}</p>
            <p className="text-4xl font-bold text-blue-400 mt-1">{val}</p>
          </div>
        ))}
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {['all', ...Object.keys(counts)].map(f => (
          <button
            key={f}
            onClick={() => setSelectedFilter(f as any)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedFilter === f
                ? 'btn-primary'
                : 'btn-secondary'
            }`}
          >
            {f.toString().replace('-', ' ').toUpperCase()}
          </button>
        ))}
      </div>

      {/* Document List */}
      <div className="space-y-4">
        {filtered.map(doc => (
          <div
            key={doc.id}
            className="card-default"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-primary text-lg font-semibold">{doc.name}</p>
                <p className="text-secondary text-sm mt-1">{doc.uploadDate}</p>
                <p className="text-tertiary text-xs">
                  Uploaded by: {doc.uploadedBy?.name || 'Client'}
                </p>
              </div>
            </div>

            <div className="flex gap-2 mt-4 flex-wrap">
              <button
                onClick={() => handleStatusUpdate(doc.id, 'viewed')}
                className="btn-base bg-blue-600/20 text-blue-400 hover:bg-blue-600/30"
              >
                Viewed
              </button>
              <button
                onClick={() => handleStatusUpdate(doc.id, 'under-review')}
                className="btn-base bg-purple-600/20 text-purple-300 hover:bg-purple-600/30"
              >
                Review
              </button>
              <button
                onClick={() => handleStatusUpdate(doc.id, 'approved')}
                className="btn-base bg-green-600/20 text-green-300 hover:bg-green-600/30"
              >
                Approve
              </button>
              <button
                onClick={() => handleStatusUpdate(doc.id, 'rejected')}
                className="btn-base bg-red-600/20 text-red-300 hover:bg-red-600/40"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ======================================================================
   CLIENT DASHBOARD (UPLOAD + AI ANALYSIS)
====================================================================== */
const ClientDashboard: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] =
    useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [evaluation, setEvaluation] = useState<any>(null);
  const [issues, setIssues] = useState<any[]>([]);
  const [reviewedPdfUrl, setReviewedPdfUrl] = useState<string | null>(null);

  const { addDocument, getClientDocuments } = useDocuments();
  const user = auth.getUser();
  const myDocs = user ? getClientDocuments(user.email) : [];

  const handleUpload = async () => {
    if (!selectedFile) return
    setUploadStatus("uploading");

    try {
      // FASTAPI upload
      const form = new FormData();
      form.append("file", selectedFile);

      const res = await fetch("http://localhost:8000/upload_dpr", {
        method: "POST",
        body: form,
      });

      const data = await res.json();
      if (!res.ok) throw new Error("AI server failed");

      setEvaluation(data.evaluation);
      setIssues(data.issues);
      setReviewedPdfUrl(`http://localhost:8000/${data.highlighted_pdf}`);

      // Save to Node backend
      const backend = new FormData();
      backend.append("file", selectedFile);
      backend.append("title", selectedFile.name);
      backend.append("analysis", JSON.stringify(data));

      await fetch("http://localhost:3001/api/dpr/upload", {
        method: "POST",
        body: backend,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      // Local UI state
      addDocument({
        name: selectedFile.name,
        size: selectedFile.size,
        status: "pending",
        uploadDate: new Date().toISOString(),
        reviewerComments: "AI Reviewed",
        evaluationData: data,
        uploadedBy: {
          name: user?.name || "Client",
          email: user?.email || "",
        },
      });

      setUploadStatus("success");
    } catch (err) {
      console.error(err);
      setUploadStatus("error");
    }
  };

  return (
    <div className="w-full">
      <h2 className="heading-lg text-primary mb-8">📄 Client Dashboard</h2>

      {/* Upload Card */}
      <div className="card-default mb-8">
        <p className="text-secondary mb-3">Upload your DPR PDF file</p>

        <label className="block w-full p-6 border-2 border-dashed border-blue-600/50 rounded-xl bg-blue-600/5 text-center text-secondary cursor-pointer hover:bg-blue-600/10 transition">
          {selectedFile ? selectedFile.name : "Click to select a PDF"}
          <input
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={e => setSelectedFile(e.target.files?.[0] || null)}
          />
        </label>

        {selectedFile && (
          <button
            onClick={handleUpload}
            className="btn-primary mt-6 w-full"
            disabled={uploadStatus === "uploading"}
          >
            {uploadStatus === "uploading" ? "Analyzing..." : "Upload & Analyze"}
          </button>
        )}
      </div>

      {/* AI Report */}
      {evaluation && (
        <div className="card-default mb-8">
          <h3 className="heading-md text-primary font-semibold mb-4">AI Evaluation Report</h3>
          <pre className="whitespace-pre-wrap text-secondary bg-black/40 p-6 rounded-lg overflow-auto max-h-96">
            {evaluation}
          </pre>
        </div>
      )}

      {/* PDF Preview */}
      {reviewedPdfUrl && (
        <div className="mb-8">
          <h3 className="heading-md text-primary font-semibold mb-3">Highlighted PDF</h3>

          <iframe
            src={reviewedPdfUrl}
            className="w-full h-[600px] rounded-xl border border-blue-600/30"
          />

          <a
            target="_blank"
            href={reviewedPdfUrl}
            className="btn-primary mt-4 inline-flex"
          >
            ⬇️ Download Reviewed PDF
          </a>
        </div>
      )}
    </div>
  );
};

export default PortalContent;
