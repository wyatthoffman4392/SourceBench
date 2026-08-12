"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface NeedleJob {
  id: number;
  title: string;
  status: string;
  applicant_count?: number;
  description?: string;
  context?: {
    location?: string;
    employment_type?: string;
    role_responsibilities?: string;
    ideal_candidate?: string;
  };
}

type Mode = "choose" | "manual" | "needle";

function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<\/h[1-6]>/gi, "\n\n")
    .replace(/<li>/gi, "- ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export default function NewRolePage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("choose");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [needleJobId, setNeedleJobId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  // Needle state
  const [needleJobs, setNeedleJobs] = useState<NeedleJob[]>([]);
  const [needleLoading, setNeedleLoading] = useState(false);
  const [needleError, setNeedleError] = useState<string | null>(null);
  const [fetchingJob, setFetchingJob] = useState(false);

  async function loadNeedleJobs() {
    setNeedleLoading(true);
    setNeedleError(null);
    try {
      const res = await fetch("/api/needle/jobs");
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.detail || "Failed to fetch jobs");
      }
      const jobs = await res.json();
      setNeedleJobs(jobs);
    } catch (err) {
      setNeedleError(String(err));
    }
    setNeedleLoading(false);
  }

  async function selectNeedleJob(job: NeedleJob) {
    setFetchingJob(true);
    setNeedleJobId(job.id);
    setTitle(job.title);

    // Fetch full job details for description
    try {
      const res = await fetch(`/api/needle/jobs/${job.id}`);
      if (res.ok) {
        const fullJob: NeedleJob = await res.json();
        if (fullJob.description) {
          setDescription(stripHtml(fullJob.description));
        }
      }
    } catch {
      // Fall through — title is already set
    }
    setFetchingJob(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    const res = await fetch("/api/roles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title.trim(),
        description: description.trim(),
        needle_job_id: needleJobId,
      }),
    });

    if (res.ok) {
      const { id } = await res.json();
      router.push(`/roles/${id}`);
    }
    setLoading(false);
  }

  // Chooser screen
  if (mode === "choose") {
    return (
      <div className="max-w-lg">
        <h1 className="text-xl font-bold text-white mb-6">Create a role</h1>
        <div className="space-y-3">
          <button
            onClick={() => {
              setMode("needle");
              loadNeedleJobs();
            }}
            className="w-full flex items-start gap-4 px-5 py-4 bg-slate-800/40 border border-slate-700/40 rounded-xl hover:bg-slate-800/60 hover:border-slate-700/60 transition-all text-left group"
          >
            <span className="text-lg mt-0.5">↓</span>
            <div>
              <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                Import from Needle
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Pull an existing role from your ATS
              </p>
            </div>
          </button>

          <button
            onClick={() => setMode("manual")}
            className="w-full flex items-start gap-4 px-5 py-4 bg-slate-800/40 border border-slate-700/40 rounded-xl hover:bg-slate-800/60 hover:border-slate-700/60 transition-all text-left group"
          >
            <span className="text-lg mt-0.5">+</span>
            <div>
              <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                Create manually
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Enter a title and description
              </p>
            </div>
          </button>
        </div>
      </div>
    );
  }

  // Needle import screen
  if (mode === "needle" && !needleJobId) {
    return (
      <div className="max-w-lg">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-white">Import from Needle</h1>
          <button
            onClick={() => setMode("choose")}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            Back
          </button>
        </div>

        {needleLoading && (
          <div className="text-sm text-slate-500 py-8 text-center">Loading jobs from Needle...</div>
        )}

        {needleError && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400 mb-4">
            {needleError}
          </div>
        )}

        {!needleLoading && !needleError && needleJobs.length === 0 && (
          <div className="text-sm text-slate-500 py-8 text-center">No jobs found in Needle</div>
        )}

        <div className="space-y-2">
          {needleJobs.map((job) => (
            <button
              key={job.id}
              onClick={() => selectNeedleJob(job)}
              className="w-full flex items-center justify-between px-5 py-4 bg-slate-800/40 border border-slate-700/40 rounded-xl hover:bg-slate-800/60 hover:border-slate-700/60 transition-all text-left group"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors truncate">
                  {job.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-[11px] px-1.5 py-0.5 rounded ${
                    job.status === "active"
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-slate-700/50 text-slate-400"
                  }`}>
                    {job.status}
                  </span>
                  {job.applicant_count !== undefined && (
                    <span className="text-xs text-slate-500">{job.applicant_count} candidates</span>
                  )}
                </div>
              </div>
              <span className="text-xs text-slate-600 group-hover:text-slate-400 transition-colors shrink-0 ml-2">
                Select →
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Manual / post-Needle-select form
  return (
    <div className="max-w-lg">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-white">
          {needleJobId ? "Import role" : "Create a role"}
        </h1>
        <button
          onClick={() => {
            setMode("choose");
            setNeedleJobId(null);
            setTitle("");
            setDescription("");
          }}
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          Back
        </button>
      </div>

      {needleJobId && (
        <div className="flex items-center gap-2 mb-5 px-3 py-2 bg-slate-800/40 border border-slate-700/30 rounded-lg">
          <span className="text-[11px] px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300">Needle</span>
          <span className="text-xs text-slate-400">Job #{needleJobId}</span>
        </div>
      )}

      {fetchingJob ? (
        <div className="text-sm text-slate-500 py-8 text-center">Fetching job details...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-1.5">
              Role title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Senior Backend Engineer"
              required
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-slate-600 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1.5">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What does this role involve? Any key requirements?"
              rows={12}
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 resize-y focus:outline-none focus:border-slate-600 transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={!title.trim() || loading}
            className="w-full py-2.5 rounded-xl text-sm font-medium transition-all bg-indigo-500/15 text-indigo-300 border border-indigo-500/25 hover:bg-indigo-500/25 hover:border-indigo-500/40 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {loading ? "Creating..." : needleJobId ? "Import role & generate candidates" : "Create role & generate candidates"}
          </button>
        </form>
      )}
    </div>
  );
}
