"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Role {
  id: string;
  title: string;
  status: string;
  created_at: string;
}

export default function HomePage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/roles").then((r) => r.json()).then((data) => {
      setRoles(data);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Roles</h1>
          <p className="text-sm text-slate-400 mt-1">Train SourceBench on your hiring preferences</p>
        </div>
        <Link
          href="/roles/new"
          className="px-4 py-2 rounded-xl text-sm font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/25 hover:bg-indigo-500/25 hover:border-indigo-500/40 transition-all"
        >
          New role
        </Link>
      </div>

      {loading ? (
        <div className="text-sm text-slate-500">Loading...</div>
      ) : roles.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-500 mb-4">No roles yet</p>
          <Link
            href="/roles/new"
            className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Create your first role to start training
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {roles.map((role) => (
            <Link
              key={role.id}
              href={`/roles/${role.id}`}
              className="flex items-center justify-between px-5 py-4 bg-slate-800/40 border border-slate-700/40 rounded-xl hover:bg-slate-800/60 hover:border-slate-700/60 transition-all group"
            >
              <div>
                <h2 className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                  {role.title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Created {new Date(role.created_at).toLocaleDateString()}
                </p>
              </div>
              <span className="text-xs text-slate-600 group-hover:text-slate-400 transition-colors">→</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
