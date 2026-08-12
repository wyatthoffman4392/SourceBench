import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ roleId: string }> }
) {
  const { roleId } = await params;

  const { data: acc } = await db
    .from("role_accuracy")
    .select("*")
    .eq("role_id", roleId)
    .maybeSingle();

  if (!acc) {
    return NextResponse.json({ error: "No accuracy data" }, { status: 404 });
  }

  return NextResponse.json(acc);
}
