-- SourceBench: Create schema and tables in Supabase
-- Run this in the Supabase SQL editor

CREATE SCHEMA IF NOT EXISTS sourcebench;

-- Companies
CREATE TABLE sourcebench.companies (
  id text PRIMARY KEY,
  name text NOT NULL,
  fingerprint_id text,
  created_at text NOT NULL
);

-- Fingerprints
CREATE TABLE sourcebench.fingerprints (
  id text PRIMARY KEY,
  scope text NOT NULL,          -- 'company' | 'role'
  owner_id text NOT NULL,
  created_at text NOT NULL,
  updated_at text NOT NULL
);

-- Rules
CREATE TABLE sourcebench.rules (
  id text PRIMARY KEY,
  fingerprint_id text NOT NULL REFERENCES sourcebench.fingerprints(id),
  signal text NOT NULL,
  operator text NOT NULL,
  value text NOT NULL,          -- JSON-encoded
  weight double precision NOT NULL,
  confidence double precision NOT NULL DEFAULT 0,
  source text NOT NULL DEFAULT 'inferred',
  learned_at text NOT NULL,
  last_updated text NOT NULL
);

-- Roles
CREATE TABLE sourcebench.roles (
  id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES sourcebench.companies(id),
  title text NOT NULL,
  description text,
  status text NOT NULL DEFAULT 'active',
  fingerprint_id text REFERENCES sourcebench.fingerprints(id),
  needle_job_id integer,
  created_at text NOT NULL
);

-- Candidates
CREATE TABLE sourcebench.candidates (
  id text PRIMARY KEY,
  source text NOT NULL DEFAULT 'synthetic',
  name text NOT NULL,
  headline text NOT NULL,
  location text,
  current_company text,
  current_title text,
  profile_data text NOT NULL,   -- JSON
  work_history text NOT NULL,   -- JSON
  created_at text NOT NULL
);

-- Role-Candidate associations
CREATE TABLE sourcebench.role_candidates (
  id text PRIMARY KEY,
  role_id text NOT NULL REFERENCES sourcebench.roles(id),
  candidate_id text NOT NULL REFERENCES sourcebench.candidates(id),
  order_index integer NOT NULL,
  reviewed boolean NOT NULL DEFAULT false
);

-- Decisions
CREATE TABLE sourcebench.decisions (
  id text PRIMARY KEY,
  role_id text NOT NULL REFERENCES sourcebench.roles(id),
  candidate_id text NOT NULL REFERENCES sourcebench.candidates(id),
  outcome text NOT NULL,        -- 'pass' | 'advance'
  model_prediction text,        -- 'pass' | 'advance'
  prediction_correct boolean,
  created_at text NOT NULL
);

-- Decision reasons
CREATE TABLE sourcebench.decision_reasons (
  id text PRIMARY KEY,
  decision_id text NOT NULL REFERENCES sourcebench.decisions(id),
  tag text NOT NULL,
  freeform text,
  sentiment text NOT NULL       -- 'positive' | 'negative'
);

-- Role accuracy tracking
CREATE TABLE sourcebench.role_accuracy (
  id text PRIMARY KEY,
  role_id text NOT NULL REFERENCES sourcebench.roles(id),
  total_decisions integer NOT NULL DEFAULT 0,
  correct_predictions integer NOT NULL DEFAULT 0,
  accuracy double precision NOT NULL DEFAULT 0,
  streak integer NOT NULL DEFAULT 0,
  best_streak integer NOT NULL DEFAULT 0,
  last_milestone text,
  updated_at text NOT NULL
);

-- Expose the schema to the API (PostgREST / supabase-js)
GRANT USAGE ON SCHEMA sourcebench TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA sourcebench TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA sourcebench GRANT ALL ON TABLES TO anon, authenticated, service_role;

-- Tell PostgREST to expose this schema
-- NOTE: You also need to add 'sourcebench' to the "Exposed schemas" in
-- Supabase Dashboard > Settings > API > Exposed schemas
-- (or set PGRST_DB_SCHEMAS=public,sourcebench)
