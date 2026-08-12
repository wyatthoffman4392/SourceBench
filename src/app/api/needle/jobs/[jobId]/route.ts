import { NextResponse } from "next/server";
import { getJob } from "@/lib/needle";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const { jobId } = await params;

  try {
    const job = await getJob(parseInt(jobId, 10));
    return NextResponse.json(job);
  } catch (error) {
    console.error("Needle get job error:", error);
    return NextResponse.json(
      { error: "Failed to fetch job from Needle", detail: String(error) },
      { status: 502 }
    );
  }
}
