export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arawal.vercel.app";

export const identity = {
  name: "Arawal Shukla",
  shortRole: "Computer Science Undergraduate · AI Systems · Scientific Machine Learning",
  statement: "Researcher, engineer, and builder of adaptive intelligent systems.",
  education: "B.Tech Computer Science and Engineering, VIT Chennai · Expected 2028",
  location: "Chennai, India",
  personalEmail: "arawalnasa@gmail.com",
  collegeEmail: "arawal.shukla2024@vitstudent.ac.in",
  github: "https://github.com/Arawal123",
  linkedin: "https://www.linkedin.com/in/arawal-shukla-63a140216/",
  cv: "https://drive.google.com/file/d/1kXcM9TLz69OhF7ZnQ5vz8IEj5vJJDRkj/view?usp=sharing"
} as const;

export type ResearchProject = {
  slug: "vara-pinn" | "safegraph-cav";
  acronym: string;
  title: string;
  thesis: string;
  question: string;
  why: string;
  contribution: string;
  personalContribution: string;
  year: string;
  status: "Preprint" | "Submitted" | "Under Review" | "Accepted";
  venue: string;
  role: string;
  people: string[];
  tags: string[];
  repository: string;
  architecture: string[];
  methodology: { label: string; value: string }[];
  metrics: { value: string; label: string; context: string }[];
  evidence: string[];
  ablations: string[];
  failures: string[];
  limitations: string[];
  reproducibility: string[];
  lastUpdated: string;
};

