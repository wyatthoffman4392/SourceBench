import { NextResponse } from "next/server";
import { v4 as uuid } from "uuid";
import { db } from "@/lib/db";
import { generateCandidatesForRole } from "@/lib/candidates/generator";

const DEFAULT_COMPANY_ID = "default-company";
const DEFAULT_COMPANY_NAME = "My Company";

async function ensureDefaultCompany() {
  const { data: existing } = await db
    .from("companies")
    .select("id")
    .eq("id", DEFAULT_COMPANY_ID)
    .maybeSingle();

  if (!existing) {
    const fpId = uuid();
    const now = new Date().toISOString();
    await db.from("fingerprints").insert({
      id: fpId, scope: "company", owner_id: DEFAULT_COMPANY_ID, created_at: now, updated_at: now,
    });
    await db.from("companies").insert({
      id: DEFAULT_COMPANY_ID, name: DEFAULT_COMPANY_NAME, fingerprint_id: fpId, created_at: now,
    });
  }
}

export async function GET() {
  const { data: allRoles } = await db
    .from("roles")
    .select("*")
    .order("created_at", { ascending: false });

  return NextResponse.json(allRoles ?? []);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description, needle_job_id } = body;

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  await ensureDefaultCompany();

  const now = new Date().toISOString();
  const roleId = uuid();
  const fpId = uuid();

  // Create role fingerprint
  await db.from("fingerprints").insert({
    id: fpId, scope: "role", owner_id: roleId, created_at: now, updated_at: now,
  });

  // Create role
  await db.from("roles").insert({
    id: roleId,
    company_id: DEFAULT_COMPANY_ID,
    title,
    description: description || null,
    status: "active",
    fingerprint_id: fpId,
    needle_job_id: needle_job_id || null,
    created_at: now,
  });

  // Initialize accuracy tracking
  await db.from("role_accuracy").insert({
    id: uuid(), role_id: roleId, total_decisions: 0, correct_predictions: 0,
    accuracy: 0, streak: 0, best_streak: 0, updated_at: now,
  });

  // Generate candidates for this role
  const generated = generateCandidatesForRole(15);

  const candidateRows = generated.map((g, i) => ({
    id: g.id,
    source: "synthetic",
    name: g.template.name,
    headline: g.template.headline,
    location: g.template.location,
    current_company: g.template.current_company,
    current_title: g.template.current_title,
    profile_data: JSON.stringify(g.template.profile),
    work_history: JSON.stringify(g.template.work_history),
    created_at: now,
  }));

  const roleCandidateRows = generated.map((g, i) => ({
    id: uuid(),
    role_id: roleId,
    candidate_id: g.id,
    order_index: i,
    reviewed: false,
  }));

  await db.from("candidates").insert(candidateRows);
  await db.from("role_candidates").insert(roleCandidateRows);

  return NextResponse.json({ id: roleId, title, candidateCount: generated.length }, { status: 201 });
}
