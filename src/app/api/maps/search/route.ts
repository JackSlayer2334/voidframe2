import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams.get("q");
  const key = process.env.AZURE_MAPS_KEY;

  if (!q) return NextResponse.json({ error: "q query required" }, { status: 400 });
  if (!key) return NextResponse.json({ error: "Missing AZURE_MAPS_KEY" }, { status: 500 });

  try {
    const mapsUrl = `https://atlas.microsoft.com/search/address/json?api-version=1.0&subscription-key=${encodeURIComponent(
      key
    )}&query=${encodeURIComponent(q)}`;

    const res = await fetch(mapsUrl);
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