export const researchProjects: ResearchProject[] = [
  {
    slug: "vara-pinn",
    acronym: "VARA-PINN",
    title: "Variable-Aware Regional Adaptive Control for Physics-Informed Neural Networks",
    thesis: "A guarded feedback controller that diagnoses where and which physical channel is failing before making a bounded intervention around ordinary PINN training.",
    question: "Can a PINN adapt locally without hiding damage to other physical objectives—or confusing a lower aggregate loss with a better physical solution?",
    why: "Global losses can look satisfactory while a pressure, velocity, vorticity, or residual field remains wrong in a small region. Residual-only refinement preserves location but collapses the identity of the physical channel that is failing.",
    contribution: "VARA preserves the channel × region structure of failure, proposes local sampling or loss-emphasis actions, screens compatibility, compares each action with a matched neutral trajectory, and rolls back model, optimizer, controller, sampler, and random state when protected objectives deteriorate.",
    personalContribution: "Formulated the controller, built the modular research codebase and benchmark harness, developed guarded probes and rollback, ran multi-seed and cross-PDE studies, audited fairness and leakage boundaries, and prepared the manuscript evidence package under Prof. Gopal Chandra Shit’s supervision.",
    year: "2026",
    status: "Submitted",
    venue: "Engineering Applications of Artificial Intelligence (Elsevier)",
    role: "Primary researcher and engineer",
    people: ["Supervisor: Prof. Gopal Chandra Shit"],
    tags: ["Scientific ML", "PINNs", "Adaptive training", "Multi-objective control", "Reproducibility"],
    repository: "https://github.com/Arawal123/VARA-PINN-v3",
    architecture: [
      "Standard PINN training state",
      "Channel-specific regional diagnostics",
      "Persistent weak variable–region pairs",
      "Bounded sampling or objective actions",
      "Gradient compatibility screening",
      "Matched neutral and action probes",
      "Target gain with protected-metric guards",
      "Accept, reject, or full-state rollback"
    ],
    methodology: [
      { label: "Benchmarks", value: "Kovasznay flow; lid-driven cavity with Reynolds continuation; Allen–Cahn; advection–diffusion; Taylor–Green; Cahn–Hilliard stress studies." },
      { label: "Budgets", value: "Explicit separation of equal steps, collocation evaluations, and wall time; reference fields kept outside controller signals unless a study was explicitly labelled." },
      { label: "Evaluation", value: "Repeated-seed comparisons, matched probes, baselines, one-factor sensitivity, paired bootstrap intervals, and Wilcoxon summaries where supported." },
      { label: "Controls", value: "Conserved sampling mass, mean-normalized multipliers, trust-radius limits, Pareto-style guards, snapshot/rollback, and full experiment logging." }
    ],
    metrics: [
      { value: "33–46%", label: "mean reductions", context: "Relative to the matched baseline, reported five-seed Kovasznay means fell by approximately 33–46% across velocity, pressure, vorticity, residual, and the global objective." },
      { value: "9.1% / 26.2%", label: "cavity reconstruction gains", context: "Lower full-field velocity L2 / sparse-velocity MSE at Re=100 with 2% sparse CFD, across five seeds." },
      { value: "29/35 · 35/35", label: "paired metric wins", context: "Allen–Cahn / advection–diffusion; reported mean normalized reductions were 35.1% / 58.6%." },
      { value: "22/39", label: "variable-awareness wins", context: "Full VARA versus regional control without variable identity; +1.6% average, showing a smaller incremental multi-field effect." }
    ],
    evidence: [
      "Re=100/400/1000 continuation produced 9/9 sparse-velocity-MSE wins and 8/9 full-velocity-L2 wins.",
      "A single-seed Re=100–10,000 stress trace favoured VARA in 14/15 reference-free aggregates.",
      "The Re=5000 reversal, where VARA was 13.8% worse, remained in the record.",
      "Reported runtime varied by protocol: some matched cavity schedules were 2.6–4.9% faster, while transient raw runs were about 9% slower."
    ],
    ablations: [
      "Regional guarded allocation explained most of the gain; variable identity added a smaller benefit in the cavity ablation.",
      "Scalar PDEs do not receive the same channel-identity benefit as multi-field systems.",
      "Hard-boundary and streamfunction formulations were treated as formulation changes, not controller gains."
    ],
    failures: [
      "A technically appealing hard-boundary cavity formulation was reverted when it changed the problem rather than isolating the controller effect.",
      "L-BFGS refinements and final physics repair were separated in compute accounting instead of folded into an adaptive-control claim.",
      "Continuity residual moved slightly in the unfavourable direction in some cavity comparisons even as reconstruction improved."
    ],
    limitations: [
      "Five-seed studies do not support strong asymptotic inference, especially when baseline errors are very small.",
      "Most evidence is two-dimensional and benchmark-specific; the method is not a universal PINN improvement guarantee.",
      "Some full-field references exist only for evaluation, while sparse cavity profiles support a narrower claim.",
      "Controller overhead and benefits depend on the exact budget definition and protocol."
    ],
    reproducibility: ["Typed configurations and experiment runners", "Saved raw and summary CSVs", "Seeded matched trajectories and full-state rollback", "Tests for residuals, sampling, diagnostics, policies, local losses, logging, and analytical solutions"],
    lastUpdated: "31 July 2026"
  },
  {
    slug: "safegraph-cav",
    acronym: "SafeGraph-CAV",
    title: "Trust-Weighted and Runtime-Shielded CACC for Cyber-Resilient Vehicle Platooning",
    thesis: "A four-layer cyber-physical architecture that treats each V2V message as a directed claim, estimates relational trust, uses it inside cooperative control, and supervises the final command with a physical gap/TTC shield.",
    question: "If communicated vehicle states are adversarial or stale, can relational trust improve cooperative control—and what protects the platoon when learned trust is wrong?",
    why: "Attack detection is not the final cyber-physical outcome. A detector can score well while closed-loop control still violates gaps; a conservative sensor-only controller can remain safe while losing cooperative performance.",
    contribution: "SafeGraph-CAV composes edge-level trust estimation, physics-guided features, trust-weighted CACC, and a separate runtime intervention layer, then evaluates the full chain across attacks, held-out seeds, conventional and learned baselines, paired statistics, and SUMO/TraCI.",
    personalContribution: "Developed the project from the initial architecture through the threat model, attack and baseline matrix, trust/control integration, runtime shield, lightweight and SUMO evaluation, statistical validation, diagnostics, reproducibility work, and submission package.",
    year: "2026",
    status: "Submitted",
    venue: "IEEE I4C 2026 · Computing & Intelligent Systems",
    role: "Researcher and systems engineer",
    people: ["Authors recorded at submission: Arawal Shukla, Krushna Das, Revathi A. R."],
    tags: ["Cyber-physical systems", "Graph trust", "CACC", "Runtime shielding", "Attack evaluation"],
    repository: "https://github.com/Arawal123/trustgraph-platoon",
    architecture: [
      "V2V packet",
      "Directed sender–receiver edge claim",
      "Relational and physics-guided features",
      "Edge trust estimate",
      "Trust-weighted predecessor state",
      "Cooperative cruise-control command",
      "Runtime gap/TTC shield",
      "Vehicle dynamics"
    ],
    methodology: [
      { label: "Threats", value: "FDI-position, velocity, and acceleration; replay; delay; packet loss; collusion; stealth; and mixed attacks, while local physical sensing remains available." },
      { label: "Baselines", value: "Raw CACC, sensor-only ACC, chi-square, residual trust, EdgeMLP, graph trust, shielded variants, and oracle trust—each answering a distinct mechanism question." },
      { label: "Evaluation", value: "Training seeds 0–19; held-out evaluation seeds 100–119; 180 matched attacked comparisons; bootstrap intervals; paired Wilcoxon tests with Holm correction." },
      { label: "Independent layer", value: "100 SUMO/TraCI runs across four controllers, five communication conditions, and five seeds on a five-vehicle scenario." }
    ],
    metrics: [
      { value: "74.73%", label: "lower attacked RMS", context: "Shielded SafeGraph-CACC versus raw CACC in the principal held-out attacked benchmark." },
      { value: "71.57%", label: "lower attacked RMS", context: "Shielded SafeGraph-CACC versus chi-square CACC in the same benchmark." },
      { value: "0 / 0 / 0", label: "observed safety outcomes", context: "Unsafe samples / collisions / crash penetration for the shielded method in the principal held-out benchmark." },
      { value: "1.141 ms", label: "mean step latency", context: "Python benchmark; 1.180 ms p95 and below the nominal 10/20/50 Hz budgets tested." }
    ],
    evidence: [
      "Clean RMS remained near raw CACC: approximately 0.252 m, with minimum gap near 13.907 m.",
      "Shielded SafeGraph-CACC achieved RMS 1.4587 and minimum gap 12.4728 across the principal attacked averages.",
      "SUMO false-data-injection runs reproduced the prevention pattern, but often through sustained fallback behaviour.",
      "Trust AUC stayed near 0.99 through moderate delay, then fell to 0.8420 with RMS 13.8890 at the five-step delay stress."
    ],
    ablations: [
      "Unshielded SafeGraph greatly improved tracking and trust yet retained unsafe outcomes; the shield was a necessary mechanism, not decoration.",
      "The oracle gap remained substantial, pointing to trust calibration, delay handling, and missing-information reconstruction as open work.",
      "Graph trust and the runtime shield perform different jobs: information selection versus last-mile physical intervention."
    ],
    failures: [
      "An intended communication-noise sensitivity sweep did not propagate its configuration and was excluded from the evidence base.",
      "Under SUMO FDI-position, unshielded trust control had extreme variance and could be worse than raw CACC in RMS.",
      "Severe delay and packet absence remained difficult; safe fallback did not restore cooperative tracking quality."
    ],
    limitations: [
      "No formal string-stability proof or certified barrier/invariant-set guarantee was derived.",
      "SUMO is not a high-fidelity vehicle-dynamics or real-vehicle validation platform.",
      "The threat model assumes trustworthy onboard sensing and excludes direct actuator compromise.",
      "Large shield activation counts under severe FDI show that fallback can dominate cooperative operation."
    ],
    reproducibility: ["Modular communication, trust, control, and evaluation packages", "Held-out seed and matched attack protocol", "Resolved baselines, statistical summaries, trajectories, and heatmaps", "Lightweight simulator plus independent SUMO/TraCI execution"],
    lastUpdated: "31 July 2026"
  }
];

