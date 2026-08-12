import { NextResponse } from "next/server";
import { listJobs } from "@/lib/needle";

export async function GET() {
  try {
    const jobs = await listJobs();
    return NextResponse.json(jobs);
  } catch (error) {
    console.error("Needle list jobs error:", error);
    return NextResponse.json(
      { error: "Failed to fetch jobs from Needle", detail: String(error) },
      { status: 502 }
    );
  }
}
