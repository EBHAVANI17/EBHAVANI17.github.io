/* ALL PROJECTS LIVE HERE. index.html draws everything from this file.

   To add a finished project, copy one { ... } block in FLAGSHIP and change it:
     id     short name, no spaces          t / g / sub   title, category, one-line promise
     st     status pill                    c             4 colours: main, background, second, light accent
     tags   which filter buttons show it (new names make new buttons)
     img    screenshots, in img/           fit           1 = show the whole picture instead of cropping
     video  "video/name.mp4"               plays in the browser frame in place of the motion graphic
     m      up to 3 real numbers           f / ar / s    features, architecture steps, tools
     l      links: [["Live demo","https://..."],["GitHub","https://..."]]
   The menu, project count, screenshot wall and case study update themselves. */
{
const GH='https://github.com/EBHAVANI17/';
window.FLAGSHIP=[
 {id:"akhanda",t:"Akhanda AI",g:"Food label scanner · Sarvam AI hackathon",sub:"Know what is inside your food pack.",st:"Live",c:["#2458d6","#050b24","#12307d","#9cc2ff"],tags:["Agents","Full-stack","ML and vision"],
  img:["img/ak-1.jpg","img/ak-2.jpg","img/ak-3.jpg"],url:"akhanda-ai.vercel.app",
  sum:"A food label scanner, designed and built independently for the Sarvam Year-End Hackathon in December 2026. It reads a photo of an Indian food pack and explains its additives, allergens and nutrition in 23 languages, by text and voice.",
  why:"Food labels use small print, additive codes and often a language the buyer does not read. Akhanda AI turns the label into a clear report, and asks for a better photo when details are missing instead of guessing.",
  f:["Reads the back of the pack with Sarvam Vision, or looks up the barcode","Fixed rules decide the score and verdict; the language model only explains them","Allergy warnings that match Indian ingredient names and “may contain” lines","Text and voice in English and all 22 scheduled Indian languages","Follow-up questions by typing or speaking, answered from the scanned pack","Health profile that adds warnings for conditions such as diabetes and high blood pressure"],
  ar:["Label photo or barcode","Sarvam Vision","Fixed rules","Sarvam 105B explains","Sarvam Translate","Bulbul voice"],
  m:[["23","languages, by text and voice"],["5","Sarvam AI models combined"],["19/19","allergens found on a 6-pack test set"]],
  s:["Sarvam Vision","Sarvam 105B","Bulbul","Saaras","FastAPI","PostgreSQL","Next.js"],l:[["Live demo","https://akhanda-ai.vercel.app/"],["GitHub",GH+"AKHANDA-AI"]]},
 {id:"agentops",t:"AgentOps",g:"Governance runtime for AI agents",sub:"Permissions, approvals and audit for AI agents.",st:"Active development",c:["#0d8fdc","#021a31","#08498a","#7fd6ff"],tags:["Agents","Full-stack"],
  img:["img/agentops-1.jpg","img/agentops-2.jpg","img/agentops-3.jpg"],url:"github.com/EBHAVANI17/AgentOps",
  sum:"A multi-tenant runtime that places every AI agent action behind policy checks, human approval where required, and a complete audit trail.",
  why:"AI agents with access to real systems can expose data, follow injected instructions or take unauthorised actions. AgentOps introduces a governance layer between agents and their tools.",
  f:["Agents authenticate with Ed25519/ES256 JWTs; PostgreSQL row-level security isolates tenants","Governed tool executor: contracts, permissions, signed approvals (2-of-2 quorum) and audit","Prompt-injection scanner on every guard check, with a labelled benchmark gated in CI","Durable outbox to background workers, with SSE streaming of task status","Python and TypeScript SDKs plus MCP gateways; examples for LangChain, CrewAI, OpenAI Agents SDK and Claude Agent SDK","Operator console: approvals inbox, agents, playground, runs and evals"],
  ar:["Agent + JWT","Guard check","Injection scan","Governed executor","Signed approval","Outbox → workers","Audit + SSE"],
  m:[["96%","detection on in-repo benchmark (48/50)"],["3.2%","false positive rate (1/31)"],["23","step end-to-end demo"]],
  s:["FastAPI","PostgreSQL RLS","JWT","SSE","MCP","TypeScript SDK","Docker"],l:[["GitHub",GH+"AgentOps"]]},
 {id:"gst",t:"GST Copilot",g:"Date-aware RAG for tax compliance",sub:"Tax guidance grounded in cited law.",st:"Active development",c:["#4db81f","#06240a","#17641c","#b8f23f"],tags:["RAG and LLMs","Full-stack"],
  img:["img/gst-1.jpg","img/gst-2.jpg","img/gst-3.jpg"],url:"github.com/EBHAVANI17/GST-Copilot",
  sum:"A GST compliance platform for tax professionals, covering date-aware legal research, ITC reconciliation, invoice validation, draft returns and a multi-user firm workspace.",
  why:"Tax law changes frequently, and incorrect or unsupported answers carry real cost. Amounts are calculated in code, and answers cite a legal source or are declined when none applies.",
  f:["Law Q&A with section-level citations, and refusal when no source supports an answer","ITC reconciliation of purchase register vs GSTR-2B, with explained mismatches","Invoice checker: GSTIN Mod-36 checksum, tax type, totals and rate valid for the date","Traceable draft GSTR-3B and GSTR-1 tables (drafts only, never files)","Firm workspace: roles, seats, clients, compliance calendar, notice desk and audit trail","Two-factor sign-in, CSRF-safe sessions, rate limits, retention and erasure"],
  ar:["Corpus manifest","Extract → repair → chunk","Embed → pgvector","Hybrid search","Cross-encoder rerank","Grounded LLM","Citation + refusal checks"],
  m:[["100%","refusal accuracy, unanswerable questions"],["2.5 s","time to first word (p95)"],["0.786","retrieval hit@5, golden set"]],
  s:["FastAPI","PostgreSQL + pgvector","Redis","Langfuse","Docker","Cloud Run"],l:[["GitHub",GH+"GST-Copilot"]]},
 {id:"talent",t:"TalentMatch-AI",g:"Multi-tenant talent matching",sub:"Semantic matching of candidates and roles.",st:"Active development",c:["#e0263a","#2a0409","#8a1020","#ffb3a6"],tags:["RAG and LLMs","Full-stack"],
  img:["img/tm-1.jpg","img/tm-2.jpg"],url:"github.com/EBHAVANI17/TalentMatch-AI",
  sum:"A multi-tenant recruitment platform that uses embeddings to match candidates with roles, with dedicated portals for candidates, recruiters and administrators.",
  why:"Keyword filters overlook qualified candidates. Embedding-based matching compares skills and experience by meaning and explains each score.",
  f:["Semantic candidate–job matching with score explainability","Resume parsing and AI-assisted resume tailoring","Candidate, recruiter and super-admin portals with role-based access","Multi-tenant organisations with audit logging","Ongoing work on multi-tenancy, data security and test coverage"],
  ar:["Role-based portals","FastAPI routers","Semantic match","Explainability","Audit trail","PostgreSQL + pgvector"],
  s:["FastAPI","PostgreSQL","pgvector","SQLAlchemy","React + TypeScript","GitHub Actions"],l:[["GitHub",GH+"TalentMatch-AI"]]},
 {id:"openalex",t:"Research Finder",g:"128K papers, embedded and clustered",sub:"Emerging topics in computer science research.",st:"Live",c:["#ffc21a","#1c1300","#7a5200","#ffdc4a"],tags:["ML and vision","RAG and LLMs"],
  img:["img/oa-2.jpg","img/oa-1.jpg","img/oa-3.jpg"],fit:[0,1,1],url:"openalex-emerging-topics.streamlit.app",
  sum:"Semantic search and topic-trend analysis over 128,795 OpenAlex computer-science papers from 2019 to 2026, built with Ray Data on a free Colab T4.",
  why:"Research trends are difficult to track by keyword alone. This project groups papers by meaning and measures how each topic’s share changes over time.",
  f:["Resumable collection from the OpenAlex API, saved every 10K papers","Cleaning and GPU embedding (bge-small-en-v1.5) with Ray Data","MiniBatchKMeans into 80 clusters, named by TF-IDF title words","Finding: AI in education grew from about 0.9% to about 11% of papers","Streamlit app: type a topic, get similar papers, filter by year"],
  ar:["OpenAlex API","Clean (Ray Data)","Embed on T4","KMeans × 80","Trend by year","Streamlit search"],
  m:[["128,795","papers embedded"],["~132/s","papers per second on a T4"],["80","topic clusters"]],
  s:["Python","Ray Data","Embeddings","scikit-learn","Streamlit"],l:[["Live demo","https://openalex-emerging-topics-fobummg93hfa25yvnh9zpj.streamlit.app"],["GitHub",GH+"openalex-emerging-topics"]]}
];

/* Cards in the "More work" slider and the grid. Swap img for a real screenshot when you have one. */
window.MORE=[
 {t:"LearnX AI",g:"AI-powered school ERP · KAM Global",d:"Team project: a 23-module school ERP. Contributed to architecture and workflow design, and to an asynchronous AI automation layer with multi-model fallback.",l:[["Visit website","https://learnx.school/"]],tg:"Team project",img:["img/learnx.jpg"],tags:["Agents","Full-stack"]},
 {t:"Saptta HR",g:"Multi-portal HRMS · KAM Global",d:"Team project: a multi-portal HR platform. Contributed to the Employee, Manager and HR Admin portals, an AI agent for resume shortlisting with FAISS retrieval, PDF generation, and RAG evaluation.",l:[["Visit website","https://saptta.com/"]],tg:"Team project",img:["img/saptta.jpg"],tags:["Agents","RAG and LLMs","Full-stack"]},
 {t:"Vision AI Studio",g:"Segment · caption · translate · speak",d:"SegFormer-B2 and DeepLabV3 segmentation, BLIP captioning (optional LoRA adapter), NLLB translation and speech, running on CPU. On 300 images: SegFormer mIoU 0.448, DeepLabV3 foreground mIoU 0.595, BLIP CIDEr 0.827.",tg:"Zidio · 2025",img:["img/vision.jpg"],tags:["ML and vision"]},
 {t:"Fraud Detection",g:"Imbalanced classification",d:"EDA, engineered features and SMOTE, comparing Logistic Regression, Random Forest, XGBoost, LightGBM and a Keras autoencoder on ROC-AUC, PR and F1.",tg:"Open source",u:GH+"FRAUD_DETECTION_SYSTEM",img:["img/fraud.jpg"],tags:["ML and vision"]},
 {t:"CGrey",g:"University and company placement platform",d:"Links universities and recruiters: student profiles, job postings, applications and placement drives in one place.",tg:"Project",img:["img/cgrey.jpg"],tags:["Full-stack"]},
 {t:"CareerAI",g:"AI career counsellor",d:"Python/LLM backend with Pinecone RAG for personalised student career guidance.",tg:"Project",img:["img/career.jpg"],tags:["RAG and LLMs"]},
 {t:"Clarity",g:"AI proctoring system",d:"Computer-vision backend for real-time face, gaze and activity monitoring in online exams.",tg:"Project",img:["img/clarity.jpg"],tags:["ML and vision"]},
 {t:"Preparation AI",g:"Adaptive practice with LLMs",d:"LLM backend generating adaptive practice questions, explanations and study plans.",tg:"Project",img:["img/prep.jpg"],tags:["RAG and LLMs"]},
 {t:"Algo Trading",g:"Trading intelligence architecture",d:"System design for real-time market analysis, strategy decision support, pre-trade risk and margin checks, execution and reconciliation. Currently at the architecture stage.",tg:"Architecture",img:["img/algo.jpg"],tags:["Architecture"]}
];

/* 05 Open source. Counted from the public repositories on 23 Dec 2026: update when it changes.
   To show a merged pull request in someone else's project, add it to the top of MERGED. */
window.OPEN={commits:143,merged:57,repos:9};
window.MERGED=[
 ["AgentOps","Prompt-injection benchmark, and injection checks on guard requests",GH+"AgentOps/pull/4"],
 ["GST Copilot","GSTR-3B: ITC from 2B, legal set-off, interest, late fee and cross-checks",GH+"GST-Copilot/pull/51"],
 ["GST Copilot","Multi-user firm workspace",GH+"GST-Copilot/pull/43"],
 ["GST Copilot","Evaluation CI pipeline",GH+"GST-Copilot/pull/41"],
 ["GST Copilot","Date-aware retrieval filtering",GH+"GST-Copilot/pull/33"]
];
}