export const publications = researchProjects.map((project) => ({
  slug: project.slug,
  title: project.title,
  year: 2026,
  status: project.status,
  venue: project.venue,
  authors: project.slug === "safegraph-cav" ? "Arawal Shukla, Krushna Das, Revathi A. R." : "Arawal Shukla · supervised by Prof. Gopal Chandra Shit",
  abstract: project.thesis,
  repository: project.repository,
  projectHref: `/research/${project.slug}`,
  lastUpdated: project.lastUpdated
}));

export const honours = [
  {
    slug: "science-academies-srfp-2026",
    title: "Science Academies’ Summer Research Fellowship Programme",
    issuer: "Indian Academy of Sciences · Indian National Science Academy · National Academy of Sciences, India",
    date: "2026",
    category: "Research Fellowship",
    selection: "Selected through a nationwide process as one of 361 awardees in Engineering, including Computer Science.",
    description: "An eight-week research opportunity that created the space to turn an independently formulated PINN question into a modular, benchmarked research programme.",
    relatedHref: "/journey"
  }
] as const;

export const workProjects = [
  {
    slug: "pathfinding-visualizer",
    title: "Pathfinding Visualizer",
    category: "Algorithmic Tools",
    image: "/projects/pathfinding.jpg",
    problem: "Make the trade-offs between shortest-path algorithms visible rather than leaving them as abstract traces.",
    built: "An interactive routing environment for constructing scenarios, comparing search behaviour, and reading path and exploration metrics.",
    role: "Frontend architecture, algorithm integration, interaction design, and deployment.",
    stack: ["JavaScript", "Algorithms", "Interactive visualization"],
    repository: "https://github.com/Arawal123/Arawal-s-pathfinding-visualizer",
    live: "https://arawal-pathfinding-visualizer.vercel.app/"
  },
  {
    slug: "claimlens",
    title: "ClaimLens DBMS Workflow Studio",
    category: "Software Engineering",
    image: "/projects/claim-explorer.jpg",
    problem: "Turn claim, evidence, topic, and verdict records into a coherent database workflow rather than a collection of disconnected forms.",
    built: "A structured verification interface backed by relational data flows for reviewing claims and evidence status.",
    role: "Data model, application workflow, interface implementation, and integration.",
    stack: ["Oracle DBMS", "SQL", "Node.js", "Web UI"],
    repository: "https://github.com/Arawal123/DBMS-project"
  },
  {
    slug: "bengaluru-wards-3d",
    title: "Bengaluru BBMP Wards 3D",
    category: "Data & Geospatial Systems",
    image: "/projects/fds-map.jpg",
    problem: "Expose spatial hot and cold spots across city wards while preserving geographic and statistical context.",
    built: "An interactive geospatial analysis surface using ward-level metrics and spatial-significance results.",
    role: "Data preparation, spatial analysis, projection work, visualization, and application integration.",
    stack: ["Python", "PyProj", "PySAL", "pandas", "Matplotlib"],
    repository: "https://github.com/Arawal123/FDS-project"
  }
] as const;

