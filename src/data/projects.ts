export type ProjectCategory = "columbia" | "llm" | "ml-systems" | "nlp-cv-data";

export const categoryLabels: Record<ProjectCategory, string> = {
  columbia: "Columbia",
  llm: "LLMs & reliability",
  "ml-systems": "ML systems",
  "nlp-cv-data": "NLP, vision & data science",
};

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  github?: string;
  link?: string;
  featured: boolean;
  /** Real screenshot or figure. Projects without one get a typographic cover. */
  image?: string;
  status: "Active" | "Completed" | "In Progress" | "Submitted";
  category: ProjectCategory;
  /** Columbia coursework: course name, team and my part. */
  course?: string;
  team?: string;
  myPart?: string[];
  statusNote?: string;
  /** Solo project: no team, shown with a "Project" label instead of "Course". */
  solo?: boolean;
  year: string;
  highlights: string[];
  techStack: {
    category: string;
    items: string[];
  }[];
  challenges?: string[];
  learnings?: string[];
  keyInsight?: string;
  systemCapabilities?: string[];
  demoGif?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
}

export const projects: Project[] = [
  {
    slug: "investment-committee",
    image: "/projects/investment-committee.jpg",
    imageAlt: "The Investment Committee app answering whether AAPL is cheap on live data, with the value and technical analysts, the vote table and the verdict",
    category: "columbia",
    title: "AI Investment Committee",
    course: "Agentic AI · Columbia University",
    team: "Team of five with Jai Gupta, Saakshi Mittal, Dora Chatterjee and Anushka Nevgi",
    shortDescription:
      "A multi-agent assistant that answers plain-English questions about a stock, ETF or portfolio. Specialist agents work from live market data, fixed rules settle their disagreements, and every number in an answer is checked against the data it came from.",
    fullDescription: `A multi-agent assistant for plain-English questions about a stock, an ETF or a portfolio. A language model routes each question to four specialist agents, Python computes every number from real data sources, fixed rules settle disagreements between the specialists, and a fact checker drops any sentence whose number isn't in the run's tool log.

Every tool call is written to a SQLite log, so each number in an answer can be traced back to the call that produced it. On a 60-question benchmark across three live runs, the system stated 321 of 324 key numbers correctly; a chatbot with no data access stated 4 of 108. None of the app's 1,328 numeric claims lacked evidence in its log; all 51 of the chatbot's did.

The statistical check on the vote and the non-LLM baselines came out of feedback from our course mentor. I built them.`,
    myPart: [
      "Fact checker: checks every number in an answer against the SQLite tool-call log and drops sentences it can't trace",
      "Market briefer agent",
      "Conflict rules between specialists, a time-horizon vote, and a statistical check on that vote. Bullish technical calls were followed by lower 12-month returns than bearish ones (+24.8% vs +44.1%), so the check halved that analyst's weight",
      "Guardrails and a 69-case red-team set: all 69 pass offline, and 64 of 65 passed against the live model",
      "The conflict and numeric scoring in the benchmark scorer",
      "Five non-LLM baselines with Anushka, tested walk-forward. None beat always-up, which is why the agents report evidence rather than predictions",
      "WRDS data access inside the app",
    ],
    tags: ["Multi-agent", "LangGraph", "FastAPI", "Python"],
    github: "https://github.com/jaigt/team07-investment-committee",
    featured: true,
    status: "Completed",
    statusNote: "Final report and code submitted Dec 17, 2026.",
    year: "Fall 2026",
    highlights: [
      "321 of 324 key numbers stated correctly across three live runs; a no-data chatbot got 4 of 108",
      "0 of 1,328 numeric claims without evidence in the log, against 51 of 51 for the chatbot",
      "60 of 60 questions routed correctly in each of three runs, 1,028 tests",
    ],
    techStack: [
      { category: "Agents", items: ["LangGraph", "Python", "OpenAI API"] },
      { category: "Backend", items: ["FastAPI", "SQLite tool log"] },
      { category: "Data", items: ["SEC EDGAR", "FRED", "yfinance", "WRDS"] },
    ],
    keyInsight:
      "Letting Python compute every number and having the language model only route and word the answer made the numbers checkable. The fact checker could then be strict without being clever.",
  },
  {
    slug: "small-models-real-tools",
    category: "columbia",
    title: "Small Models, Real Tools",
    image: "https://images.unsplash.com/photo-1514443031610-8c063c7a9822?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "A workshop wall of hand tools in black and white (stock photo by Carlos Irineu da Costa on Unsplash)",
    course: "Natural Language Processing · Columbia University",
    team: "With Paramveer (data and the main training grid) and Dora (evaluation), mentored by Andrew Tang",
    shortDescription:
      "How much data does a small model need to learn tool calling, and what does it forget? A few thousand examples were enough for Qwen2.5 0.5B and 1.5B to match Qwen's own Instruct models on the Berkeley Function Calling Leaderboard.",
    fullDescription: `Can a small open model learn to call tools reliably? We fine-tuned Qwen2.5 0.5B and 1.5B on tool-calling data and studied three questions: how performance scales with the amount of training data, LoRA versus full fine-tuning, and how much general ability the models forget along the way. Tool calling was scored on the Berkeley Function Calling Leaderboard (BFCL), and forgetting as the change in MMLU and GSM8K accuracy, with paired McNemar tests.

A few thousand examples were enough for both sizes to match Qwen's own Instruct models. The 1.5B trained on 54k examples reached 88.8% on BFCL's non-live tests, against 83.9% for Qwen2.5-1.5B-Instruct and 91.5% for Qwen2.5-7B-Instruct, and it declined correctly on 75.8% of the cases where no tool fits (the 7B: 59.6%).

Forgetting depended on model size. The 0.5B lost up to 5.1 points on MMLU and 17.8 on GSM8K, while the 1.5B kept its MMLU score at every data size and lost GSM8K accuracy significantly only at 54k. Training the 5k set for as many updates as the 20k run gained nothing on BFCL and forgot about as much.

I wrote our PyTorch training loop for LoRA and full fine-tuning, and found and fixed four chat and tool-call token embeddings that had never been trained, which LoRA alone can't update.

The code stays private because the tool-calling dataset is gated for research use only.`,
    myPart: [
      "Wrote the PyTorch training loop for LoRA and full fine-tuning",
      "Found and fixed four untrained chat and tool-call token embeddings that stalled our first run (dev loss 0.74 to 0.060)",
      "Added full fine-tuning and its first learning-rate check",
      "Trained the pilots, the extra seeds at both sizes, the fixed-step control, and the 5k mixed and general-data-only runs",
    ],
    tags: ["LLM fine-tuning", "LoRA", "PyTorch", "Tool calling"],
    featured: true,
    status: "Completed",
    statusNote: "Final report and code submitted Dec 17, 2026.",
    year: "Fall 2026",
    highlights: [
      "A few thousand examples matched Qwen's Instruct models on BFCL at both sizes",
      "1.5B at 54k examples: 88.8% non-live BFCL, within 2.7 points of Qwen2.5-7B-Instruct",
      "The 0.5B lost up to 17.8 GSM8K points; the 1.5B kept its MMLU score",
    ],
    techStack: [
      { category: "Models", items: ["Qwen2.5 0.5B", "Qwen2.5 1.5B"] },
      { category: "Training", items: ["PyTorch", "LoRA", "Hugging Face"] },
      { category: "Evaluation", items: ["BFCL", "MMLU", "GSM8K", "vLLM"] },
    ],
    keyInsight:
      "A few thousand examples and short training gave the best trade-off. Training longer on the same data made the model forget more without calling tools any better.",
  },
  {
    slug: "yellowgrid",
    image: "/projects/yellowgrid.jpg",
    imageAlt: "YellowGrid charts: forecast error by 2024 test month for each model, and Random Forest error by borough and hour",
    imageFit: "contain",
    category: "columbia",
    title: "YellowGrid: NYC Taxi Demand Forecasting",
    course: "Machine Learning for OR & FE · Columbia University",
    team: "With Saakshi, Anushka, Praneeth and Dora",
    statusNote: "Finished Dec 13, 2026.",
    shortDescription:
      "Forecasting hourly yellow-taxi demand across all 262 NYC zones with six models, plus a plan for moving empty taxis. A random forest cut forecast error from about 5.0 to 3.0 trips per zone-hour.",
    fullDescription: `YellowGrid forecasts hourly yellow-taxi pickups across all 262 NYC taxi zones and compares six models, from a historical mean to gradient boosting. A random forest cut mean absolute error from about 5.0 to about 3.0 trips per zone-hour: 39% lower on December 2023 and 27% lower on 2024.

The team also built a linear program that repositions empty taxis using the forecasts (Dora's part), and a feature-leakage test (Anushka's).

My part was making the comparison honest: time-ordered validation, the evaluation, two research studies, and putting everything into one notebook that reproduces the report.`,
    myPart: [
      "Time-ordered validation with five expanding monthly folds, so no model ever trains on the future",
      "Evaluation with MAE, RMSE and MASE on December 2023 and on 2024",
      "Study of pooling Uber and Lyft trips into training (2.4% lower yellow-taxi error) and a training-size study",
      "Integration into one Colab notebook with 16 tests that reproduces the report within 0.75%, including a test that test labels can't change forecasts",
    ],
    tags: ["Forecasting", "Random forest", "Linear programming", "Python"],
    featured: true,
    status: "Completed",
    year: "Fall 2026",
    highlights: [
      "Random forest MAE about 3.0 against 5.0 for the historical mean",
      "39% lower error on December 2023, 27% on 2024",
      "One notebook, 16 tests, report reproduced within 0.75%",
    ],
    techStack: [
      { category: "Models", items: ["Random forest", "Gradient boosting", "Baselines"] },
      { category: "Tools", items: ["Python", "pandas", "scikit-learn", "Colab"] },
    ],
  },
  {
    slug: "ev-charging",
    image: "/projects/ev-charging.jpg",
    imageAlt: "The EV charging advisor agent in Google ADK answering when electricity is cheapest and how many EVs need charging",
    category: "columbia",
    title: "Price Forecasts for EV Charging",
    course: "AI for OR & FE · Columbia University",
    team: "With Sarthak Agrawal",
    shortDescription:
      "Forecasting day-ahead electricity prices to schedule EV charging, judged by charging cost rather than forecast error. Gradient boosting closed 78% of the gap between naive charging and perfect foresight.",
    fullDescription: `We forecast day-ahead electricity prices to decide when to charge an electric vehicle, and judged models by what matters: how much of the gap between naive charging and perfect-foresight charging they close.

A gradient-boosting model closed 78.3% of that cost gap and a five-seed BiLSTM ensemble closed 77.3%, against a 50% target. Both predict the price's deviation from its 7-day mean, use 20 engineered features, and weight the hours when cars actually charge.

One finding we like: shifting every forecast up by 50 EUR/MWh made the error 4.5 times worse but left charging cost unchanged, because only the ordering of hours matters for scheduling. Daily forecast error and daily cost regret were essentially uncorrelated.

We also built an advisor agent with Google's ADK and Gemini, and tried reinforcement learning; a policy-gradient agent learned to match the simple charge-as-fast-as-possible rule.`,
    myPart: [
      "Joint work with Sarthak across the forecasting models, the cost-gap evaluation and the report",
    ],
    tags: ["Time series", "Gradient boosting", "BiLSTM", "Agents"],
    featured: true,
    status: "Completed",
    year: "Fall 2026",
    highlights: [
      "Gradient boosting closed 78.3% of the cost gap, BiLSTM ensemble 77.3% (target 50%)",
      "A +50 EUR/MWh shift: 4.5x worse error, same charging cost",
      "Advisor agent built with Google ADK and Gemini",
    ],
    techStack: [
      { category: "Models", items: ["Gradient boosting", "BiLSTM ensemble", "Policy gradient"] },
      { category: "Tools", items: ["Python", "PyTorch", "Google ADK", "Gemini"] },
    ],
    keyInsight:
      "Lower forecast error didn't mean cheaper charging. Scheduling only needs the hours in the right order, so we judged models by cost, not error.",
  },
  {
    slug: "ai-trading-desk",
    category: "columbia",
    solo: true,
    title: "AI Trading Desk: does an LLM-driven desk beat equal weight once you test it honestly?",
    course: "Solo project · builds on Fall 2026 coursework",
    shortDescription:
      "A solo project that takes ideas from my Fall 2026 coursework (small fine-tuned LLMs, finance agents, forecasting feeding an optimizer) and joins them into one desk on real data. Then it asks whether any of it earns its keep.",
    fullDescription: `The test: 20 large US stocks, with real SEC 8-K filings and prices from 2012 to 2025. Every layer is compared with equal weight, SPY and momentum after 5 bps costs. All choices were made on pre-2023 data, and 2023-25 was run once, at the end.

The answer: no layer beat equal weight in 2023-25. The filing signals matched it at best (Sharpe 1.16 vs 1.14, within luck). The risk-limited optimizer fell behind (0.49), the agents' vetoes did no better than random ones, and SPY beat everything (1.41).

Why it holds up: trades happen only the day after a filing, every stage passes a look-ahead check, random vetoes serve as a control, and one command rebuilds every number from cache with no model calls.

The layers: a local 7B LLM labels each filing's guidance, tone and new risks. LightGBM forecasts next month's returns, walk-forward. An optimizer sizes positions under limits. Analyst, fact-checker and risk agents review the largest trades.`,
    tags: ["Python", "Ollama", "LightGBM", "cvxpy", "LangGraph", "Streamlit"],
    featured: true,
    status: "Completed",
    year: "Dec 2026",
    highlights: [
      "No layer beat equal weight in 2023-25 after costs",
      "Filing signals matched it at best: Sharpe 1.16 vs 1.14, within luck",
      "The agents' vetoes did no better than random ones, and SPY beat everything (1.41)",
    ],
    techStack: [
      { category: "Stack", items: ["Python", "Ollama", "LightGBM", "cvxpy", "LangGraph", "Streamlit"] },
    ],
  },
  {
    slug: "llm-generation-control",
    category: "llm",
    title: "AI Reliability Platform for LLM Evaluation",
    shortDescription:
      "Engineered a full-stack system to monitor and control LLM generation at the token level, with adaptive instability detection and real-time intervention.",
    fullDescription: `Engineered a full-stack system to monitor and control LLM generation at the token level.

The system tracks entropy during decoding, detects instability patterns such as repetition loops and entropy collapse, and applies corrective actions (temperature adjustment, regeneration).

Includes:
• Adaptive control loop (Token Distribution → Entropy Analysis → Policy Gate → Temperature/Regen Action)
• Token-level observability (entropy + instability traces)
• Confidence scoring based on generation stability
• FastAPI backend + interactive UI dashboard
• Support for 7B models (Mistral / Qwen via API)

Result:
Prevents degeneration loops. Improves generation stability in real time by catching failure modes before they propagate.`,
    tags: ["Python", "MLOps", "LLM", "Control Systems", "System Design"],
    github: "https://github.com/shubhankartiwari99/llm-generation-control",
    link: "https://github.com/shubhankartiwari99/llm-generation-control",
    featured: true,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
    status: "Completed",
    year: "Sep 2025 - Dec 2025",
    highlights: [
      "Entropy-aware routing, adaptive regeneration policies, and behavioral workflows across 213 prompts spanning 5 behavioral categories",
      "100% harmful-output catch rate on 43 adversarial prompts across 9 holdout rounds on fine-tuned mT5; extended testing to Qwen 2.5-7B, Llama 3 8B, and Mistral v3",
      "9-category guardrail classifier with escalation logic. 0% leakage and 0% hallucination across 213 evals",
      "55+ automated regression tests and CI-gated promotion workflows that blocked 7/7 unsafe model candidates",
      "Reduced behavioral fragility score 66% (25.0% → 8.5% stress-induced entropy spike under adversarial perturbation)",
      "Three-category stability detector system: entropy_collapse, repetition_loop, low_entropy_lock",
      "Confidence scoring weighted by entropy (50%), instability events (35%), regenerations (15%)",
      "82% instability reduction and +0.07 average confidence improvement on adversarial prompts",
      "Interactive Next.js dashboard for baseline vs adaptive comparison with live metrics"
    ],
    techStack: [
      { category: "Core ML", items: ["Token-level Control", "Entropy Analysis", "Logit Extraction", "Mistral 7B"] },
      { category: "Control Policy", items: ["Stability Detectors", "Adaptive Regeneration", "Temperature Adjustment"] },
      { category: "Backend", items: ["FastAPI", "Python", "Uvicorn"] },
      { category: "Frontend", items: ["Next.js", "Real-time Telemetry", "Comparison Dashboard"] },
      { category: "Infrastructure", items: ["MPS/CUDA", "Model Serving", "JSON Trace Logging"] },
    ],
    challenges: [
      "Designing stability detectors that reliably trigger on actual failures without excessive false positives",
      "Managing mid-generation intervention policy without causing output quality degradation",
      "Computing token-level entropy efficiently during generation without performance bottlenecks",
      "Calibrating confidence metric weights to align with user perception of output reliability",
      "Handling model instability across diverse prompt domains without overfitting to training patterns"
    ],
    learnings: [
      "Token-level observability is what makes reliable failure detection possible. Aggregate metrics alone miss early collapse signals",
      "Control policies need to be explicit and formal. Heuristic rules are more debuggable than learned policies for critical systems",
      "Confidence metrics only matter if they actually predict downstream failure. Weighted scoring requires empirical validation",
      "Mid-generation intervention works but adds latency. Sometimes cold-start regeneration is more cost-effective than adaptive adjustment",
      "Interactive compare-mode dashboards are essential for understanding control system behavior. Summary metrics alone don't build trust"
    ],
    keyInsight: "Detect and correct unstable token generation in real time using entropy-based control.",
    systemCapabilities: [
      "Token-by-token observability with probability and entropy extraction",
      "Real-time stability detection (entropy collapse, repetition loops, lock-in)",
      "Adaptive policy control with mid-generation intervention",
      "Confidence scoring with audit trail"
    ],
  },
  {
    slug: "drift-aware-fraud-detection",
    category: "ml-systems",
    title: "Drift-Aware Fraud Detection: ML Lifecycle & Model Governance",
    shortDescription:
      "Designed an end-to-end ML system that detects data drift, evaluates model degradation, and governs retraining decisions.",
    fullDescription: `Designed an end-to-end ML system that detects data drift, evaluates model degradation, and governs retraining decisions.

The system continuously monitors feature distribution shifts and model performance, triggering retraining when degradation is detected. Candidate models are compared against production before deployment.

Includes:
• Drift detection (statistical distribution monitoring)
• Performance tracking (AUC-based evaluation)
• Complete ML system loop: Frozen Dataset → Failure-mode metrics (AUC degradation, PSI drift) → Δ Analysis → Policy Gate (Business Loss < 0) → CI Promotion
• Explicit decision loop (retrain / no_action)
• CLI observability for drift history and decisions

Result:
Prevents revenue loss from misclassification trade-offs. Candidate models are rejected if accuracy gains (+0.002 AUC) result in higher business loss (+7% higher false positive cost), ensuring threshold optimization always serves business objectives.`,
    tags: ["FastAPI", "scikit-learn", "Next.js", "MLOps", "Drift Detection", "System Design"],
    github: "https://github.com/shubhankartiwari99/drift-aware-fraud-detection",
    link: "https://credit-transaction-anomaly-detectio.vercel.app",
    featured: true,
    image: "/projects/fraud-console.jpg",
    status: "Completed",
    year: "Feb 2026 - Jul 2026",
    highlights: [
      "Complete ML system loop: Frozen Dataset → Failure-mode metrics (AUC degradation, PSI drift) → Δ Analysis → Policy Gate (Business Loss < 0) → CI Promotion",
      "Maintains 0.975 AUC-ROC baseline with business-loss-aware promotion gates using 10:1 FN/FP cost weighting",
      "Promotion gates block candidates with unstable thresholds or higher estimated loss, even if accuracy improves (+0.002 AUC)",
      "Real-time drift detection via KL divergence and PSI with persistent drift score timeline tracking distributional evolution over time",
      "Built on 284K transactions dataset with feature shift explanation surfacing top shifted feature driving drift",
      "Retraining cooldown constraint prevents unstable loops under noisy drift signals. This demonstrates real-world system constraints",
      "Shadow deployment architecture: every prediction scored by both production and candidate models simultaneously",
      "Versioned model registry with full provenance: trigger reason, drift score, top shifted feature, training timestamp, deployment status",
      "Live Next.js observability dashboard: drift timeline, confidence distribution histogram, prediction trends, fraud rate, system health",
    ],
    techStack: [
      { category: "Backend", items: ["FastAPI", "Python", "Uvicorn", "Render"] },
      { category: "ML", items: ["XGBoost", "scikit-learn", "SMOTE", "Pandas", "NumPy"] },
      { category: "Monitoring", items: ["KL Divergence", "PSI", "Drift Timeline", "Feature Shift Explanation", "Cooldown Logic"] },
      { category: "Frontend", items: ["Next.js", "Recharts", "Tailwind CSS", "Vercel"] },
    ],
    challenges: [
      "Extreme class imbalance (0.17% fraud) required careful evaluation metrics (AUC-PR over accuracy) and SMOTE-based rebalancing",
      "Designing a shadow deployment loop that doesn't double latency. Both models score every request, but shadow results are non-blocking",
      "Drift threshold calibration: PSI > 0.2 and KL > 0.1 trigger retraining without causing false alarms on normal distribution shift",
      "Cooldown constraint design: how to prevent retraining instability under noisy drift without masking real distributional change",
    ],
    learnings: [
      "The model is the easy part. Drift detection, cooldown constraints, failure handling, and registry governance are where production ML gets hard",
      "Feature shift explanation turns a number into something actionable. Interpretable drift is far more valuable than raw metrics",
      "Cooldown mechanisms are a must in any automated trigger system. Without them, noisy signals cause runaway retraining loops",
      "Explicit promotion gates (shadow → production) prevent silent model degradation that auto-promotion would miss",
    ],
    keyInsight: "Link distributional drift to model degradation and automatically recover performance via retraining.",
    systemCapabilities: [
      "Real-time drift detection (KL divergence + PSI) with timeline tracking",
      "Automated retraining triggered by drift with cooldown constraints",
      "Live observability dashboard with shadow vs. production comparison"
    ],
    demoGif: "/projects/fraud-console-demo.gif"
  },
  {
    slug: "ai-quality-assurance-financial-services",
    category: "llm",
    title: "Conservative Auto-Regeneration Policy for AI-Generated Financial Narratives",
    shortDescription:
      "Production validation system for AI-generated outputs in financial services: threshold optimisation, conservative AND escalation policy, priority-scored human review queue, and audit-grade provenance.",
    fullDescription: `Generative AI in financial services isn't a research problem. It's a compliance and reliability problem. The question isn't whether a model can produce a good output. The question is whether you can prove it, consistently, to an auditor.

This project implements a closed-loop validation pipeline for AI-generated narratives in a financial services context. The system evaluates each generated output against two independent validation signals (embedding similarity and ROUGE-L) and applies a conservative AND policy: auto-regeneration is only triggered when both metrics fall below their calibrated thresholds simultaneously. Single-metric failure routes to human review rather than auto-regen, erring on the side of caution.

Thresholds are not hand-tuned. They are computed via a bootstrap percentile sweep across a labeled validation set, optimising for precision-recall trade-offs appropriate to a regulated environment. Every artifact (thresholds, policy decisions, enriched validation data) is written with provenance metadata (timestamp, config snapshot, pipeline stage) so the full decision trail is reconstructable.

The human review queue is not a flat list. Cases are ranked by a priority score derived from both metric deficits, so reviewers work the highest-risk outputs first. PII sanitization is applied before any data leaves the pipeline for external storage.

Result:
Prevents silent model degradation by guaranteeing failing narratives are caught before they reach downstream consumers.`,
    tags: ["Python", "NLP", "FinTech", "ML", "System Design"],
    featured: true,
    link: "https://www.kaggle.com/code/shubhankartiwari/conservative-auto-regeneration-policy",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBkYXRhJTIwZGFzaGJvYXJkJTIwZGFya3xlbnwwfHx8fDE3MDk2NTYwMDB8MA&ixlib=rb-4.1.0&q=85",
    status: "Completed",
    year: "2025",
    highlights: [
      "Conservative AND policy: auto-regen only when both embedding similarity AND ROUGE-L fall below threshold. Single-metric failure routes to human review",
      "Threshold calibration via bootstrap percentile sweep across labeled validation set",
      "Priority-scored human review queue ranked by combined metric deficit. Highest-risk cases surface first",
      "Audit-grade provenance: every artifact written with timestamp, config snapshot, and pipeline stage metadata",
      "PII sanitization applied before public artifact export",
      "Full pipeline: Extracted Text → Failure-mode metrics (ROUGE drift, format violations, consistency) → Δ Analysis → Conservative AND Policy Gate → Priority-Scored Human Review",
      "Published on Kaggle with sanitized validation dataset",
    ],
    techStack: [
      { category: "Core", items: ["Python", "Pandas", "NumPy", "Scikit-learn"] },
      { category: "NLP / Eval", items: ["ROUGE-L", "Sentence Embeddings", "Embedding Similarity"] },
      { category: "Pipeline", items: ["Bootstrap Percentile Sweep", "Provenance Tracking", "PII Sanitization"] },
    ],
    challenges: [
      "Calibrating thresholds conservative enough for a regulated environment without making auto-regen so rare it adds no value",
      "Designing an AND policy that handles missing modalities correctly without collapsing to always-escalate",
      "Provenance tracking that is lightweight enough not to slow the pipeline but complete enough to satisfy audit requirements",
    ],
    learnings: [
      "Conservative AND policy outperforms OR policy for regulated contexts. False positives (unnecessary human review) are far cheaper than false negatives (bad output reaching downstream)",
      "Bootstrap percentile thresholds are more robust than point estimates when labeled data is limited",
      "Priority-scored queues change reviewer behaviour. Flat queues get triaged manually and inconsistently",
    ],
  },  {
    slug: "indian-multilingual-llm",
    category: "llm",
    title: "Indian Desi Multilingual LLM: Training Pipeline",
    shortDescription:
      "End-to-end multilingual LLM training pipeline targeting Hindi/English code-switching. Dataset curation, LoRA fine-tuning, inference evaluation, and deployment packaging across 6 Kaggle notebooks.",
    fullDescription: `Built a complete training pipeline for an Indian multilingual LLM, from raw data curation through LoRA fine-tuning to inference evaluation and deployment packaging.

The goal was to address a real gap: most open-source LLMs handle formal Hindi reasonably well but break down on the casual, code-switched Hindi-English that represents how most Indians actually communicate. The project focuses on building the infrastructure that makes multilingual AI reliable and safe for production.

Recognised mid-project that Sarvam AI had advanced significantly in the same space with more compute and a dedicated research team. Rather than continuing a follower project, pivoted toward the more interesting problem hiding inside the work: building rigorous behavioral reliability evaluation infrastructure for open-source LLMs. That pivot evolved into the overarching LLM Inference Systems project, moving from raw training to systemic distribution shaping, guardrails, and audit-grade performance evaluation.`,
    tags: ["Python", "LLM", "NLP", "LoRA", "HuggingFace", "Transformers"],
    github: "https://github.com/shubhankartiwari99/llm-behavior-evaluation",
    link: "https://www.kaggle.com/code/shubhankartiwari/canonical-dataset-for-indian-desi-multilingual-llm",
    featured: false,
    image: "https://images.pexels.com/photos/17485657/pexels-photo-17485657.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    status: "Completed",
    year: "2025",
    highlights: [
      "Canonical dataset curated from 3 complementary sources: chatbot dataset for tone, large-scale conversation corpus for diversity, sentence-pair dataset for structural grounding",
      "Unified schema normalising all sources into a clean, consistent format",
      "LoRA adapter initialisation on a multilingual encoder-decoder base model",
      "6-notebook pipeline: tokenisation → model setup → LoRA init → fine-tuning → inference eval → deployment packaging",
      "Handles Hindi-English code-switching and Devanagari / Romanised Hinglish script diversity",
      "Persona safety CI: checkpoint testing against adversarial prompts before deployment",
    ],
    techStack: [
      { category: "Core", items: ["Python", "PyTorch", "HuggingFace Transformers"] },
      { category: "Fine-tuning", items: ["LoRA", "QLoRA", "PEFT"] },
      { category: "Evaluation", items: ["sentence-transformers", "Custom benchmark suite"] },
      { category: "Infrastructure", items: ["Kaggle T4 GPU", "Docker", "GitHub Actions"] },
    ],
    challenges: [
      "Code-switching detection: Indian speakers mix languages mid-sentence unpredictably",
      "Script diversity: Hindi written in Devanagari vs Romanised Hinglish are treated as different inputs",
      "Evaluation subjectivity: BLEU scores don't capture cultural nuance or conversational naturalness",
      "Recognising when to pivot: continued investment in the model itself was low-differentiation",
    ],
    learnings: [
      "Building safety layers before scaling inference is the right order of operations",
      "Pivoting is a research decision, not a failure. Finding the more interesting problem matters",
      "Cultural context matters more than raw accuracy metrics for conversational AI",
      "Dataset quality and schema consistency have more leverage than model architecture choices at this scale",
    ],
  },
  {
    slug: "song-recommender-system",
    category: "nlp-cv-data",
    title: "Song Recommender System",
    shortDescription:
      "ML-based workout song recommender using BPM and VADER sentiment analysis. Co-authored research with K-Means clustering on Billboard Top 100 to match songs to exercise intensity.",
    fullDescription: `A machine learning-based music recommendation system that generates adaptive playlists based on physiological signals and song sentiment, built as a co-authored research project with Tanish Maheshwari.

The core insight: BPM alone isn't enough to match a song to an exercise state. Sentiment analysis on lyrics (using VADER) reveals a neutrality parameter that shows the highest positive covariance with BPM, and combining both gives a more accurate picture of a song's intensity profile than tempo alone.

Billboard Top 100 lyrics were extracted via the Genius API, sentiment scores computed using VADER, and K-Means clustering (optimised to K=4 via the elbow method) grouped songs into workout intensity tiers: warm-up, intensity, aggressive-1, and aggressive-2. The recommender takes live BPM from a smartwatch, maps it to the correct cluster, and shuffles a song from that tier.`,
    tags: ["Python", "ML", "NLP", "Sentiment Analysis", "K-Means", "Research"],
    featured: false,
    image: "https://images.unsplash.com/photo-1714779573250-36242918e044?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwzfHxzb3VuZCUyMHdhdmUlMjB2aXN1YWxpemF0aW9uJTIwYWJzdHJhY3QlMjBkYXJrfGVufDB8fHx8MTc3MTY4NjI3OXww&ixlib=rb-4.1.0&q=85",
    status: "Completed",
    year: "2021",
    highlights: [
      "Co-authored research project with Tanish Maheshwari (Presidency University)",
      "Lyrics extracted from Billboard Top 100 via Genius API and lyrics-extractor library",
      "VADER sentiment analysis (rule-based NLP) to score song polarity across positive, negative, neutral, compound dimensions",
      "Neutrality identified as the feature with highest positive covariance with BPM, used as primary clustering feature",
      "K-Means clustering optimised to K=4 clusters via WCSS elbow method: warm-up, intensity, aggressive-1, aggressive-2",
      "Live BPM input via smartwatch mapped to cluster range for real-time song selection",
    ],
    techStack: [
      { category: "ML", items: ["Scikit-learn", "K-Means", "Hierarchical Clustering"] },
      { category: "NLP", items: ["VADER Sentiment", "lyrics-extractor", "Genius API"] },
      { category: "Data", items: ["Pandas", "NumPy", "Matplotlib", "Billboard Kaggle dataset"] },
    ],
    challenges: [
      "Noisy heart rate data from consumer wearables affecting cluster boundary accuracy",
      "Subjectivity of workout intensity: same BPM feels different across fitness levels",
      "Cold start problem: new users have no preference history to anchor recommendations",
    ],
    learnings: [
      "Combining physiological signals with content features produces more robust clusters than either alone",
      "VADER's neutrality parameter is a stronger covariate with tempo than positive or negative polarity",
      "Elbow method optimisation is critical: initialising K=5 without validation produced noisier clusters",
    ],
  },
  {
    slug: "kaggle-portfolio",
    category: "nlp-cv-data",
    title: "Kaggle Portfolio",
    shortDescription:
      "Notebooks Expert rank #2,724 / 56,582 (personal best #707). 34 notebooks, 11 datasets, 3 models, 1 competition entry. 10 bronze medals across ML, DL, NLP, Computer Vision, and regression.",
    fullDescription: `My Kaggle journey spanning machine learning, deep learning, NLP, and computer vision. Achieved Notebooks Expert status through consistent contributions and community engagement.

Early in my career I pushed notebooks consistently across domains (regression, classification, NLP, CV) and reached a personal best rank of #707. After joining Bank of America in 2022 I shifted focus to production engineering. Returning to active Kaggle work in 2025 alongside the Indian multilingual LLM research, current rank is #2,724 out of 56,582.

The portfolio includes exploratory data analysis, model implementations, and educational notebooks across the full ML stack. The LLM reliability benchmark research is the most recent published work.`,
    tags: ["Data Science", "ML", "Deep Learning", "NLP", "CV"],
    link: "https://www.kaggle.com/shubhankartiwari",
    featured: false,
    image: "https://images.unsplash.com/photo-1753998943228-73470750c597?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHw0fHxjb2RpbmclMjBzZXR1cCUyMGRhcmslMjBtb2RlJTIwbW9uaXRvcnxlbnwwfHx8fDE3NzE2ODYyODF8MA&ixlib=rb-4.1.0&q=85",
    status: "Active",
    year: "2020-Present",
    highlights: [
      "Notebooks Expert: current rank #2,724 / 56,582 | personal best #707",
      "34 published notebooks with 10 bronze medals",
      "11 datasets contributed to the community",
      "1 competition entry",
      "3 models published",
      "Most recent: Qwen 2.5-7B reliability benchmark research report (2026)",
      "6-notebook Indian multilingual LLM training pipeline (2025)",
      "Certified in ML, Deep Learning, and Computer Vision",
    ],
    techStack: [
      { category: "ML/DL", items: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn"] },
      { category: "Data", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn"] },
      { category: "CV", items: ["OpenCV", "PIL", "Albumentations"] },
      { category: "NLP", items: ["HuggingFace Transformers", "VADER", "NLTK"] },
    ],
    challenges: [
      "Returning to competitive Kaggle after a period focused on production engineering",
      "Communicating complex ML concepts clearly in notebook format",
      "Keeping up with a rapidly evolving model landscape",
    ],
    learnings: [
      "Teaching others through notebooks solidifies your own understanding",
      "Consistent small contributions beat sporadic large ones for community rank",
      "Production engineering and research ML reinforce each other more than they compete",
    ],
  },
  {
    slug: "headlines-text-generation",
    category: "nlp-cv-data",
    title: "Headlines Text Generation using LSTM",
    shortDescription:
      "Predicted and generated new headlines using NLP and LSTM networks.",
    fullDescription: `Trained a text generation model using LSTM (Long Short-Term Memory) networks to predict and generate new headlines from a corpus of news data.

The model learns sequential patterns in headline text and generates plausible new headlines by predicting the next word in a sequence. Demonstrates understanding of sequence modeling and natural language generation.`,
    tags: ["Python", "NLP", "LSTM", "Deep Learning", "TensorFlow"],
    featured: false,
    image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80",
    status: "Completed" as const,
    year: "2021",
    highlights: [
      "LSTM-based sequence model for natural language generation",
      "Trained on news headline corpus for next-word prediction",
      "Generates plausible new headlines from learned patterns",
    ],
    techStack: [
      { category: "Core", items: ["Python", "TensorFlow", "Keras"] },
      { category: "NLP", items: ["LSTM", "Tokenization", "Sequence Modeling"] },
    ],
  },
  {
    slug: "trigger-word-detection",
    category: "nlp-cv-data",
    title: "Trigger Word Detection",
    shortDescription:
      "Speech recognition system that detects the trigger word 'activate' using NLP and plays a chime sound upon detection.",
    fullDescription: `Developed a trigger word detection system using NLP techniques to identify the spoken word "activate" in an audio stream. Upon detection, the system initiates a chime sound, demonstrating real-time speech recognition pipeline design.

This project explores audio signal processing, feature extraction (spectrograms), and sequence classification for voice-activated interfaces.`,
    tags: ["Python", "NLP", "Speech Recognition", "Deep Learning"],
    featured: false,
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=800&q=80",
    status: "Completed" as const,
    year: "2021",
    highlights: [
      "Detects trigger word 'activate' in audio stream using NLP",
      "Real-time speech recognition with chime activation on detection",
      "Audio signal processing and spectrogram-based feature extraction",
    ],
    techStack: [
      { category: "Core", items: ["Python", "TensorFlow", "Keras"] },
      { category: "Audio", items: ["Spectrogram Analysis", "Audio Processing", "Sequence Classification"] },
    ],
  },
  {
    slug: "face-recognition-system",
    category: "nlp-cv-data",
    title: "Face Recognition System",
    shortDescription:
      "Created a face recognition system using OpenCV in Python to detect faces, eyes, and smiles, identifying individuals with confidence scores.",
    fullDescription: `Created a face recognition system using OpenCV in Python. The system can detect a face and its various parts like eyes and smile. It also identifies the person by name and displays a confidence level in relation to the trained dataset.

Demonstrates computer vision fundamentals including Haar cascade classifiers, face encoding, and real-time video processing.`,
    tags: ["Python", "OpenCV", "Computer Vision", "Deep Learning"],
    featured: false,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    status: "Completed" as const,
    year: "2020",
    highlights: [
      "Face detection with component recognition (eyes, smile)",
      "Person identification with confidence scoring against trained dataset",
      "Real-time video processing using OpenCV Haar cascade classifiers",
    ],
    techStack: [
      { category: "Core", items: ["Python", "OpenCV"] },
      { category: "CV", items: ["Haar Cascades", "Face Encoding", "Real-time Video Processing"] },
    ],
  },
  {
    slug: "estadisticos",
    category: "nlp-cv-data",
    title: "Estadísticos: Stock Prediction & Classification",
    shortDescription:
      "Predicted Tesla stock prices using ML algorithms with descriptive, prescriptive, and predictive analysis. Also applied classification algorithms to PIMA India Diabetes dataset.",
    fullDescription: `A university project (4th Semester, SRM University) combining stock market prediction and healthcare classification.

The project predicts stock prices for Tesla using ML algorithms, demonstrating Descriptive, Prescriptive, and Predictive Analysis approaches. It also applies various ML Classification algorithms to the PIMA India Diabetes Classification dataset to identify the best-performing algorithm with highest accuracy.`,
    tags: ["Python", "ML", "Classification", "Time Series", "Data Science"],
    featured: false,
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    status: "Completed" as const,
    year: "2020",
    highlights: [
      "Tesla stock price prediction using ML algorithms",
      "Descriptive, Prescriptive, and Predictive Analysis approaches",
      "PIMA India Diabetes Classification: compared multiple ML classifiers for highest accuracy",
      "Associated with SRM University (4th Semester project)",
    ],
    techStack: [
      { category: "Core", items: ["Python", "Scikit-learn", "Pandas", "NumPy"] },
      { category: "Analysis", items: ["Time Series", "Classification", "Statistical Analysis", "Matplotlib"] },
    ],
  },

];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjects(): Project[] {
  return projects;
}

export function getColumbiaProjects(): Project[] {
  return projects.filter((p) => p.category === "columbia");
}
