import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ roleId: string }> }
) {
  const { roleId } = await params;

  const { data: role } = await db
    .from("roles")
    .select("fingerprint_id")
    .eq("id", roleId)
    .maybeSingle();

  if (!role) return NextResponse.json({ error: "Role not found" }, { status: 404 });

  const fpId = role.fingerprint_id;
  if (!fpId) return NextResponse.json({ rules: [] });

  const { data: learnedRules } = await db
    .from("rules")
    .select("*")
    .eq("fingerprint_id", fpId)
    .order("confidence", { ascending: false });

  return NextResponse.json({
    fingerprint_id: fpId,
    rules: (learnedRules ?? []).map((r) => ({
      ...r,
      value: JSON.parse(r.value),
    })),
  });
}