export const journey = [
  { year: "2024", title: "Foundations", text: "Began B.Tech Computer Science and Engineering at VIT Chennai.", href: "/profile" },
  { year: "Early 2026", title: "Independent experiments", text: "Moved from Burgers-equation PINNs into full two-dimensional Navier–Stokes modelling and field-level diagnostics.", href: "/log" },
  { year: "May 2026", title: "An idea before evidence", text: "Formulated a question around hidden variable–region failures before having a benchmark result to defend it.", href: "/research/vara-pinn" },
  { year: "May 2026", title: "Research fellowship", text: "Selected for the Science Academies’ SRFP and began turning the question into a reproducible programme.", href: "/honours" },
  { year: "May–June 2026", title: "A guarded system", text: "Built VARA-PINN through reverts, multi-seed studies, ablations, budget guardrails, and a full-state rollback mechanism.", href: "/research/vara-pinn" },
  { year: "June 2026", title: "A second systems direction", text: "Developed and submitted SafeGraph-CAV, joining learned relational trust with cooperative control and a separate physical shield.", href: "/research/safegraph-cav" },
  { year: "July 2026", title: "Evidence into manuscripts", text: "Consolidated research artefacts, statistical summaries, integrity checks, and the VARA-PINN journal submission.", href: "/publications" },
  { year: "2028", title: "Expected completion", text: "B.Tech CSE completion; a future milestone, not a completed achievement.", href: "/profile" }
] as const;

export const skillGroups = [
  { label: "Languages", values: ["Python", "C++", "Java", "JavaScript", "SQL", "HTML", "CSS"] },
  { label: "ML & numerical", values: ["PyTorch", "NumPy", "SciPy", "pandas", "scikit-learn", "statsmodels"] },
  { label: "Application systems", values: ["React", "Next.js", "Node.js", "Express", "FastAPI", "Oracle DBMS", "SQLite"] },
  { label: "Research practice", values: ["pytest", "multi-seed evaluation", "paired statistics", "modular architecture", "reproducible experiments"] }
] as const;

export function getResearchProject(slug: string) {
  return researchProjects.find((project) => project.slug === slug);
}

export function getWorkProject(slug: string) {
  return workProjects.find((project) => project.slug === slug);
}
