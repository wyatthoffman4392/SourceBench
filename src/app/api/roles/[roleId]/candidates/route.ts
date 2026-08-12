import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ roleId: string }> }
) {
  const { roleId } = await params;
  const url = new URL(request.url);
  const next = url.searchParams.get("next");

  if (next === "true") {
    // Get next unreviewed candidate
    const { data: rcList } = await db
      .from("role_candidates")
      .select("candidate_id")
      .eq("role_id", roleId)
      .eq("reviewed", false)
      .order("order_index", { ascending: true })
      .limit(1);

    if (!rcList || rcList.length === 0) {
      return NextResponse.json({ done: true, candidate: null });
    }

    const { data: candidate } = await db
      .from("candidates")
      .select("*")
      .eq("id", rcList[0].candidate_id)
      .maybeSingle();

    if (!candidate) {
      return NextResponse.json({ error: "Candidate not found" }, { status: 404 });
    }

    // Count remaining unreviewed (minus the current one)
    const { count } = await db
      .from("role_candidates")
      .select("id", { count: "exact", head: true })
      .eq("role_id", roleId)
      .eq("reviewed", false);

    return NextResponse.json({
      done: false,
      candidate: {
        ...candidate,
        profile_data: JSON.parse(candidate.profile_data),
        work_history: JSON.parse(candidate.work_history),
      },
      remaining: (count ?? 1) - 1,
    });
  }

  // Get all candidates for this role (join via role_candidates)
  const { data: rcAll } = await db
    .from("role_candidates")
    .select("order_index, reviewed, candidate_id, candidates(*)")
    .eq("role_id", roleId)
    .order("order_index", { ascending: true });

  return NextResponse.json(
    (rcAll ?? []).map((r) => {
      const c = r.candidates as unknown as Record<string, unknown>;
      return {
        ...c,
        profile_data: JSON.parse(c.profile_data as string),
        work_history: JSON.parse(c.work_history as string),
        reviewed: r.reviewed,
      };
    })
  );
}
