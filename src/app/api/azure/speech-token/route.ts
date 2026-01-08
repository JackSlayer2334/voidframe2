import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const region = process.env.AZURE_SPEECH_REGION;
  const key = process.env.AZURE_SPEECH_KEY;

  if (!region || !key) {
    return NextResponse.json({ error: "Missing AZURE_SPEECH_REGION or AZURE_SPEECH_KEY" }, { status: 500 });
  }

  try {
    const tokenRes = await fetch(`https://${region}.api.cognitive.microsoft.com/sts/v1.0/issueToken`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
      },
    });

    if (!tokenRes.ok) {
      const text = await tokenRes.text();
      return NextResponse.json({ error: text }, { status: tokenRes.status });
    }

    const token = await tokenRes.text();
    return NextResponse.json({ token, region });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
