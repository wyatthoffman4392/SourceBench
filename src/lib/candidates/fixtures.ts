import { CandidateTemplate } from "../types";

export const CANDIDATE_TEMPLATES: CandidateTemplate[] = [
  // === JOB HOPPERS ===
  {
    name: "Alex Chen",
    headline: "Full Stack Developer | React & Node.js",
    location: "San Francisco, CA",
    current_company: "Pixel Labs",
    current_title: "Software Engineer",
    work_history: [
      { company: "Pixel Labs", title: "Software Engineer", duration_months: 8, company_type: "startup", industry: "SaaS" },
      { company: "Nova AI", title: "Frontend Developer", duration_months: 6, company_type: "startup", industry: "AI" },
      { company: "QuickShip", title: "Junior Developer", duration_months: 10, company_type: "startup", industry: "logistics" },
      { company: "CodeBrew", title: "Intern → Developer", duration_months: 7, company_type: "startup", industry: "devtools" },
    ],
    profile: { years_experience: 3, shortest_tenure: 6, longest_tenure: 10, avg_tenure: 8, num_positions: 4, company_types: ["startup"], industries: ["SaaS", "AI", "logistics", "devtools"], has_management_exp: false, title_trajectory: "lateral", education_level: "bachelors", skills: ["React", "Node.js", "TypeScript", "MongoDB"] },
  },
  {
    name: "Jordan Rivera",
    headline: "Growth Engineer | Startup Veteran",
    location: "Austin, TX",
    current_company: "Blaze Commerce",
    current_title: "Senior Engineer",
    work_history: [
      { company: "Blaze Commerce", title: "Senior Engineer", duration_months: 9, company_type: "startup", industry: "ecommerce" },
      { company: "RapidScale", title: "Engineer", duration_months: 7, company_type: "startup", industry: "SaaS" },
      { company: "TapPay", title: "Engineer", duration_months: 11, company_type: "startup", industry: "fintech" },
      { company: "Launchpad Inc", title: "Junior Engineer", duration_months: 5, company_type: "startup", industry: "edtech" },
      { company: "DevFirst", title: "Intern", duration_months: 4, company_type: "startup", industry: "devtools" },
    ],
    profile: { years_experience: 3, shortest_tenure: 4, longest_tenure: 11, avg_tenure: 7, num_positions: 5, company_types: ["startup"], industries: ["ecommerce", "SaaS", "fintech", "edtech", "devtools"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["Python", "React", "AWS", "Growth hacking"] },
  },

  // === LIFERS ===
  {
    name: "Margaret O'Brien",
    headline: "Principal Engineer | 12 Years at Salesforce",
    location: "Seattle, WA",
    current_company: "Salesforce",
    current_title: "Principal Software Engineer",
    work_history: [
      { company: "Salesforce", title: "Principal Software Engineer", duration_months: 48, company_type: "enterprise", industry: "SaaS" },
      { company: "Salesforce", title: "Senior Software Engineer", duration_months: 48, company_type: "enterprise", industry: "SaaS" },
      { company: "Salesforce", title: "Software Engineer", duration_months: 48, company_type: "enterprise", industry: "SaaS" },
    ],
    profile: { years_experience: 12, shortest_tenure: 48, longest_tenure: 48, avg_tenure: 48, num_positions: 3, company_types: ["enterprise"], industries: ["SaaS"], has_management_exp: false, title_trajectory: "upward", education_level: "masters", skills: ["Java", "Apex", "System Design", "Distributed Systems"] },
  },
  {
    name: "David Kim",
    headline: "Staff Engineer | Long-tenured Builder",
    location: "Portland, OR",
    current_company: "Intel",
    current_title: "Staff Software Engineer",
    work_history: [
      { company: "Intel", title: "Staff Software Engineer", duration_months: 60, company_type: "enterprise", industry: "devtools" },
      { company: "Intel", title: "Senior Engineer", duration_months: 48, company_type: "enterprise", industry: "devtools" },
    ],
    profile: { years_experience: 9, shortest_tenure: 48, longest_tenure: 60, avg_tenure: 54, num_positions: 2, company_types: ["enterprise"], industries: ["devtools"], has_management_exp: false, title_trajectory: "upward", education_level: "masters", skills: ["C++", "FPGA", "Embedded Systems", "Verilog"] },
  },

  // === FAANG ===
  {
    name: "Priya Sharma",
    headline: "Ex-Google | ML Infrastructure",
    location: "Mountain View, CA",
    current_company: "Google",
    current_title: "Senior Software Engineer, L5",
    work_history: [
      { company: "Google", title: "Senior Software Engineer", duration_months: 36, company_type: "FAANG", industry: "AI" },
      { company: "Google", title: "Software Engineer", duration_months: 24, company_type: "FAANG", industry: "AI" },
      { company: "Microsoft", title: "Software Engineer", duration_months: 24, company_type: "FAANG", industry: "SaaS" },
    ],
    profile: { years_experience: 7, shortest_tenure: 24, longest_tenure: 36, avg_tenure: 28, num_positions: 3, company_types: ["FAANG"], industries: ["AI", "SaaS"], has_management_exp: false, title_trajectory: "upward", education_level: "masters", skills: ["Python", "TensorFlow", "Kubernetes", "System Design", "ML Infra"] },
  },
  {
    name: "Michael Torres",
    headline: "Meta → Netflix | Backend at Scale",
    location: "Los Angeles, CA",
    current_company: "Netflix",
    current_title: "Senior Software Engineer",
    work_history: [
      { company: "Netflix", title: "Senior Software Engineer", duration_months: 30, company_type: "FAANG", industry: "media" },
      { company: "Meta", title: "Software Engineer", duration_months: 28, company_type: "FAANG", industry: "social" },
      { company: "Amazon", title: "SDE I", duration_months: 18, company_type: "FAANG", industry: "ecommerce" },
    ],
    profile: { years_experience: 6, shortest_tenure: 18, longest_tenure: 30, avg_tenure: 25, num_positions: 3, company_types: ["FAANG"], industries: ["media", "social", "ecommerce"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["Java", "Microservices", "Kafka", "Cassandra", "System Design"] },
  },

  // === PURE STARTUP ===
  {
    name: "Sam Nakamura",
    headline: "0 → 1 Engineer | 3x Startup Experience",
    location: "Denver, CO",
    current_company: "Stealth Startup",
    current_title: "Founding Engineer",
    work_history: [
      { company: "Stealth Startup", title: "Founding Engineer", duration_months: 14, company_type: "startup", industry: "AI" },
      { company: "FlowHQ (acquired)", title: "Engineer #3", duration_months: 24, company_type: "startup", industry: "SaaS" },
      { company: "Nomad Labs", title: "Full Stack Engineer", duration_months: 18, company_type: "startup", industry: "fintech" },
    ],
    profile: { years_experience: 5, shortest_tenure: 14, longest_tenure: 24, avg_tenure: 19, num_positions: 3, company_types: ["startup"], industries: ["AI", "SaaS", "fintech"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["TypeScript", "React", "PostgreSQL", "AWS", "Rapid Prototyping"] },
  },
  {
    name: "Lisa Park",
    headline: "Startup Generalist | Product-Minded Engineer",
    location: "New York, NY",
    current_company: "Canopy Health",
    current_title: "Senior Full Stack Engineer",
    work_history: [
      { company: "Canopy Health", title: "Senior Full Stack Engineer", duration_months: 20, company_type: "startup", industry: "healthtech" },
      { company: "Verse (shut down)", title: "Lead Engineer", duration_months: 16, company_type: "startup", industry: "edtech" },
      { company: "BrightPath", title: "Software Engineer", duration_months: 22, company_type: "startup", industry: "SaaS" },
    ],
    profile: { years_experience: 5, shortest_tenure: 16, longest_tenure: 22, avg_tenure: 19, num_positions: 3, company_types: ["startup"], industries: ["healthtech", "edtech", "SaaS"], has_management_exp: true, title_trajectory: "upward", education_level: "bachelors", skills: ["React", "Rails", "PostgreSQL", "Product sense"] },
  },

  // === CAREER CHANGERS ===
  {
    name: "Rachel Foster",
    headline: "Former Teacher → Software Engineer",
    location: "Chicago, IL",
    current_company: "BrightLearn",
    current_title: "Software Engineer",
    work_history: [
      { company: "BrightLearn", title: "Software Engineer", duration_months: 18, company_type: "startup", industry: "edtech" },
      { company: "Coding Bootcamp (Grad)", title: "Student", duration_months: 4, company_type: "agency", industry: "edtech" },
      { company: "Lincoln High School", title: "Math Teacher", duration_months: 60, company_type: "nonprofit", industry: "edtech" },
    ],
    profile: { years_experience: 2, shortest_tenure: 4, longest_tenure: 60, avg_tenure: 27, num_positions: 3, company_types: ["startup", "agency", "nonprofit"], industries: ["edtech"], has_management_exp: false, title_trajectory: "lateral", education_level: "bachelors", skills: ["JavaScript", "Python", "React", "SQL"] },
  },
  {
    name: "Carlos Mendez",
    headline: "Finance → Engineering | Data-Driven Builder",
    location: "Miami, FL",
    current_company: "FinStack",
    current_title: "Backend Engineer",
    work_history: [
      { company: "FinStack", title: "Backend Engineer", duration_months: 14, company_type: "startup", industry: "fintech" },
      { company: "JPMorgan Chase", title: "Quantitative Analyst", duration_months: 36, company_type: "enterprise", industry: "fintech" },
      { company: "Goldman Sachs", title: "Analyst", duration_months: 24, company_type: "enterprise", industry: "fintech" },
    ],
    profile: { years_experience: 6, shortest_tenure: 14, longest_tenure: 36, avg_tenure: 25, num_positions: 3, company_types: ["startup", "enterprise"], industries: ["fintech"], has_management_exp: false, title_trajectory: "lateral", education_level: "masters", skills: ["Python", "SQL", "Go", "Data pipelines", "Financial modeling"] },
  },

  // === MANAGEMENT TRACK ===
  {
    name: "Jennifer Wu",
    headline: "Engineering Manager | Built Teams from 3 → 30",
    location: "San Francisco, CA",
    current_company: "ScaleUp",
    current_title: "Engineering Manager",
    work_history: [
      { company: "ScaleUp", title: "Engineering Manager", duration_months: 30, company_type: "mid_market", industry: "SaaS" },
      { company: "Twilio", title: "Senior Engineer → Tech Lead", duration_months: 36, company_type: "enterprise", industry: "SaaS" },
      { company: "DataDog", title: "Software Engineer", duration_months: 24, company_type: "enterprise", industry: "devtools" },
    ],
    profile: { years_experience: 8, shortest_tenure: 24, longest_tenure: 36, avg_tenure: 30, num_positions: 3, company_types: ["mid_market", "enterprise"], industries: ["SaaS", "devtools"], has_management_exp: true, title_trajectory: "upward", education_level: "bachelors", skills: ["People Management", "System Design", "Python", "Go", "Hiring"] },
  },
  {
    name: "Robert Johnson",
    headline: "VP Engineering | B2B SaaS Leader",
    location: "Boston, MA",
    current_company: "CloudSync",
    current_title: "VP of Engineering",
    work_history: [
      { company: "CloudSync", title: "VP of Engineering", duration_months: 36, company_type: "mid_market", industry: "SaaS" },
      { company: "HubSpot", title: "Director of Engineering", duration_months: 30, company_type: "enterprise", industry: "SaaS" },
      { company: "Drift", title: "Engineering Manager", duration_months: 24, company_type: "mid_market", industry: "SaaS" },
      { company: "Constant Contact", title: "Senior Engineer", duration_months: 30, company_type: "enterprise", industry: "SaaS" },
    ],
    profile: { years_experience: 10, shortest_tenure: 24, longest_tenure: 36, avg_tenure: 30, num_positions: 4, company_types: ["mid_market", "enterprise"], industries: ["SaaS"], has_management_exp: true, title_trajectory: "upward", education_level: "masters", skills: ["Leadership", "Strategy", "Architecture", "Hiring", "P&L"] },
  },

  // === OVERQUALIFIED ===
  {
    name: "Dr. Sarah Lin",
    headline: "Distinguished Engineer | Ex-CTO | PhD CS Stanford",
    location: "Palo Alto, CA",
    current_company: "Advisor / Angel Investor",
    current_title: "Independent",
    work_history: [
      { company: "Nexus Systems (acquired)", title: "CTO", duration_months: 48, company_type: "startup", industry: "AI" },
      { company: "Apple", title: "Distinguished Engineer", duration_months: 60, company_type: "FAANG", industry: "devtools" },
      { company: "Stanford", title: "Research Scientist", duration_months: 36, company_type: "nonprofit", industry: "AI" },
    ],
    profile: { years_experience: 18, shortest_tenure: 36, longest_tenure: 60, avg_tenure: 48, num_positions: 3, company_types: ["startup", "FAANG", "nonprofit"], industries: ["AI", "devtools"], has_management_exp: true, title_trajectory: "upward", education_level: "phd", skills: ["ML", "System Design", "C++", "Leadership", "Research", "Patents"] },
  },
  {
    name: "James Anderson",
    headline: "20+ Years | Architected Systems for 100M+ Users",
    location: "Seattle, WA",
    current_company: "Consulting",
    current_title: "Principal Consultant",
    work_history: [
      { company: "Anderson Consulting", title: "Principal Consultant", duration_months: 24, company_type: "consulting", industry: "SaaS" },
      { company: "Amazon", title: "Principal Engineer", duration_months: 72, company_type: "FAANG", industry: "ecommerce" },
      { company: "Oracle", title: "Senior Staff Engineer", duration_months: 60, company_type: "enterprise", industry: "SaaS" },
      { company: "IBM", title: "Staff Engineer", duration_months: 48, company_type: "enterprise", industry: "SaaS" },
    ],
    profile: { years_experience: 22, shortest_tenure: 24, longest_tenure: 72, avg_tenure: 51, num_positions: 4, company_types: ["consulting", "FAANG", "enterprise"], industries: ["SaaS", "ecommerce"], has_management_exp: true, title_trajectory: "upward", education_level: "masters", skills: ["Java", "Distributed Systems", "Architecture", "Mentorship", "Database Design"] },
  },

  // === UNDERQUALIFIED ===
  {
    name: "Tyler Brooks",
    headline: "Junior Developer | Eager to Learn",
    location: "Nashville, TN",
    current_company: "Freelance",
    current_title: "Freelance Developer",
    work_history: [
      { company: "Freelance", title: "Freelance Developer", duration_months: 6, company_type: "startup", industry: "SaaS" },
      { company: "Local Web Agency", title: "Junior Developer", duration_months: 8, company_type: "agency", industry: "media" },
    ],
    profile: { years_experience: 1, shortest_tenure: 6, longest_tenure: 8, avg_tenure: 7, num_positions: 2, company_types: ["startup", "agency"], industries: ["SaaS", "media"], has_management_exp: false, title_trajectory: "lateral", education_level: "none", skills: ["HTML", "CSS", "JavaScript", "WordPress"] },
  },
  {
    name: "Amanda Price",
    headline: "Recent CS Grad | Looking for First Full-Time Role",
    location: "Columbus, OH",
    current_company: "University Project",
    current_title: "New Grad",
    work_history: [
      { company: "Local Startup", title: "Intern", duration_months: 3, company_type: "startup", industry: "SaaS" },
      { company: "University CS Dept", title: "Teaching Assistant", duration_months: 12, company_type: "nonprofit", industry: "edtech" },
    ],
    profile: { years_experience: 1, shortest_tenure: 3, longest_tenure: 12, avg_tenure: 8, num_positions: 2, company_types: ["startup", "nonprofit"], industries: ["SaaS", "edtech"], has_management_exp: false, title_trajectory: "lateral", education_level: "bachelors", skills: ["Python", "Java", "Data Structures", "Algorithms"] },
  },

  // === STRONG TRAJECTORY ===
  {
    name: "Aisha Patel",
    headline: "IC → Lead → Staff in 5 Years | Infrastructure",
    location: "San Jose, CA",
    current_company: "Stripe",
    current_title: "Staff Engineer",
    work_history: [
      { company: "Stripe", title: "Staff Engineer", duration_months: 24, company_type: "mid_market", industry: "fintech" },
      { company: "Stripe", title: "Senior Engineer", duration_months: 18, company_type: "mid_market", industry: "fintech" },
      { company: "Plaid", title: "Software Engineer", duration_months: 20, company_type: "mid_market", industry: "fintech" },
    ],
    profile: { years_experience: 5, shortest_tenure: 18, longest_tenure: 24, avg_tenure: 21, num_positions: 3, company_types: ["mid_market"], industries: ["fintech"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["Go", "Ruby", "Distributed Systems", "Payment Systems", "API Design"] },
  },
  {
    name: "Marcus Davis",
    headline: "Rapid Growth | Engineer → Manager → Director in 6 Years",
    location: "New York, NY",
    current_company: "Datadog",
    current_title: "Director of Engineering",
    work_history: [
      { company: "Datadog", title: "Director of Engineering", duration_months: 24, company_type: "enterprise", industry: "devtools" },
      { company: "Datadog", title: "Engineering Manager", duration_months: 18, company_type: "enterprise", industry: "devtools" },
      { company: "MongoDB", title: "Senior Engineer", duration_months: 24, company_type: "mid_market", industry: "devtools" },
      { company: "DigitalOcean", title: "Software Engineer", duration_months: 20, company_type: "mid_market", industry: "SaaS" },
    ],
    profile: { years_experience: 7, shortest_tenure: 18, longest_tenure: 24, avg_tenure: 22, num_positions: 4, company_types: ["enterprise", "mid_market"], industries: ["devtools", "SaaS"], has_management_exp: true, title_trajectory: "upward", education_level: "masters", skills: ["Go", "Monitoring", "Team Building", "Infrastructure", "Observability"] },
  },

  // === MID-CAREER SWEET SPOT ===
  {
    name: "Emily Zhang",
    headline: "Senior Backend Engineer | 5 Years | Fintech Focus",
    location: "San Francisco, CA",
    current_company: "Brex",
    current_title: "Senior Software Engineer",
    work_history: [
      { company: "Brex", title: "Senior Software Engineer", duration_months: 24, company_type: "mid_market", industry: "fintech" },
      { company: "Square", title: "Software Engineer", duration_months: 30, company_type: "mid_market", industry: "fintech" },
    ],
    profile: { years_experience: 5, shortest_tenure: 24, longest_tenure: 30, avg_tenure: 27, num_positions: 2, company_types: ["mid_market"], industries: ["fintech"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["Kotlin", "Java", "PostgreSQL", "Microservices", "Payment Systems"] },
  },
  {
    name: "Nathan Cole",
    headline: "Full Stack Engineer | SaaS B2B | 6 Years",
    location: "Remote",
    current_company: "Notion",
    current_title: "Software Engineer",
    work_history: [
      { company: "Notion", title: "Software Engineer", duration_months: 24, company_type: "mid_market", industry: "SaaS" },
      { company: "Figma", title: "Software Engineer", duration_months: 24, company_type: "mid_market", industry: "devtools" },
      { company: "Webflow", title: "Junior Engineer", duration_months: 24, company_type: "startup", industry: "SaaS" },
    ],
    profile: { years_experience: 6, shortest_tenure: 24, longest_tenure: 24, avg_tenure: 24, num_positions: 3, company_types: ["mid_market", "startup"], industries: ["SaaS", "devtools"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"] },
  },

  // === CONSULTING / AGENCY ===
  {
    name: "Diana Russo",
    headline: "Tech Lead | Consulting Background | 10+ Clients",
    location: "Washington, DC",
    current_company: "Thoughtworks",
    current_title: "Lead Consultant",
    work_history: [
      { company: "Thoughtworks", title: "Lead Consultant", duration_months: 36, company_type: "consulting", industry: "SaaS" },
      { company: "Accenture", title: "Senior Developer", duration_months: 30, company_type: "consulting", industry: "SaaS" },
      { company: "Deloitte Digital", title: "Developer", duration_months: 24, company_type: "consulting", industry: "SaaS" },
    ],
    profile: { years_experience: 8, shortest_tenure: 24, longest_tenure: 36, avg_tenure: 30, num_positions: 3, company_types: ["consulting"], industries: ["SaaS"], has_management_exp: true, title_trajectory: "upward", education_level: "masters", skills: ["Java", "Spring", "AWS", "Agile", "Client Management"] },
  },

  // === MIXED / INTERESTING PROFILES ===
  {
    name: "Kevin Okafor",
    headline: "FAANG → Startup | Backend & Infra",
    location: "Austin, TX",
    current_company: "Series A Startup",
    current_title: "Staff Engineer",
    work_history: [
      { company: "Ramp (Series A)", title: "Staff Engineer", duration_months: 18, company_type: "startup", industry: "fintech" },
      { company: "Google", title: "Senior Software Engineer", duration_months: 36, company_type: "FAANG", industry: "SaaS" },
      { company: "Microsoft", title: "Software Engineer", duration_months: 24, company_type: "FAANG", industry: "SaaS" },
    ],
    profile: { years_experience: 7, shortest_tenure: 18, longest_tenure: 36, avg_tenure: 26, num_positions: 3, company_types: ["startup", "FAANG"], industries: ["fintech", "SaaS"], has_management_exp: false, title_trajectory: "upward", education_level: "masters", skills: ["Go", "Python", "Kubernetes", "Infrastructure", "System Design"] },
  },
  {
    name: "Sophie Bernard",
    headline: "Security Engineer | Startup + Enterprise Mix",
    location: "Remote",
    current_company: "CrowdStrike",
    current_title: "Senior Security Engineer",
    work_history: [
      { company: "CrowdStrike", title: "Senior Security Engineer", duration_months: 28, company_type: "enterprise", industry: "cybersecurity" },
      { company: "Snyk", title: "Security Engineer", duration_months: 20, company_type: "mid_market", industry: "cybersecurity" },
      { company: "Small Security Consultancy", title: "Pen Tester", duration_months: 18, company_type: "consulting", industry: "cybersecurity" },
    ],
    profile: { years_experience: 6, shortest_tenure: 18, longest_tenure: 28, avg_tenure: 22, num_positions: 3, company_types: ["enterprise", "mid_market", "consulting"], industries: ["cybersecurity"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["AppSec", "Penetration Testing", "AWS Security", "SAST/DAST", "Threat Modeling"] },
  },
  {
    name: "Ryan Tanaka",
    headline: "Mobile Engineer | iOS & Android | Gaming Background",
    location: "Los Angeles, CA",
    current_company: "Scopely",
    current_title: "Senior Mobile Engineer",
    work_history: [
      { company: "Scopely", title: "Senior Mobile Engineer", duration_months: 30, company_type: "mid_market", industry: "gaming" },
      { company: "Riot Games", title: "Mobile Developer", duration_months: 24, company_type: "enterprise", industry: "gaming" },
      { company: "Indie Studio", title: "Game Developer", duration_months: 18, company_type: "startup", industry: "gaming" },
    ],
    profile: { years_experience: 6, shortest_tenure: 18, longest_tenure: 30, avg_tenure: 24, num_positions: 3, company_types: ["mid_market", "enterprise", "startup"], industries: ["gaming"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["Swift", "Kotlin", "Unity", "C#", "Mobile Architecture"] },
  },
  {
    name: "Laura Mitchell",
    headline: "Data Engineer | Healthcare + Biotech",
    location: "Boston, MA",
    current_company: "Tempus",
    current_title: "Senior Data Engineer",
    work_history: [
      { company: "Tempus", title: "Senior Data Engineer", duration_months: 28, company_type: "mid_market", industry: "healthtech" },
      { company: "Moderna", title: "Data Engineer", duration_months: 22, company_type: "enterprise", industry: "healthtech" },
      { company: "Flatiron Health", title: "Junior Data Engineer", duration_months: 18, company_type: "mid_market", industry: "healthtech" },
    ],
    profile: { years_experience: 6, shortest_tenure: 18, longest_tenure: 28, avg_tenure: 23, num_positions: 3, company_types: ["mid_market", "enterprise"], industries: ["healthtech"], has_management_exp: false, title_trajectory: "upward", education_level: "masters", skills: ["Python", "Spark", "Airflow", "SQL", "HIPAA", "Data Pipelines"] },
  },
  {
    name: "Chris Nguyen",
    headline: "DevOps / SRE | Cloud Native",
    location: "Portland, OR",
    current_company: "HashiCorp",
    current_title: "Senior SRE",
    work_history: [
      { company: "HashiCorp", title: "Senior SRE", duration_months: 24, company_type: "mid_market", industry: "devtools" },
      { company: "Cloudflare", title: "SRE", duration_months: 20, company_type: "mid_market", industry: "cybersecurity" },
      { company: "DigitalOcean", title: "Systems Engineer", duration_months: 24, company_type: "mid_market", industry: "SaaS" },
    ],
    profile: { years_experience: 6, shortest_tenure: 20, longest_tenure: 24, avg_tenure: 23, num_positions: 3, company_types: ["mid_market"], industries: ["devtools", "cybersecurity", "SaaS"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["Terraform", "Kubernetes", "AWS", "Go", "Monitoring", "Incident Response"] },
  },
  {
    name: "Olivia Green",
    headline: "Frontend Specialist | Design Systems | Accessibility",
    location: "Remote",
    current_company: "Vercel",
    current_title: "Senior Frontend Engineer",
    work_history: [
      { company: "Vercel", title: "Senior Frontend Engineer", duration_months: 22, company_type: "mid_market", industry: "devtools" },
      { company: "Shopify", title: "Frontend Engineer", duration_months: 30, company_type: "enterprise", industry: "ecommerce" },
      { company: "Design Agency", title: "UI Developer", duration_months: 18, company_type: "agency", industry: "media" },
    ],
    profile: { years_experience: 6, shortest_tenure: 18, longest_tenure: 30, avg_tenure: 23, num_positions: 3, company_types: ["mid_market", "enterprise", "agency"], industries: ["devtools", "ecommerce", "media"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["React", "TypeScript", "CSS", "Design Systems", "Accessibility", "Next.js"] },
  },
  {
    name: "Daniel Brown",
    headline: "Blockchain Engineer | Web3 → Traditional Finance",
    location: "New York, NY",
    current_company: "Coinbase",
    current_title: "Senior Protocol Engineer",
    work_history: [
      { company: "Coinbase", title: "Senior Protocol Engineer", duration_months: 20, company_type: "mid_market", industry: "crypto" },
      { company: "Uniswap Labs", title: "Smart Contract Developer", duration_months: 14, company_type: "startup", industry: "crypto" },
      { company: "ConsenSys", title: "Solidity Developer", duration_months: 16, company_type: "startup", industry: "crypto" },
    ],
    profile: { years_experience: 4, shortest_tenure: 14, longest_tenure: 20, avg_tenure: 17, num_positions: 3, company_types: ["mid_market", "startup"], industries: ["crypto"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["Solidity", "Rust", "TypeScript", "Smart Contracts", "DeFi"] },
  },
  {
    name: "Maria Gonzalez",
    headline: "ML Engineer | NLP Focus | PhD Dropout",
    location: "San Francisco, CA",
    current_company: "Anthropic",
    current_title: "ML Engineer",
    work_history: [
      { company: "Anthropic", title: "ML Engineer", duration_months: 18, company_type: "startup", industry: "AI" },
      { company: "OpenAI", title: "Research Engineer", duration_months: 22, company_type: "startup", industry: "AI" },
      { company: "UC Berkeley (PhD, incomplete)", title: "Researcher", duration_months: 30, company_type: "nonprofit", industry: "AI" },
    ],
    profile: { years_experience: 6, shortest_tenure: 18, longest_tenure: 30, avg_tenure: 23, num_positions: 3, company_types: ["startup", "nonprofit"], industries: ["AI"], has_management_exp: false, title_trajectory: "upward", education_level: "masters", skills: ["PyTorch", "Transformers", "NLP", "Python", "RLHF", "Distributed Training"] },
  },
  {
    name: "Brandon Lee",
    headline: "QA → SDET → Backend Engineer | Testing Mindset",
    location: "Atlanta, GA",
    current_company: "Mailchimp",
    current_title: "Backend Engineer",
    work_history: [
      { company: "Mailchimp", title: "Backend Engineer", duration_months: 22, company_type: "mid_market", industry: "SaaS" },
      { company: "NCR", title: "SDET", duration_months: 24, company_type: "enterprise", industry: "fintech" },
      { company: "Local Software Co", title: "QA Engineer", duration_months: 18, company_type: "mid_market", industry: "SaaS" },
    ],
    profile: { years_experience: 5, shortest_tenure: 18, longest_tenure: 24, avg_tenure: 21, num_positions: 3, company_types: ["mid_market", "enterprise"], industries: ["SaaS", "fintech"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["Python", "Java", "Testing", "CI/CD", "Selenium", "API Design"] },
  },
  {
    name: "Elena Volkov",
    headline: "Platform Engineer | International Experience | Rust Enthusiast",
    location: "Remote (Berlin → US)",
    current_company: "Fly.io",
    current_title: "Platform Engineer",
    work_history: [
      { company: "Fly.io", title: "Platform Engineer", duration_months: 16, company_type: "startup", industry: "devtools" },
      { company: "Zalando (Berlin)", title: "Senior Backend Engineer", duration_months: 30, company_type: "enterprise", industry: "ecommerce" },
      { company: "SoundCloud (Berlin)", title: "Backend Engineer", duration_months: 24, company_type: "mid_market", industry: "media" },
    ],
    profile: { years_experience: 6, shortest_tenure: 16, longest_tenure: 30, avg_tenure: 23, num_positions: 3, company_types: ["startup", "enterprise", "mid_market"], industries: ["devtools", "ecommerce", "media"], has_management_exp: false, title_trajectory: "upward", education_level: "masters", skills: ["Rust", "Go", "Kubernetes", "Linux", "Networking", "Distributed Systems"] },
  },
  {
    name: "Jason Wright",
    headline: "Downward Trajectory | Senior → Mid-Level Moves",
    location: "Phoenix, AZ",
    current_company: "Regional Tech Co",
    current_title: "Software Developer",
    work_history: [
      { company: "Regional Tech Co", title: "Software Developer", duration_months: 14, company_type: "mid_market", industry: "SaaS" },
      { company: "Previous Startup (laid off)", title: "Software Developer", duration_months: 10, company_type: "startup", industry: "ecommerce" },
      { company: "Mid-Size Corp", title: "Senior Engineer", duration_months: 24, company_type: "mid_market", industry: "SaaS" },
      { company: "Tech Startup", title: "Lead Engineer", duration_months: 18, company_type: "startup", industry: "SaaS" },
    ],
    profile: { years_experience: 6, shortest_tenure: 10, longest_tenure: 24, avg_tenure: 17, num_positions: 4, company_types: ["mid_market", "startup"], industries: ["SaaS", "ecommerce"], has_management_exp: true, title_trajectory: "downward", education_level: "bachelors", skills: ["Java", "Python", "React", "SQL", "AWS"] },
  },
  {
    name: "Heather Adams",
    headline: "Product Engineer | Design + Code",
    location: "Brooklyn, NY",
    current_company: "Linear",
    current_title: "Product Engineer",
    work_history: [
      { company: "Linear", title: "Product Engineer", duration_months: 20, company_type: "startup", industry: "devtools" },
      { company: "Loom", title: "Frontend Engineer", duration_months: 22, company_type: "startup", industry: "SaaS" },
      { company: "InVision", title: "UI Engineer", duration_months: 18, company_type: "mid_market", industry: "devtools" },
    ],
    profile: { years_experience: 5, shortest_tenure: 18, longest_tenure: 22, avg_tenure: 20, num_positions: 3, company_types: ["startup", "mid_market"], industries: ["devtools", "SaaS"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["TypeScript", "React", "CSS", "Figma", "Animation", "Product Thinking"] },
  },
  {
    name: "Patrick Sullivan",
    headline: "Enterprise Java → Cloud Native | Steady Growth",
    location: "Dallas, TX",
    current_company: "VMware",
    current_title: "Senior Cloud Engineer",
    work_history: [
      { company: "VMware", title: "Senior Cloud Engineer", duration_months: 30, company_type: "enterprise", industry: "SaaS" },
      { company: "Red Hat", title: "Software Engineer", duration_months: 36, company_type: "enterprise", industry: "devtools" },
      { company: "Local Enterprise", title: "Java Developer", duration_months: 30, company_type: "enterprise", industry: "SaaS" },
    ],
    profile: { years_experience: 8, shortest_tenure: 30, longest_tenure: 36, avg_tenure: 32, num_positions: 3, company_types: ["enterprise"], industries: ["SaaS", "devtools"], has_management_exp: false, title_trajectory: "upward", education_level: "bachelors", skills: ["Java", "Spring Boot", "Kubernetes", "Cloud Foundry", "Microservices"] },
  },
];
