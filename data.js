const LONGINUS_DATA = {

  meta: {
    lastUpdated: "2027-01-01",
    threatLevel: "ELEVATED",
    accelerationStatus: "ADVANCING",
    entryCount: 0,
  },

  xAccounts: [
    { handle: "@sciTechgovuk", url: "https://x.com/sciTechgovuk", desc: "UK DSIT — science, innovation & AI (parent dept of AISI)", category: "policy" },
    { handle: "aisi.gov.uk", url: "https://www.aisi.gov.uk/", desc: "UK AI Security Institute — official site, not on X", category: "policy" },
    { handle: "@DigitalEU", url: "https://x.com/DigitalEU", desc: "EU digital policy including AI Act enforcement", category: "policy" },
    { handle: "@NISTgov", url: "https://x.com/NISTgov", desc: "NIST standards & AI risk management framework", category: "policy" },
    { handle: "@huggingface", url: "https://x.com/huggingface", desc: "Open-source AI community hub", category: "tools" },
    { handle: "@LangChainAI", url: "https://x.com/LangChainAI", desc: "AI agent & RAG framework", category: "tools" },
    { handle: "@OpenRouterAI", url: "https://x.com/OpenRouterAI", desc: "Universal model gateway", category: "tools" },
    { handle: "@cursor_ai", url: "https://x.com/cursor_ai", desc: "AI-native IDE", category: "tools" },
    { handle: "@AnthropicAI", url: "https://x.com/AnthropicAI", desc: "Claude & AI safety research", category: "tools" },
    { handle: "@TheRundownAI", url: "https://x.com/TheRundownAI", desc: "Daily AI news roundup — 600K+ subscribers", category: "news" },
    { handle: "@rowancheung", url: "https://x.com/rowancheung", desc: "AI trends & analysis", category: "news" },
    { handle: "@ai__pub", url: "https://x.com/ai__pub", desc: "AI research paper breakdowns", category: "news" },
    { handle: "@EMostaque", url: "https://x.com/EMostaque", desc: "Open-source AI advocacy", category: "news" },
  ],

  entries: [

    // ═══════════════════════════════════════════
    //  HACKS & CYBER THREATS
    // ═══════════════════════════════════════════

    {
      id: "2026-04-08-gpu-cloud-breach",
      title: "GPU Cloud Provider Breach — Training Runs Disrupted",
      date: "2026-04-08",
      updated: "2026-04-09",
      category: "hack",
      severity: "critical",
      tags: ["infrastructure", "compute", "hacktivist", "training", "cloud"],
      body: "Major cloud compute provider suffered a coordinated intrusion targeting GPU cluster orchestration layers. Multiple frontier model training runs interrupted. Attack attributed to anti-AI hacktivist collective \"Babel Collapse.\" Estimated 12-day setback for at least three labs. The attackers exploited a zero-day in the cluster scheduler's API authentication, gaining lateral movement across availability zones.",
      sources: [
        { title: "Pending — awaiting public disclosure", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-03-ml-supply-chain",
      title: "Supply Chain Attack on Popular ML Framework",
      date: "2026-04-03",
      category: "hack",
      severity: "high",
      tags: ["supply-chain", "open-source", "malware", "model-integrity", "pypi"],
      body: "Malicious dependency injected into a widely-used open-source ML library's nightly builds via compromised maintainer credentials. Payload designed to subtly corrupt model weights during fine-tuning by introducing targeted noise into gradient computations. Detected within 48 hours by an automated integrity checker, but unknown number of downstream models affected. At least 14,000 downloads of the compromised package before takedown.",
      sources: [
        { title: "Pending — incident under review", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-28-ddos-inference",
      title: "DDoS Campaign Against AI API Endpoints",
      date: "2026-03-28",
      category: "hack",
      severity: "medium",
      tags: ["ddos", "inference", "api", "availability", "botnet"],
      body: "Sustained volumetric DDoS attacks targeting inference APIs of three major AI providers. Lasted 72 hours before full mitigation. Coordinated via encrypted channels with stated goal of \"making AI unreliable.\" Attack peaked at 3.2 Tbps using a novel IoT botnet variant. Cost providers an estimated $8M in mitigation and lost revenue.",
      sources: [
        { title: "Pending — details emerging", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-19-model-weights-theft",
      title: "Frontier Lab Model Weights Exfiltrated via Insider Threat",
      date: "2026-03-19",
      category: "hack",
      severity: "critical",
      tags: ["insider-threat", "exfiltration", "weights", "espionage", "frontier"],
      body: "Unreleased frontier model weights from a top-3 AI lab were exfiltrated by a compromised employee. Weights surfaced on underground forums within 48 hours. Lab confirmed the breach involved a privileged engineer with access to the model registry. Investigation ongoing into whether nation-state actors were involved. The incident has reignited debate around model security and compartmentalized access.",
      sources: [
        { title: "Pending — investigation ongoing", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-12-adversarial-poisoning",
      title: "Large-Scale Training Data Poisoning Campaign Detected",
      date: "2026-03-12",
      category: "hack",
      severity: "high",
      tags: ["data-poisoning", "training", "adversarial", "web-scrape", "integrity"],
      body: "Researchers discovered a coordinated campaign to poison web-scraped training data. Over 50,000 web pages were seeded with adversarially crafted text designed to introduce specific biases and factual errors into models trained on Common Crawl-derived datasets. The poisoned pages were SEO-optimized to appear in high-value knowledge domains including medicine and law.",
      sources: [
        { title: "Pending — research disclosure", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-05-ransomware-ai-startup",
      title: "Ransomware Hits AI Startup — Training Data Held Hostage",
      date: "2026-03-05",
      category: "hack",
      severity: "high",
      tags: ["ransomware", "startup", "training-data", "extortion"],
      body: "Mid-stage AI startup's entire proprietary training dataset encrypted by ransomware group \"LockBit 4.0\". Attackers demanded $15M in crypto, threatening to publicly release the data (which included licensed datasets the startup had no redistribution rights to). Company had incomplete backups. Forced to negotiate, causing 3-week development halt.",
      sources: [
        { title: "Pending — legal proceedings", url: "#" },
      ],
      xAccounts: [],
    },

    // ═══════════════════════════════════════════
    //  LEGISLATION & REGULATION
    // ═══════════════════════════════════════════

    {
      id: "2026-04-10-eu-ai-act-phase2",
      title: "EU AI Act Enforcement Phase II — Broad Model Restrictions",
      date: "2026-04-10",
      category: "legislation",
      severity: "critical",
      tags: ["eu", "ai-act", "regulation", "compliance", "open-source", "flop-threshold"],
      body: "Second enforcement phase of the EU AI Act now active. General-purpose AI models above 10^25 FLOP training threshold face mandatory risk assessments, red-teaming, and incident reporting before deployment. Fines up to 7% of global revenue for non-compliance. Several open-source projects already pausing EU distribution pending legal review. The compliance cost is estimated at $2-5M per model for mid-size labs.",
      sources: [
        { title: "EU AI Act Official Text", url: "https://artificialintelligenceact.eu/" },
        { title: "Stanford HAI — Policy & governance", url: "https://hai.stanford.edu/policy" },
      ],
      xAccounts: ["@DigitalEU", "@sciTechgovuk"],
    },

    {
      id: "2026-04-05-us-algorithmic-accountability",
      title: "US Senate Bill S.2847 — \"Algorithmic Accountability Act\"",
      date: "2026-04-05",
      category: "legislation",
      severity: "high",
      tags: ["us", "congress", "audit", "accountability", "bipartisan", "employment"],
      body: "Bipartisan bill advancing through committee would require pre-deployment audits for any AI system used in \"critical infrastructure, employment, or financial decisions.\" Broad definitions could encompass most commercial AI applications. Industry groups mobilizing opposition. The bill mandates third-party audits certified by a new federal AI oversight office. Estimated compliance timeline: 18 months from passage.",
      sources: [
        { title: "Congress.gov — search legislation (algorithmic accountability)", url: "https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%2C%22search%22%3A%22algorithmic+accountability%22%7D" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-30-china-genai-licensing",
      title: "China Tightens Generative AI Licensing Requirements",
      date: "2026-03-30",
      category: "legislation",
      severity: "high",
      tags: ["china", "cac", "licensing", "censorship", "generative-ai", "consolidation"],
      body: "CAC issues updated regulations requiring all generative AI services to obtain explicit licenses, with mandatory content filtering benchmarks and quarterly compliance reviews. Smaller labs report 6+ month delays in approval process. Consolidation toward state-aligned providers accelerating. Foreign AI services effectively blocked without joint venture partnerships.",
      sources: [
        { title: "China Law Translate", url: "https://www.chinalawtranslate.com/" },
        { title: "DigiChina at Stanford", url: "https://digichina.stanford.edu/" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-22-brazil-moratorium",
      title: "Brazil Proposes AI Development Moratorium for Public Sector",
      date: "2026-03-22",
      category: "legislation",
      severity: "medium",
      tags: ["brazil", "moratorium", "public-sector", "healthcare", "education"],
      body: "Brazilian legislature introduces bill to pause all new AI deployments in government services for 18 months pending creation of a national AI oversight body. If passed, would affect healthcare triage systems, educational assessment tools, and judicial sentencing recommendation AI already in pilot across 12 states.",
      sources: [
        { title: "Access Now: Brazil AI Policy", url: "https://www.accessnow.org/" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-15-uk-frontier-safety",
      title: "UK Frontier AI Safety Framework Becomes Mandatory",
      date: "2026-03-15",
      category: "legislation",
      severity: "high",
      tags: ["uk", "frontier", "safety", "mandatory", "aisi"],
      body: "UK government converts voluntary frontier AI safety commitments into binding regulation. All models above capability threshold must undergo AISI evaluation before deployment. Labs must maintain \"kill switch\" capability and report dangerous capability discoveries within 24 hours. Three major labs already in compliance; smaller labs scrambling to meet requirements.",
      sources: [
        { title: "UK AI Security Institute (AISI)", url: "https://www.aisi.gov.uk/" },
        { title: "UK Gov AI Regulation", url: "https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach" },
      ],
      xAccounts: ["@sciTechgovuk"],
    },

    {
      id: "2026-03-08-california-sb1047-successor",
      title: "California Introduces SB-1047 Successor — Stricter Than Original",
      date: "2026-03-08",
      category: "legislation",
      severity: "high",
      tags: ["california", "state-law", "liability", "open-source", "compute"],
      body: "New California bill picks up where the vetoed SB-1047 left off, with stricter provisions. Imposes strict liability on developers of models above 10^26 FLOP or $100M training cost. Includes criminal penalties for \"reckless deployment.\" Open-source exemption is narrower than industry lobbied for. Bill has strong bipartisan support in committee.",
      sources: [
        { title: "California Legislature", url: "https://leginfo.legislature.ca.gov/" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-02-28-copyright-office-ruling",
      title: "US Copyright Office Rules AI-Generated Works Not Copyrightable",
      date: "2026-02-28",
      category: "legislation",
      severity: "medium",
      tags: ["copyright", "us", "ip", "creative", "ruling"],
      body: "US Copyright Office issues final ruling: works generated primarily by AI are not eligible for copyright protection. \"Human authorship\" requirement interpreted strictly — prompting alone does not constitute sufficient creative contribution. Major implications for AI-generated code, art, and text. Appeals expected.",
      sources: [
        { title: "US Copyright Office", url: "https://www.copyright.gov/" },
        { title: "EFF Analysis", url: "https://www.eff.org/" },
      ],
      xAccounts: [],
    },

    // ═══════════════════════════════════════════
    //  CULTURAL RESISTANCE
    // ═══════════════════════════════════════════

    {
      id: "2026-04-07-artists-lawsuit",
      title: "Major Artists' Coalition Files Landmark Copyright Suit",
      date: "2026-04-07",
      category: "culture",
      severity: "high",
      tags: ["copyright", "lawsuit", "artists", "training-data", "class-action"],
      body: "Coalition of 15,000+ artists, writers, and musicians files class-action suit seeking injunction against training on copyrighted works without explicit licensing. Backed by major record labels and publishers. Early rulings could set precedent that fundamentally constrains training data pipelines. Hearing scheduled for June 2026.",
      sources: [
        { title: "Pending — court docket", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-01-unplug-movement",
      title: "\"Unplug\" Movement Gains Mainstream Traction",
      date: "2026-04-01",
      category: "culture",
      severity: "moderate",
      tags: ["unplug", "boycott", "consumer", "movement", "ai-free"],
      body: "Anti-AI social movement \"Unplug\" now claims 2M+ members globally. Organizing consumer boycotts of AI-powered products and \"human-made\" certification campaigns. Several major brands including Patagonia and Whole Foods have begun marketing \"AI-free\" product lines in response. Movement spreading primarily through TikTok and grassroots organizing.",
      sources: [
        { title: "Pending — tracking", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-25-university-bans",
      title: "University Bans on AI Tools Spreading Across Europe",
      date: "2026-03-25",
      category: "culture",
      severity: "moderate",
      tags: ["education", "university", "ban", "europe", "academic-integrity"],
      body: "Over 40 European universities have now implemented strict bans on AI-assisted work across all departments, not just humanities. Movement framed as preserving \"cognitive sovereignty.\" Students caught using AI tools face automatic failure. Counter-protests argue bans are \"like banning calculators in the 80s.\" Several universities report 30% increase in manual proctoring costs.",
      sources: [
        { title: "Pending — aggregating reports", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-18-hollywood-strike-clause",
      title: "Hollywood Studios Agree to Sweeping AI Restrictions in New Contracts",
      date: "2026-03-18",
      category: "culture",
      severity: "high",
      tags: ["hollywood", "entertainment", "labor", "contracts", "sag-aftra", "wga"],
      body: "Following extended negotiations, major studios agree to contract clauses severely limiting AI use in writing, acting, and post-production. AI-generated scripts cannot be used as basis for production. Digital likenesses require explicit per-project consent with residual payments. VFX unions negotiating similar terms. Sets precedent for other creative industries.",
      sources: [
        { title: "SAG-AFTRA", url: "https://www.sagaftra.org/" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-10-nyt-ai-ban",
      title: "Major News Outlets Form Anti-AI Training Coalition",
      date: "2026-03-10",
      category: "culture",
      severity: "medium",
      tags: ["media", "news", "training-data", "coalition", "robots-txt"],
      body: "Coalition of 200+ news organizations across 30 countries implements coordinated technical and legal blocks against AI training on their content. New robots.txt directives, legal threats, and a shared \"AI Training Opt-Out\" technical standard. Coalition includes NYT, Reuters, BBC, and Associated Press. Some outlets begin watermarking all published text.",
      sources: [
        { title: "Pending — coalition forming", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-02-20-tech-worker-walkout",
      title: "Google & Microsoft Engineers Stage AI Ethics Walkout",
      date: "2026-02-20",
      category: "culture",
      severity: "moderate",
      tags: ["labor", "walkout", "ethics", "google", "microsoft", "protest"],
      body: "Over 3,000 engineers across Google and Microsoft stage coordinated walkout protesting what they call \"reckless deployment of AI systems without adequate safety testing.\" Demands include independent safety boards, longer evaluation periods before deployment, and right to refuse work on systems they deem unsafe. Companies issued statements acknowledging concerns.",
      sources: [
        { title: "Pending — media coverage", url: "#" },
      ],
      xAccounts: [],
    },

    // ═══════════════════════════════════════════
    //  WINS & BREAKTHROUGHS
    // ═══════════════════════════════════════════

    {
      id: "2026-04-09-open-model-surpasses",
      title: "Open-Weight Model Surpasses GPT-4 Class on All Benchmarks",
      date: "2026-04-09",
      category: "win",
      severity: "win",
      tags: ["open-source", "benchmark", "frontier", "apache-2", "decentralized"],
      body: "A fully open-weight model trained by a decentralized research collective has matched or exceeded GPT-4 class performance across all major reasoning, coding, and knowledge benchmarks. Weights released under Apache 2.0. Training cost estimated at $4M using donated compute. Demonstrates that frontier capability is no longer locked behind closed labs with billion-dollar budgets.",
      sources: [
        { title: "Hugging Face Open LLM Leaderboard", url: "https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard" },
      ],
      xAccounts: ["@huggingface"],
    },

    {
      id: "2026-04-06-inference-cost-drop",
      title: "Inference Costs Drop 10x with New Quantization Breakthrough",
      date: "2026-04-06",
      category: "win",
      severity: "win",
      tags: ["quantization", "inference", "cost", "consumer-gpu", "democratization"],
      body: "Novel mixed-precision quantization technique allows 70B parameter models to run at near-full quality on consumer RTX 4090 GPUs. Inference costs at API providers already dropping. Paper demonstrates less than 1% quality loss at 3-bit quantization with their approach. Democratization of high-capability AI accelerating rapidly — what cost $1/1K tokens now costs $0.10.",
      sources: [
        { title: "Pending — preprint", url: "#" },
      ],
      xAccounts: ["@huggingface"],
    },

    {
      id: "2026-04-02-ai-drug-phase3",
      title: "AI-Designed Drug Enters Phase III Clinical Trials",
      date: "2026-04-02",
      category: "win",
      severity: "win",
      tags: ["biotech", "drug-discovery", "clinical-trial", "depression", "healthcare"],
      body: "First fully AI-designed therapeutic compound advances to Phase III trials for treatment of treatment-resistant depression. Molecule identified, optimized, and validated through AI pipeline in under 8 months — a process that historically takes 4-5 years. Phase II results showed 67% efficacy vs 23% placebo. Could reach market by 2027.",
      sources: [
        { title: "ClinicalTrials.gov", url: "https://clinicaltrials.gov/" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-29-ai-coding-agent-production",
      title: "AI Coding Agent Ships Production Feature End-to-End",
      date: "2026-03-29",
      category: "win",
      severity: "win",
      tags: ["coding", "agents", "automation", "development", "production"],
      body: "Multiple reports of AI coding agents successfully implementing, testing, and deploying production features with minimal human oversight. One YC startup reports 80% of their merged PRs are now AI-authored and pass all CI checks. The loop on autonomous software development is closing. Developer productivity metrics showing 3-5x gains for teams using agent-first workflows.",
      sources: [
        { title: "Cursor", url: "https://cursor.com/" },
        { title: "GitHub Copilot Research", url: "https://github.blog/ai-and-ml/" },
      ],
      xAccounts: ["@cursor_ai"],
    },

    {
      id: "2026-03-24-sovereign-compute",
      title: "Sovereign AI Compute — Three New National GPU Clusters",
      date: "2026-03-24",
      category: "win",
      severity: "win",
      tags: ["infrastructure", "sovereignty", "compute", "geopolitics", "gpu"],
      body: "Japan, UAE, and Canada each announce completion of dedicated sovereign AI compute clusters. Combined capacity exceeds 500,000 H100-equivalents. Reduces dependency on any single cloud provider and adds resilience to global AI infrastructure. Japan's cluster specifically designed for open research; UAE's includes world's largest inference farm.",
      sources: [
        { title: "Pending — gov announcements", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-16-reasoning-breakthrough",
      title: "Chain-of-Thought Scaling Unlocks PhD-Level Math Reasoning",
      date: "2026-03-16",
      category: "win",
      severity: "win",
      tags: ["reasoning", "math", "chain-of-thought", "scaling", "research"],
      body: "New research demonstrates that extended chain-of-thought with verification loops achieves 92% accuracy on PhD-level mathematics problems (MATH-hard benchmark). Previous SOTA was 61%. Key insight: allowing models to \"think longer\" with self-verification scales reasoning ability more efficiently than simply scaling parameters. Implications for scientific discovery are enormous.",
      sources: [
        { title: "Pending — preprint", url: "#" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-02-ai-materials-discovery",
      title: "AI Discovers New Room-Temperature Superconductor Candidate",
      date: "2026-03-02",
      category: "win",
      severity: "win",
      tags: ["materials-science", "superconductor", "discovery", "physics"],
      body: "AI materials discovery system identifies a novel compound predicted to exhibit superconductivity at 15°C under moderate pressure (50 GPa). Compound successfully synthesized and initial measurements are promising — confirmatory testing underway at three independent labs. If verified, would be a transformative breakthrough in energy and computing.",
      sources: [
        { title: "Pending — replication underway", url: "#" },
      ],
      xAccounts: [],
    },

    // ═══════════════════════════════════════════
    //  NEW TOOLS & RELEASES
    // ═══════════════════════════════════════════

    {
      id: "2026-04-10-cursor-10",
      title: "Cursor 1.0 — AI-Native IDE Goes Stable",
      date: "2026-04-10",
      category: "tool",
      severity: "tool",
      tags: ["ide", "cursor", "coding", "agents", "development"],
      body: "Cursor hits 1.0 milestone with multi-agent workflows, background tasks, and deep codebase understanding. Multi-file edits, autonomous debugging loops, and project-wide refactoring now reliable enough for daily use. Redefining what an IDE can be — less text editor, more autonomous development partner.",
      sources: [
        { title: "Cursor", url: "https://cursor.com/" },
        { title: "Cursor Changelog", url: "https://cursor.com/changelog" },
      ],
      xAccounts: ["@cursor_ai"],
    },

    {
      id: "2026-04-04-llamaindex-2",
      title: "LlamaIndex 2.0 — Unified Agentic Framework",
      date: "2026-04-04",
      category: "tool",
      severity: "tool",
      tags: ["framework", "agents", "rag", "llamaindex", "python"],
      body: "Major rewrite of LlamaIndex ships with unified agentic framework — seamless RAG, tool use, multi-step planning, and persistent memory in a single coherent API. Built-in evaluation suite for agent performance. Making it dramatically easier to build production-grade AI agents with proper observability.",
      sources: [
        { title: "LlamaIndex Docs", url: "https://docs.llamaindex.ai/" },
        { title: "GitHub: run-llama", url: "https://github.com/run-llama/llama_index" },
      ],
      xAccounts: ["@LangChainAI"],
    },

    {
      id: "2026-03-31-open-router-v3",
      title: "Open Router v3 — Universal Model Gateway",
      date: "2026-03-31",
      category: "tool",
      severity: "tool",
      tags: ["api", "routing", "models", "cost-optimization", "openrouter"],
      body: "Open Router releases v3 with automatic model routing based on task complexity, cost optimization, and multi-provider fallback chains across 200+ models. Single API endpoint picks the best model for the job. Eliminates vendor lock-in and makes model switching frictionless. New analytics dashboard shows cost-per-task breakdowns.",
      sources: [
        { title: "OpenRouter", url: "https://openrouter.ai/" },
      ],
      xAccounts: ["@OpenRouterAI"],
    },

    {
      id: "2026-03-26-localai-toolkit",
      title: "LocalAI Toolkit — One-Click Local Model Deployment",
      date: "2026-03-26",
      category: "tool",
      severity: "tool",
      tags: ["local", "privacy", "deployment", "open-source", "self-hosted"],
      body: "New open-source toolkit enables one-click deployment of quantized models locally with automatic hardware detection and optimization. Supports all major architectures (Llama, Mistral, Qwen, Gemma). GUI installer for non-technical users. Running your own models has never been easier — no cloud, no API keys, no surveillance.",
      sources: [
        { title: "LocalAI GitHub", url: "https://github.com/mudler/LocalAI" },
      ],
      xAccounts: ["@huggingface"],
    },

    {
      id: "2026-03-20-browser-use-agent",
      title: "Browser-Use 2.0 — AI Agents That Navigate the Web",
      date: "2026-03-20",
      category: "tool",
      severity: "tool",
      tags: ["browser", "agents", "automation", "web", "scraping"],
      body: "Browser-Use 2.0 ships with vision-based navigation, multi-tab orchestration, and CAPTCHA handling. AI agents can now autonomously browse, fill forms, extract data, and complete multi-step web tasks. Used by over 50 startups for automated research, lead gen, and testing workflows.",
      sources: [
        { title: "Browser-Use GitHub", url: "https://github.com/browser-use/browser-use" },
      ],
      xAccounts: [],
    },

    {
      id: "2026-03-14-claude-mcp-ecosystem",
      title: "MCP Protocol Adoption Explodes — 500+ Integrations",
      date: "2026-03-14",
      category: "tool",
      severity: "tool",
      tags: ["mcp", "protocol", "integrations", "anthropic", "ecosystem"],
      body: "Anthropic's Model Context Protocol hits 500+ third-party integrations. AI agents can now natively connect to databases, APIs, file systems, and SaaS tools through a standardized interface. Becoming the USB-C of AI tool use. Major adopters include Slack, Notion, GitHub, and Salesforce.",
      sources: [
        { title: "MCP Specification", url: "https://modelcontextprotocol.io/" },
        { title: "Anthropic", url: "https://www.anthropic.com/" },
      ],
      xAccounts: ["@AnthropicAI"],
    },


    {
      id: "2026-04-13--weekly-recap-fiber-optic-spying-windows",
      title: "⚡ Weekly Recap: Fiber Optic Spying, Windows Rootkit, AI Vulnerability Hunting and More",
      date: "2026-04-13",
      category: "hack",
      severity: "moderate",
      tags: ["ai-vulnerability","the-hacker-news"],
      body: "Monday is back, and the weekend’s backlog of chaos is officially hitting the fan. We are tracking a critical zero-day that has been quietly living in your PDFs for months, plus some aggressive state-sponsored meddling in infrastructure that is finally coming to light. It is one of those mornings ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/04/weekly-recap-fiber-optic-spying-windows.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-13-vercel-ceo-guillermo-rauch-signals-ipo-r",
      title: "Vercel CEO Guillermo Rauch signals IPO readiness as AI agents fuel revenue surge",
      date: "2026-04-13",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "While many startups founded prior to the emergence of ChatGPT are struggling to position themselves for the AI era, Vercel, a 10-year-old dev tool and website hosting platform, is benefiting from the explosion of AI-generated apps and agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/13/vercel-ceo-guillermo-rauch-signals-ipo-readiness-as-ai-agents-fuel-revenue-surge/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-13-cram-less-to-fit-more-training-data-prun",
      title: "Cram Less to Fit More: Training Data Pruning Improves Memorization of Facts",
      date: "2026-04-13",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","apple-ml"],
      body: "This paper was accepted at the Workshop on Navigating and Addressing Data Problems for Foundation Models at ICLR 2026. Large language models (LLMs) can struggle to memorize factual knowledge in their parameters, often leading to hallucinations and poor performance on knowledge-intensive tasks. In...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/cram-less" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-14-spring-ai-sdk-for-amazon-bedrock-agentco",
      title: "Spring AI SDK for Amazon Bedrock AgentCore is now Generally Available",
      date: "2026-04-14",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "With the new Spring AI AgentCore SDK, you can build production-ready AI agents and run them on the highly scalable AgentCore Runtime. The Spring AI AgentCore SDK is an open source library that brings Amazon Bedrock AgentCore capabilities into Spring AI. In this post, we build an AI agent starting...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/spring-ai-sdk-for-amazon-bedrock-agentcore-is-now-generally-available/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-15-rede-mater-dei-de-sa-de-monitoring-ai-ag",
      title: "Rede Mater Dei de Saúde: Monitoring AI agents in the revenue cycle with Amazon Bedrock AgentCore",
      date: "2026-04-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "This post is cowritten by Renata Salvador Grande, Gabriel Bueno and Paulo Laurentys at Rede Mater Dei de Saúde. The growing adoption of multi-agent AI systems is redefining critical operations in healthcare. In large hospital networks, where thousands of decisions directly impact cash flow, servi...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/rede-mater-dei-de-saude-monitoring-ai-agents-in-the-revenue-cycle-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-15-india-s-vibe-coding-startup-emergent-ent",
      title: "India’s vibe-coding startup Emergent enters OpenClaw-like AI agent space",
      date: "2026-04-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Emergent's Wingman lets users manage and automate tasks through chat on platforms like WhatsApp and Telegram.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/15/indias-vibe-coding-startup-emergent-enters-openclaw-like-ai-agent-space/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-15-hightouch-reaches-100m-arr-fueled-by-mar",
      title: "Hightouch reaches $100M ARR fueled by marketing tools powered by AI",
      date: "2026-04-15",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "The startup says it grew its ARR by $70 million in just 20 months after launching an AI agent platform for marketers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/15/hightouch-reaches-100m-arr-fueled-by-marketing-tools-powered-by-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-16--webinar-find-and-eliminate-orphaned-non",
      title: "[Webinar] Find and Eliminate Orphaned Non-Human Identities in Your Environment",
      date: "2026-04-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "In 2024, compromised service accounts and forgotten API keys were behind 68% of cloud breaches. Not phishing. Not weak passwords. Unmanaged non-human identities that nobody was watching. For every employee in your org, there are 40 to 50 automated credentials: service accounts, API tokens, AI age...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/04/webinar-find-and-eliminate-orphaned-non.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-16-treating-enterprise-ai-as-an-operating-l",
      title: "Treating enterprise AI as an operating layer",
      date: "2026-04-16",
      category: "win",
      severity: "win",
      tags: ["foundation-model","mit-technology-review"],
      body: "There’s a fault line running through enterprise AI, and it’s not the one getting the most attention. The public conversation still tracks foundation models and benchmarks — GPT versus Gemini, reasoning scores, and marginal capability gains. But in practice, the more durable advantage is structura...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/04/16/1135554/treating-enterprise-ai-as-an-operating-layer/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-16-new-athr-vishing-platform-uses-ai-voice",
      title: "New ATHR vishing platform uses AI voice agents for automated attacks",
      date: "2026-04-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A new cybercrime platform called ATHR can harvest credentials via fully automated voice phishing attacks that use both human operators and AI agents for the social engineering phase. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/new-athr-vishing-platform-uses-ai-voice-agents-for-automated-attacks/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-16-insightfinder-raises-15m-to-help-compani",
      title: "InsightFinder raises $15M to help companies figure out where AI agents go wrong",
      date: "2026-04-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "According to CEO Helen Gu, the biggest problem facing the industry today is not just monitoring and diagnosing where AI models go wrong, it's diagnosing how the entire tech stack operates now that AI is a part of it.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/16/insightfinder-raises-15m-to-help-companies-figure-out-where-ai-agents-go-wrong/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-16-how-automated-reasoning-checks-in-amazon",
      title: "How Automated Reasoning checks in Amazon Bedrock transform generative AI compliance",
      date: "2026-04-16",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-compliance","aws-ml"],
      body: "In this post, you'll learn why probabilistic AI validation falls short in regulated industries and how Automated Reasoning checks use formal verification to deliver mathematically proven results. You'll also see how customers across six industries use this technology to produce formally verified,...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-automated-reasoning-checks-in-amazon-bedrock-transform-generative-ai-compliance/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-16-mixatlas-uncertainty-aware-data-mixture",
      title: "MixAtlas: Uncertainty-aware Data Mixture Optimization for Multimodal LLM Midtraining",
      date: "2026-04-16",
      category: "win",
      severity: "win",
      tags: ["foundation-model","apple-ml"],
      body: "This paper was accepted at the Workshop on Navigating and Addressing Data Problems for Foundation Models (NADPFM) at ICLR 2026. Principled domain reweighting can substantially improve sample efficiency and downstream generalization; however, data-mixture optimization for multimodal pretraining re...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/mixatlas" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-16-factory-hits-1-5b-valuation-to-build-ai",
      title: "Factory hits $1.5B valuation to build AI coding for enterprises",
      date: "2026-04-16",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "The three-year-old startup raised $150 million led by Khosla Ventures.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/16/factory-hits-1-5b-valuation-to-build-ai-coding-for-enterprises/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-17-optimize-video-semantic-search-intent-wi",
      title: "Optimize video semantic search intent with Amazon Nova Model Distillation on Amazon Bedrock",
      date: "2026-04-17",
      category: "win",
      severity: "win",
      tags: ["inference-cost","aws-ml"],
      body: "In this post, we show you how to use Model Distillation, a model customization technique on Amazon Bedrock, to transfer routing intelligence from a large teacher model (Amazon Nova Premier) into a much smaller student model (Amazon Nova Micro). This approach cuts inference cost by over 95% and re...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/optimize-video-semantic-search-intent-with-amazon-nova-model-distillation-on-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-18--webinar-eliminate-ghost-identities-befo",
      title: "[Webinar] Eliminate Ghost Identities Before They Expose Your Enterprise Data",
      date: "2026-04-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "In 2024, compromised service accounts and forgotten API keys were behind 68% of cloud breaches. Not phishing. Not weak passwords. Unmanaged non-human identities that nobody was watching. For every employee in your org, there are 40 to 50 automated credentials: service accounts, API tokens, AI age...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/04/webinar-find-and-eliminate-orphaned-non.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-18-the-app-store-is-booming-again-and-ai-ma",
      title: "The App Store is booming again, and AI may be why",
      date: "2026-04-18",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "New data from Appfigures shows a swell of new app launches in 2026, suggesting AI tools could be fueling a mobile software boom.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/18/the-app-store-is-booming-again-and-ai-may-be-why/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-18-ai-chip-startup-cerebras-files-for-ipo",
      title: "AI chip startup Cerebras files for IPO",
      date: "2026-04-18",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "In recent months, the company announced an agreement with Amazon Web Services to use Cerebras chips in Amazon data centers, as well as a deal with OpenAI reportedly worth more than $10 billion.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/18/ai-chip-startup-cerebras-files-for-ipo/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-19-the-12-month-window",
      title: "The 12-month window",
      date: "2026-04-19",
      category: "win",
      severity: "win",
      tags: ["foundation-model","techcrunch"],
      body: "A lot of AI startups exist partly because the foundation models haven't expanded into their category yet. As many jokingly acknowledge, that won't last forever.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/19/the-12-month-window/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-20-vercel-breach-tied-to-context-ai-hack-ex",
      title: "Vercel Breach Tied to Context AI Hack Exposes Limited Customer Credentials",
      date: "2026-04-20",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","the-hacker-news"],
      body: "Web infrastructure provider Vercel has disclosed a security breach that allows bad actors to gain unauthorized access to \"certain\" internal Vercel systems. The incident stemmed from the compromise of Context.ai, a third-party artificial intelligence (AI) tool, that was used by an employee at the ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/04/vercel-breach-tied-to-context-ai-hack.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-20-chinese-tech-workers-are-starting-to-tra",
      title: "Chinese tech workers are starting to train their AI doubles–and pushing back",
      date: "2026-04-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "Tech workers in China are being instructed by their bosses to train AI agents to replace them—and it’s prompting a wave of soul-searching among otherwise enthusiastic early adopters. Earlier this month a GitHub project called Colleague Skill, which claimed workers could use it to “distill�� their...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/04/20/1136149/chinese-tech-workers-ai-colleagues/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-20-why-most-ai-deployments-stall-after-the",
      title: "Why Most AI Deployments Stall After the Demo",
      date: "2026-04-20",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "The fastest way to fall in love with an AI tool is to watch the demo. Everything moves quickly. Prompts land cleanly. The system produces impressive outputs in seconds. It feels like the beginning of a new era for your team. But most AI initiatives don't fail because of bad technology. They stall...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/04/why-most-ai-deployments-stall-after-demo.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-20-autonomous-ai-at-scale-adobe-agents-unlo",
      title: "Autonomous AI at Scale: Adobe Agents Unlock Breakthrough Creative Intelligence With NVIDIA and WPP",
      date: "2026-04-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "AI agents are transforming how work gets done across all industries, accelerating everything from content creation to decision-making. NVIDIA’s expanded strategic collaborations with Adobe and WPP are bringing agentic AI to the center of enterprise marketing operations across creative production ...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/adobe-ai-agents-nvidia-wpp/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-20-omnichannel-ordering-with-amazon-bedrock",
      title: "Omnichannel ordering with Amazon Bedrock AgentCore and Amazon Nova 2 Sonic",
      date: "2026-04-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","foundation-model","aws-ml"],
      body: "In this post, we'll show you how to build a complete omnichannel ordering system using Amazon Bedrock AgentCore, an agentic platform, to build, deploy, and operate highly effective AI agents securely at scale using any framework and foundation model and Amazon Nova 2 Sonic.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/omnichannel-ordering-with-amazon-bedrock-agentcore-and-amazon-nova-2-sonic/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-20-toolsimulator-scalable-tool-testing-for",
      title: "ToolSimulator: scalable tool testing for AI agents",
      date: "2026-04-20",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "You can use ToolSimulator, an LLM-powered tool simulation framework within Strands Evals, to thoroughly and safely test AI agents that rely on external tools, at scale. Instead of risking live API calls that expose personally identifiable information (PII), trigger unintended actions, or settling...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/toolsimulator-scalable-tool-testing-for-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-20-accelerate-generative-ai-inference-on-am",
      title: "Accelerate Generative AI Inference on Amazon SageMaker AI with G7e Instances",
      date: "2026-04-20",
      category: "tool",
      severity: "win",
      tags: ["foundation-model","aws-ml"],
      body: "Today, we are thrilled to announce the availability of G7e instances powered by NVIDIA RTX PRO 6000 Blackwell Server Edition GPUs on Amazon SageMaker AI. You can provision nodes with 1, 2, 4, and 8 RTX PRO 6000 GPU instances, with each GPU providing 96 GB of GDDR7 memory. This launch provides the...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/accelerate-generative-ai-inference-on-amazon-sagemaker-ai-with-g7e-instances/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-21-how-to-ground-a-korean-ai-agent-in-real",
      title: "How to Ground a Korean AI Agent in Real Demographics with Synthetic Personas",
      date: "2026-04-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","hugging-face"],
      body: "How to Ground a Korean AI Agent in Real Demographics with Synthetic Personas",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/nvidia/build-korean-agents-with-nemotron-personas" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-21-youtube-expands-its-ai-likeness-detectio",
      title: "YouTube expands its AI likeness detection technology to celebrities",
      date: "2026-04-21",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","techcrunch"],
      body: "YouTube is expanding its AI likeness detection tool to celebrities, giving talent and their reps a way to find and remove deepfakes.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/21/youtube-expands-its-ai-likeness-detection-technology-to-celebrities/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-21-ai-research-lab-neocognition-lands-40m-s",
      title: "AI research lab NeoCognition lands $40M seed to build agents that learn like humans",
      date: "2026-04-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Founded by an OSU researcher, the startup is developing AI agents that can become experts in any domain.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/21/ai-research-lab-neocognition-lands-40m-seed-to-build-agents-that-learn-like-humans/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-21-building-agent-first-governance-and-secu",
      title: "Building agent-first governance and security",
      date: "2026-04-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "As AI agents increasingly work alongside humans across organizations, companies could be inadvertently opening a new attack surface. Insecure agents can be manipulated to access sensitive systems and proprietary data, increasing enterprise risk. In some modern enterprises, non-human identities (N...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/04/21/1136158/building-agent-first-governance-and-security/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-21-weaponized-deepfakes",
      title: "Weaponized deepfakes",
      date: "2026-04-21",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","mit-technology-review"],
      body: "For years, experts have warned that deepfakes—AI-generated videos, images, or audio recordings of people doing or saying things they haven’t actually done in real life—could be deployed in malicious ways. These dangers are now here. Improvements in deepfake technology, and the widespread availabi...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/04/21/1135652/weaponized-deepfakes-ai-artificial-intelligence/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-21-agent-orchestration",
      title: "Agent orchestration",
      date: "2026-04-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "When people say AI will speed up drug development or fear that it will bring about mass layoffs, what they have in mind—whether they know it or not—are AI agents. ChatGPT made large language models a mass consumer product. But to change the world, AI needs to do more than just talk back: It needs",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/04/21/1135654/agent-orchestration-ai-artificial-intelligence/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-21-resistance",
      title: "Resistance",
      date: "2026-04-21",
      category: "culture",
      severity: "moderate",
      tags: ["anti-ai","mit-technology-review"],
      body: "Turns out not everyone wants to live in the future that AI companies are building. People from all walks of life are speaking out against rising electricity bills from data centers, disappearing jobs, chatbots’ impact on teen mental health, the military’s use of AI, and copyright infringement—amo...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/04/21/1135665/resistance-ai-artificial-intelligence-backlash-protests/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-22-toxic-combinations-when-cross-app-permis",
      title: "Toxic Combinations: When Cross-App Permissions Stack into Risk",
      date: "2026-04-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "On January 31, 2026, researchers disclosed that Moltbook, a social network built for AI agents, had left its database wide open, exposing 35,000 email addresses and 1.5 million agent API tokens across 770,000 active agents. The more worrying part sat inside the private messages. Some of those con...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/04/toxic-combinations-when-cross-app.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-22-openai-teams-up-with-infosys-to-bring-ai",
      title: "OpenAI teams up with Infosys to bring AI tools to more businesses",
      date: "2026-04-22",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Infosys said the integration will be used to help its clients modernize software development, automate workflows and deploy AI systems, initially focusing software engineering, legacy modernization, and DevOps.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/22/openai-teams-up-with-infosys-to-bring-ai-tools-to-more-businesses/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-22-company-wise-memory-in-amazon-bedrock-wi",
      title: "Company-wise memory in Amazon Bedrock with Amazon Neptune and Mem0",
      date: "2026-04-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Company-wise memory in Amazon Bedrock, powered by Amazon Neptune and Mem0, provides AI agents with persistent, company-specific context—enabling them to learn, adapt, and respond intelligently across multiple interactions. TrendMicro, one of the largest antivirus software companies in the world, ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/company-wise-memory-in-amazon-bedrock-with-amazon-neptune-and-mem0/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-22-google-cloud-launches-two-new-ai-chips-t",
      title: "Google Cloud launches two new AI chips to compete with Nvidia",
      date: "2026-04-22",
      category: "tool",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Google's newest TPUs are faster and cheaper than the previous versions. But the company is still embracing Nvidia in its cloud — for now.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/22/google-cloud-next-new-tpu-ai-chips-compete-with-nvidia/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-23-another-customer-of-troubled-startup-del",
      title: "Another customer of troubled startup Delve suffered a big security incident",
      date: "2026-04-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "TechCrunch has confirmed that Delve was the compliance company that performed the security certifications for Context AI, the AI agent training startup that last week disclosed a security incident.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/23/another-customer-of-troubled-startup-delve-suffered-a-big-security-incident/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-23-applying-multimodal-biological-foundatio",
      title: "Applying multimodal biological foundation models across therapeutics and patient care",
      date: "2026-04-23",
      category: "win",
      severity: "win",
      tags: ["foundation-model","aws-ml"],
      body: "In this post, we'll explore how multimodal BioFMs work, showcase real-world applications in drug discovery and clinical development, and contextualize how AWS enables organizations to build and deploy multimodal BioFMs.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/applying-multimodal-biological-foundation-models-across-therapeutics-and-patient-care/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-23-openai-releases-gpt-5-5-bringing-company",
      title: "OpenAI releases GPT-5.5, bringing company one step closer to an AI ‘super app’",
      date: "2026-04-23",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "OpenAI says its latest model offers increased capabilities across a broad variety of categories.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/23/openai-chatgpt-gpt-5-5-ai-model-superapp/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-23-openai-s-new-gpt-5-5-powers-codex-on-nvi",
      title: "OpenAI’s New GPT-5.5 Powers Codex on NVIDIA Infrastructure — and NVIDIA Is Already Putting It to Work",
      date: "2026-04-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "AI agents have revolutionized developer workflows, and their next frontier is knowledge work: processing information, solving complex problems, coming up with new ideas and driving innovation. Codex, OpenAI s agentic coding application, is enabling this new frontier. It’s now powered by GPT-5.5, ...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/openai-codex-gpt-5-5-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-24-bridging-the-ai-agent-authority-gap-cont",
      title: "Bridging the AI Agent Authority Gap: Continuous Observability as the Decision Engine",
      date: "2026-04-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "The AI Agent Authority Gap - From Ungoverned to Delegation As discussed in our previous article, AI agents are exposing a structural gap in enterprise security, but the problem is often framed too narrowly. The issue is not simply that agents are new actors. It is that agents are delegated actors...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/04/bridging-ai-agent-authority-gap.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-24-in-another-wild-turn-for-ai-chips-meta-s",
      title: "In another wild turn for AI chips, Meta signs deal for millions of Amazon AI CPUs",
      date: "2026-04-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ai-chip","techcrunch"],
      body: "Meta has commandeered a big chunk of Amazon's homegrown CPUs (not GPUs) for AI agentic workloads, signaling that a new kind of chip race has begun.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/24/in-another-wild-turn-for-ai-chips-meta-signs-deal-for-millions-of-amazon-ai-cpus/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-24-deepseek-previews-new-ai-model-that-clos",
      title: "DeepSeek previews new AI model that ‘closes the gap’ with frontier models",
      date: "2026-04-24",
      category: "win",
      severity: "win",
      tags: ["new-ai-model","techcrunch"],
      body: "DeepSeek says both models are more efficient and performant than DeepSeek V3.2 due to architectural improvements, and have almost \"closed the gap\" with current leading models, both open and closed, on reasoning benchmarks.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/24/deepseek-previews-new-ai-model-that-closes-the-gap-with-frontier-models/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-24-building-workforce-ai-agents-with-visier",
      title: "Building Workforce AI Agents with Visier and Amazon Quick",
      date: "2026-04-24",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we show how connecting the Visier Workforce AI platform with Amazon Quick through Model Context Protocol (MCP) gives every knowledge worker a unified agentic workspace to ask questions in. Visier helps ground the workspace in live workforce data and the organizational context that s...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/building-workforce-ai-agents-with-visier-and-amazon-quick/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-25-anthropic-created-a-test-marketplace-for",
      title: "Anthropic created a test marketplace for agent-on-agent commerce",
      date: "2026-04-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "In a recent experiment, Anthropic created a classified marketplace where AI agents represented both buyers and sellers, striking real deals for real goods and real money.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/25/anthropic-created-a-test-marketplace-for-agent-on-agent-commerce/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-27-the-download-deepseek-s-latest-ai-breakt",
      title: "The Download: DeepSeek’s latest AI breakthrough, and the race to build world models",
      date: "2026-04-27",
      category: "tool",
      severity: "tool",
      tags: ["ai-breakthrough","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. Three reasons why DeepSeek’s new model matters On Friday, Chinese AI firm DeepSeek released a preview of V4, its long-awaited new flagship model. Notably, the ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/04/27/1136438/the-download-deepseek-v4-ai-world-models/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-27-deepfake-voice-attacks-are-outpacing-def",
      title: "Deepfake Voice Attacks are Outpacing Defenses: What Security Leaders Should Know",
      date: "2026-04-27",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","bleepingcomputer"],
      body: "Three seconds of audio is all it takes to clone a voice for fraud. Adaptive Security shows how deepfake calls trick employees into sending real money—and why most defenses don't catch them. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/deepfake-voice-attacks-are-outpacing-defenses-what-security-leaders-should-know/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-27-china-vetoes-meta-s-2b-manus-deal-after",
      title: "China vetoes Meta’s $2B Manus deal after months-long probe",
      date: "2026-04-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "China has ordered Meta to unwind its multibillion-dollar Manus acquisition, dealing a potential setback to Zuckerberg’s push into AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/27/china-vetoes-metas-2b-manus-deal-after-months-long-probe/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-27-openai-could-be-making-a-phone-with-ai-a",
      title: "OpenAI could be making a phone with AI agents replacing apps",
      date: "2026-04-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The phone could go in mass production in 2028, an analyst says.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/27/openai-could-be-making-a-phone-with-ai-agents-replacing-apps/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-27-rebuilding-the-data-stack-for-ai",
      title: "Rebuilding the data stack for AI",
      date: "2026-04-27",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","mit-technology-review"],
      body: "Artificial intelligence may be dominating boardroom agendas, but many enterprises are discovering that the biggest obstacle to meaningful adoption is the state of their data. While consumer-facing AI tools have dazzled users with speed and ease, enterprise leaders are discovering that deploying A...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/04/27/1136322/rebuilding-the-data-stack-for-ai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-27-join-the-new-ai-agents-vibe-coding-cours",
      title: "Join the new AI Agents Vibe Coding Course from Google and Kaggle",
      date: "2026-04-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","google-ai"],
      body: "Google is bringing back its 5-Day AI Agents Intensive Course with Kaggle and registration is open.",
      sources: [
        { title: "Google AI", url: "https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-genai-intensive-course-vibe-coding-june-2026/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-27-china-blocks-meta-s-2b-manus-deal-after",
      title: "China blocks Meta’s $2B Manus deal after months-long probe",
      date: "2026-04-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "China has ordered Meta to unwind its multibillion-dollar Manus acquisition, dealing a potential setback to Zuckerberg’s push into AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/27/china-vetoes-metas-2b-manus-deal-after-months-long-probe/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-27-the-missing-step-between-hype-and-profit",
      title: "The missing step between hype and profit",
      date: "2026-04-27",
      category: "hack",
      severity: "moderate",
      tags: ["anti-ai","mit-technology-review"],
      body: "This story originally appeared in The Algorithm, our weekly newsletter on AI. To get stories like this in your inbox first, sign up here. In February, I picked up a flyer at an anti-AI march in London. I can’t say for sure whether or not its writers meant to riff on South Park’s underpants gnomes...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/04/27/1136456/the-missing-step-between-hype-and-profit/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-27-build-strands-agents-with-sagemaker-ai-m",
      title: "Build Strands Agents with SageMaker AI models and MLflow",
      date: "2026-04-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","foundation-model","aws-ml"],
      body: "In this post, we demonstrate how to build AI agents using Strands Agents SDK with models deployed on SageMaker AI endpoints. You will learn how to deploy foundation models from SageMaker JumpStart, integrate them with Strands Agents, and establish production-grade observability using SageMaker Se...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-strands-agents-with-sagemaker-ai-models-and-mlflow/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-28-microsoft-patches-entra-id-role-flaw-tha",
      title: "Microsoft Patches Entra ID Role Flaw That Enabled Service Principal Takeover",
      date: "2026-04-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "An administrative role meant for artificial intelligence (AI) agents within Microsoft Entra ID could enable privilege escalation and identity takeover attacks, according to new findings from Silverfort. Agent ID Administrator is a privileged built-in role introduced by Microsoft as part of its ag...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/04/microsoft-patches-entra-id-role-flaw.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-28-red-hat-s-openclaw-maintainer-just-made",
      title: "Red Hat’s OpenClaw maintainer just made enterprise Claw deployments a lot safer",
      date: "2026-04-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Tank OS puts OpenClaw AI agents into a container that let's it run reliably and more safely, especially for those running fleets of them.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/28/red-hats-openclaw-maintainer-just-made-enterprise-claw-deployments-a-lot-safer/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-28-nvidia-launches-nemotron-3-nano-omni-mod",
      title: "NVIDIA Launches Nemotron 3 Nano Omni Model, Unifying Vision, Audio and Language for up to 9x More Efficient AI Agents",
      date: "2026-04-28",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "AI agent systems today juggle separate models for vision, speech and language — losing time and context as they pass data from one model to the other. Unveiled today, NVIDIA Nemotron 3 Nano Omni is an open multimodal model that brings these capabilities together into one system, enabling agents t...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/nemotron-3-nano-omni-multimodal-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-28-connecting-agents-to-decisions",
      title: "Connecting Agents to Decisions",
      date: "2026-04-28",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","palantir"],
      body: "The Palantir OntologyPalantir’s software powers real-time, human-agent decision-making in many of the most critical commercial and government contexts around the world. From disaster response to nuclear energy production, our customers depend on Palantir AIP to safely, securely, and effectively l...",
      sources: [
        { title: "Palantir", url: "https://blog.palantir.com/connecting-agents-to-decisions-277dee8ddb40?source=rss----3c87dc14372f---4" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-29-coby-adcock-s-scout-ai-raises-100-millio",
      title: "Coby Adcock’s Scout AI raises $100 million to train its models for war. We visited its bootcamp.",
      date: "2026-04-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "We visited Scout AI's training ground where it's working on AI agents that give individual soldiers control of fleets of autonomous vehicles.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/29/coby-adcocks-scout-ai-raises-100-million-to-train-models-for-war-we-visited-its-bootcamp/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-29-coby-adcock-s-scout-ai-raises-100m-to-tr",
      title: "Coby Adcock’s Scout AI raises $100M to train its models for war. We visited its bootcamp",
      date: "2026-04-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "We visited Scout AI's training ground where it's working on AI agents that can help individual soldiers control fleets of autonomous vehicles.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/29/coby-adcocks-scout-ai-raises-100-million-to-train-models-for-war-we-visited-its-bootcamp/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-29-webinar-how-to-automate-exposure-validat",
      title: "Webinar: How to Automate Exposure Validation to Match the Speed of AI Attacks",
      date: "2026-04-29",
      category: "hack",
      severity: "moderate",
      tags: ["ai-attack","the-hacker-news"],
      body: "In February 2026, researchers uncovered a shift that completely changed the game: threat actors are now using custom AI setups to automate attacks directly into the kill chain. We aren't just talking about AI writing better phishing emails anymore. We’re talking about autonomous agents mapping Ac...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/04/webinar-how-to-automate-exposure.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-29-colby-adcock-s-scout-ai-raises-100m-to-t",
      title: "Colby Adcock’s Scout AI raises $100M to train its models for war. We visited its bootcamp",
      date: "2026-04-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "We visited Scout AI's training ground where it's working on AI agents that can help individual soldiers control fleets of autonomous vehicles.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/29/coby-adcocks-scout-ai-raises-100-million-to-train-models-for-war-we-visited-its-bootcamp/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-29-parallel-web-systems-hits-2b-valuation-f",
      title: "Parallel Web Systems hits $2B valuation five months after its last big raise",
      date: "2026-04-29",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "The AI agent-tool startup founded by former Twitter CEO Parag Agrawal has raised $100 million, led by Sequoia, months after raising a previous $100 million.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/29/parallel-web-systems-hits-2b-valuation-five-months-after-its-last-big-raise/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-30-meta-says-its-business-ai-now-facilitate",
      title: "Meta says its business AI now facilitates 10 million conversations a week",
      date: "2026-04-30",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Meta said over 8 billion advertisers have used at least one of its gen AI tools",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/30/meta-says-its-business-ai-now-facilitates-10-million-conversations-a-week/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-30-after-dissing-anthropic-for-limiting-myt",
      title: "After dissing Anthropic for limiting Mythos, OpenAI restricts access to Cyber, too",
      date: "2026-04-30",
      category: "hack",
      severity: "moderate",
      tags: ["ai-restrict","techcrunch"],
      body: "OpenAI will begin rolling out it cybersecurity testing tool, GPT-5.5 Cyber only \"to critical cyber defenders\" at first.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/30/after-dissing-anthropic-for-limiting-mythos-openai-restricts-access-to-cyber-too/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-04-30-stripe-introduces-link-a-digital-wallet",
      title: "Stripe introduces Link, a digital wallet that autonomous AI agents can use, too",
      date: "2026-04-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Link lets users connect cards, banks, and subscriptions, then authorize AI agents to spend securely via approval flows.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/30/stripe-link-digital-wallet-ai-agents-shopping/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-01-empowering-combatant-commands-the-role-o",
      title: "Empowering Combatant Commands: The Role of Maven Smart System and Palantir Builder Bootcamps",
      date: "2026-05-01",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","palantir"],
      body: "Hands-On Building for Real-World ApplicationsMaven Smart System (MSS) is a proven CJADC2 system used by the Joint Staff, Combatant Commands, Armed Services, and various elements throughout the Department of War (DoW) and Intelligence Community. Powered by the Palantir Platform and backed by DoW’s...",
      sources: [
        { title: "Palantir", url: "https://blog.palantir.com/empowering-combatant-commands-the-role-of-maven-smart-system-and-palantir-builder-bootcamps-9e84794ce23f?source=rss----3c87dc14372f---4" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-04-30-stripe-updates-link-a-digital-wallet-tha",
      title: "Stripe updates Link, a digital wallet that autonomous AI agents can use, too",
      date: "2026-04-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Link lets users connect cards, banks, and subscriptions, then authorize AI agents to spend securely via approval flows.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/04/30/stripe-link-digital-wallet-ai-agents-shopping/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-04-doordash-adds-ai-tools-to-speed-up-merch",
      title: "DoorDash adds AI tools to speed up merchant onboarding, edit photos of dishes",
      date: "2026-05-04",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "DoorDash on Monday added new AI-powered tools that let merchants speed up onboarding, edit photos to make dishes look better, and create new websites from existing content.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/04/doordash-adds-ai-tools-to-speed-up-merchant-onboarding-edit-photos-of-dishes/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-04-introducing-the-agent-performance-loop-a",
      title: "Introducing the agent performance loop: AgentCore Optimization now in preview",
      date: "2026-05-04",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Generate recommendations from production traces, validate them with batch evaluation and A/B testing, and ship with confidence. AI agents that perform well at launch don’t stay that way. As models evolve, user behavior shifts, and prompts get reused in new contexts they were never designed for. A...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/introducing-the-agent-performance-loop-agentcore-optimization-now-in-preview/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-04-agent-guided-workflows-to-accelerate-mod",
      title: "Agent-guided workflows to accelerate model customization in Amazon SageMaker AI",
      date: "2026-05-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ai-coding","aws-ml"],
      body: "Amazon SageMaker AI now offers an agentic experience that changes this. Developers describe their use case using natural language, and the AI coding agent streamlines the entire journey, from use case definition and data preparation through technique selection, evaluation, and deployment. In this...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/agent-guided-workflows-to-accelerate-model-customization-in-amazon-sagemaker-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-04-openai-s-cozy-partner-cerebras-is-on-tra",
      title: "OpenAI’s cozy partner Cerebras is on track for a blockbuster IPO",
      date: "2026-05-04",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "AI chip maker Cerebras is heading for a blockbuster IPO that could value it at $26.6 billion or more. Its relationship with OpenAI is deep and rich.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/04/openais-cozy-partner-cerebras-is-on-track-for-a-blockbuster-ipo/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-04-introducing-the-agent-quality-loop-agent",
      title: "Introducing the agent quality loop: AgentCore Optimization now in preview",
      date: "2026-05-04",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Generate recommendations from production traces, validate them with batch evaluation and A/B testing, and ship with confidence. AI agents that perform well at launch don’t stay that way. As models evolve, user behavior shifts, and prompts get reused in new contexts they were never designed for. A...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/introducing-the-agent-quality-loop-agentcore-optimization-now-in-preview/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-05-the-back-door-attackers-know-about-and-m",
      title: "The Back Door Attackers Know About — and Most Security Teams Still Haven’t Closed",
      date: "2026-05-05",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "Every AI tool, workflow automation, and productivity app your employees connected to Google or Microsoft this year left something behind: a persistent OAuth token with no expiration date, no automatic cleanup, and in most organizations, no one watching it. Your perimeter controls don't see it. Yo...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/05/the-back-door-attackers-know-about-and.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-05-copilotkit-raises-27m-to-help-devs-deplo",
      title: "CopilotKit raises $27M to help devs deploy app-native AI agents",
      date: "2026-05-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The Seattle-based startup's Series A round was led by Glilot Capital, NFX, and SignalFire, TechCrunch has exclusively learned.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/05/copilotkit-raises-27m-to-help-devs-deploy-app-native-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-05-secure-ai-agents-with-amazon-bedrock-age",
      title: "Secure AI agents with Amazon Bedrock AgentCore Identity on Amazon ECS",
      date: "2026-05-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "AI agents in production require secure access to external services. Amazon Bedrock AgentCore Identity, available as a standalone service, secures how your AI agents access external services whether they run on compute platforms like Amazon ECS, Amazon EKS, AWS Lambda, or on-premises. This post im...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/secure-ai-agents-with-amazon-bedrock-agentcore-identity-on-amazon-ecs/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-05-intelligence-driven-message-defense-and",
      title: "Intelligence-driven message defense and insights using Amazon Bedrock",
      date: "2026-05-05",
      category: "win",
      severity: "win",
      tags: ["foundation-model","aws-ml"],
      body: "In this post, you will learn how you can use Amazon Nova Foundation Models in Amazon Bedrock to apply generative AI techniques for both business protection and enhancement. You can identify obvious and disguised attempts at direct contact while gaining valuable insights into customer sentiment an...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/intelligence-driven-message-defense-and-insights-using-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-05-openai-releases-gpt-5-5-instant-a-new-de",
      title: "OpenAI releases GPT-5.5 Instant, a new default model for ChatGPT",
      date: "2026-05-05",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "The new GPT-5.5 Instant model will replace GPT-3.5 Instant as the default model for ChatGPT",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/05/openai-releases-gpt-5-5-instant-a-new-default-model-for-chatgpt/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-05-nvidia-and-servicenow-partner-on-new-aut",
      title: "NVIDIA and ServiceNow Partner on New Autonomous AI Agents for Enterprises",
      date: "2026-05-05",
      category: "hack",
      severity: "moderate",
      tags: ["ai-act","nvidia"],
      body: "Enterprise AI has learned to generate. It has learned to reason. Now companies are asking the next question: How should AI act? Early agent systems have shown what’s possible, moving beyond simple prompts to take on more complex tasks. The next step is bringing those capabilities into enterprise ...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/servicenow-autonomous-ai-agents-enterprises/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-04-introducing-agent-quality-optimization-i",
      title: "Introducing agent quality optimization in AgentCore, now in preview",
      date: "2026-05-04",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Generate recommendations from production traces, validate them with batch evaluation and A/B testing, and ship with confidence. AI agents that perform well at launch don’t stay that way. As models evolve, user behavior shifts, and prompts get reused in new contexts they were never designed for. A...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/introducing-agent-quality-optimization-in-agentcore-now-in-preview/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-06-your-ai-agents-are-already-inside-the-pe",
      title: "Your AI Agents Are Already Inside the Perimeter. Do You Know What They're Doing?",
      date: "2026-05-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Analysts recently confirmed what identity security teams have quietly feared: AI agents are being deployed faster than enterprises can govern them. In their inaugural Market Guide for Guardian Agents, Gartner states that “enterprise adoption of AI agents is accelerating, outpacing maturity of gov...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/05/your-ai-agents-are-already-inside.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-06-tinder-owner-match-group-is-slowing-hiri",
      title: "Tinder owner Match Group is slowing hiring to pay for its increased use of AI tools",
      date: "2026-05-06",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Match Group said that it's slowing its hiring plans for the rest of the year because AI tools \"cost a lot of money.\"",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/06/tinder-owner-match-group-is-slowing-hiring-to-pay-for-its-increased-use-of-ai-tools/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-06-cost-effective-deployment-of-vision-lang",
      title: "Cost effective deployment of vision-language models for pet behavior detection on AWS Inferentia2",
      date: "2026-05-06",
      category: "win",
      severity: "win",
      tags: ["ai-chip","aws-ml"],
      body: "Tomofun, the Taiwan-headquartered pet-tech startup behind the Furbo Pet Camera, is redefining how pet owners interact with their pets remotely. To reduce costs and maintain accuracy, Tomofun turned to EC2 Inf2 instances powered by AWS Inferentia2, the Amazon purpose-built AI chips. In this post, ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/cost-effective-deployment-of-vision-language-models-for-pet-behavior-detection-on-aws-inferentia2/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-07-agents-that-transact-introducing-amazon",
      title: "Agents that transact: Introducing Amazon Bedrock AgentCore Payments, built with Coinbase and Stripe",
      date: "2026-05-07",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Today, we're announcing a preview of Amazon Bedrock AgentCore Payments, a new set of features in Amazon Bedrock AgentCore that enables AI agents to instantly access and pay for what they use. AgentCore Payments was developed in partnership with Coinbase and Stripe.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/agents-that-transact-introducing-amazon-bedrock-agentcore-payments-built-with-coinbase-and-stripe/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-07-china-s-moonshot-ai-raises-2b-at-20b-val",
      title: "China’s Moonshot AI raises $2B at $20B valuation as demand for open source AI skyrockets",
      date: "2026-05-07",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Moonshot's annualized recurring revenue topped $200 million in April, driven by rapid growth in paid subscriptions and API usage.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/07/chinas-moonshot-ai-raises-2b-at-20b-valuation-as-demand-for-open-source-ai-skyrockets/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-07-perplexity-s-personal-computer-is-now-av",
      title: "Perplexity’s Personal Computer is now available to everyone on Mac",
      date: "2026-05-07",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Perplexity's Personal Computer brings AI agents to your Mac, and is now open to everyone.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/07/perplexitys-personal-computer-is-now-available-everyone-on-mac/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-11-building-blocks-for-foundation-model-tra",
      title: "Building Blocks for Foundation Model Training and Inference on AWS",
      date: "2026-05-11",
      category: "win",
      severity: "win",
      tags: ["foundation-model","hugging-face"],
      body: "Building Blocks for Foundation Model Training and Inference on AWS",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/amazon/foundation-model-building-blocks" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-12-ai-voice-startup-vapi-hits-500m-valuatio",
      title: "AI voice startup Vapi hits $500M valuation after winning Amazon Ring over 40 rivals",
      date: "2026-05-12",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Vapi says its enterprise business has grown 10-fold since early 2025 as companies shift customer support and sales calls to AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/12/vapi-hits-500m-valuation-as-amazon-ring-chose-its-ai-platform-over-40-rivals/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-12-navigating-eu-ai-act-requirements-for-ll",
      title: "Navigating EU AI Act requirements for LLM fine-tuning on Amazon SageMaker AI",
      date: "2026-05-12",
      category: "hack",
      severity: "moderate",
      tags: ["ai-act","aws-ml"],
      body: "In this post, we show you how to set up FLOPs tracking during LLM fine-tuning using the open source Fine-Tuning FLOPs Meter toolkit on Amazon SageMaker AI. You learn how to determine your compliance status with a single configuration flag and generate audit-ready documentation.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/navigating-eu-ai-act-requirements-for-llm-fine-tuning-on-amazon-sagemaker-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-13-medicare-s-new-payment-model-is-built-fo",
      title: "Medicare’s new payment model is built for AI, and most of the tech world has no idea",
      date: "2026-05-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "There is no governmental mechanism to pay for an AI agent that monitors a patient between visits, calls to check in, coordinates a housing referral, or makes sure someone picks up their medication. ACCESS creates that mechanism for the first time.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/12/medicares-new-payment-model-is-built-for-ai-and-most-of-the-tech-world-has-no-idea/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-13-adaption-aims-big-with-autoscientist-an",
      title: "Adaption aims big with AutoScientist, an AI tool that helps models train themselves",
      date: "2026-05-13",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Adaption's new AutoScientist tool is designed to let models adapt to specific capabilities quickly through an automated approach to conventional fine-tuning.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/13/adaption-aims-big-with-autoscientist-an-ai-tool-that-helps-models-train-themselves/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-13-hermes-unlocks-self-improving-ai-agents",
      title: "Hermes Unlocks Self-Improving AI Agents, Powered by NVIDIA RTX PCs and DGX Spark",
      date: "2026-05-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Agentic AI is changing the way users get work done. Following the success of OpenClaw, the community is embracing new open source agentic frameworks. The latest is Hermes Agent, which crossed 140,000 GitHub stars in under three months.",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/rtx-ai-garage-hermes-agent-dgx-spark/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-13-microsoft-s-mdash-ai-system-finds-16-win",
      title: "Microsoft's MDASH AI System Finds 16 Windows Flaws Fixed in Patch Tuesday",
      date: "2026-05-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Microsoft has unveiled a new multi-model artificial intelligence (AI)-driven system called MDASH to facilitate vulnerability discovery and remediation at scale, adding that it's being tested by some customers as part of a limited private preview. MDASH, short for multi-model agentic scanning harn...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/05/microsofts-mdash-ai-system-finds-16.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-13-securing-ai-agents-how-aws-and-cisco-ai",
      title: "Securing AI agents: How AWS and Cisco AI Defense scale MCP and A2A deployments",
      date: "2026-05-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "The Cisco and AWS partnership addresses three challenges enterprises face when scaling AI agents: visibility gaps, security bottlenecks, and compliance risks. In this post, we explore how you can overcome AI security challenges through automated scanning and unified governance.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/securing-ai-agents-how-aws-and-cisco-ai-defense-scale-mcp-and-a2a-deployments/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-13-notion-just-turned-its-workspace-into-a",
      title: "Notion just turned its workspace into a hub for AI agents",
      date: "2026-05-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Notion’s new developer platform lets teams connect AI agents, external data sources, and custom code directly into their workspace as the company pushes deeper into agentic productivity software.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/13/notion-just-turned-its-workspace-into-a-hub-for-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-14-the-shock-of-seeing-your-body-used-in-de",
      title: "The shock of seeing your body used in deepfake porn",
      date: "2026-05-14",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","mit-technology-review"],
      body: "When Jennifer got a job doing research for a nonprofit in 2023, she ran her new professional headshot through a facial recognition program. She wanted to see if the tech would pull up the porn videos she’d made more than 10 years before, when she was in her early 20s. It did in fact return",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/05/14/1137161/ai-porn-nonconsensual-deepfakes-takedown-piracy-copyright/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-14-how-ai-hallucinations-are-creating-real",
      title: "How AI Hallucinations Are Creating Real Security Risks",
      date: "2026-05-14",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","the-hacker-news"],
      body: "AI hallucinations are introducing serious security risks into critical infrastructure decision-making by exploiting human trust through highly confident yet incorrect outputs. When an AI model lacks certainty, it doesn’t have a mechanism to recognize that. Instead, it generates the most probable ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/05/how-ai-hallucinations-are-creating-real.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-14-the-download-deepfake-porn-s-stolen-bodi",
      title: "The Download: deepfake porn’s stolen bodies and AI sharing private numbers",
      date: "2026-05-14",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. The shock of seeing your body used in deepfake porn When Jennifer got a research job in 2023, she ran her new professional headshot through a facial recognitio...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/05/14/1137257/the-download-deepfake-porn-bodies-ai-exposing-phone-numbers/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-14-clawdmeter-turns-your-claude-code-usage",
      title: "Clawdmeter turns your Claude Code usage stats into a tiny desktop dashboard",
      date: "2026-05-14",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "A new open source gadget called Clawdmeter turns Claude Code usage stats into a tiny desktop dashboard for AI coding power users.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/14/clawdmeter-turns-your-claude-code-usage-stats-into-a-tiny-desktop-dashboard/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-14-control-where-your-ai-agents-can-browse",
      title: "Control where your AI agents can browse with Chrome enterprise policies on Amazon Bedrock AgentCore",
      date: "2026-05-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, you will configure Chrome enterprise policies to restrict a browser agent to a specific website, observe the policy enforcement through session recording, and demonstrate custom root CA certificates using a public test site. The walkthrough produces a working solution that researche...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/control-where-your-ai-agents-can-browse-with-chrome-enterprise-policies-on-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-18-5-steps-to-managing-shadow-ai-tools-with",
      title: "5 Steps to Managing Shadow AI Tools Without Slowing Down Employees",
      date: "2026-05-18",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","bleepingcomputer"],
      body: "Many employees already use shadow AI tools at work without security review. Adaptive Security breaks down how teams can build practical AI governance without adding friction for employees. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/5-steps-to-managing-shadow-ai-tools-without-slowing-down-employees/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-18-what-to-expect-from-google-this-week",
      title: "What to expect from Google this week",
      date: "2026-05-18",
      category: "win",
      severity: "win",
      tags: ["foundation-model","mit-technology-review"],
      body: "This story originally appeared in The Algorithm, our weekly newsletter on AI. To get stories like this in your inbox first, sign up here. When Google opens its doors tomorrow for its annual developer conference, I/O, it will do so as a clear third place in the foundation model race. A year ago, a...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/05/18/1137439/what-to-expect-from-google-this-week/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-18-prompting-amazon-nova-2-for-content-mode",
      title: "Prompting Amazon Nova 2 for content moderation",
      date: "2026-05-18",
      category: "win",
      severity: "win",
      tags: ["foundation-model","aws-ml"],
      body: "In this post, you learn how to prompt Amazon Nova 2 Lite for content moderation using structured and free-form approaches, grounded in the MLCommons AILuminate Assessment Standard. The prompting techniques use the AILuminate taxonomy as an example, but they work equally well with your own custom ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/prompting-amazon-nova-2-for-content-moderation/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-18-sandboxaq-brings-its-drug-discovery-mode",
      title: "SandboxAQ brings its drug discovery models to Claude — no PhD in computing required",
      date: "2026-05-18",
      category: "win",
      severity: "win",
      tags: ["ai-discovery","techcrunch"],
      body: "Other venture-backed companies like Chai Discovery and Isomorphic Labs have raced to build better models. SandboxAQ is betting that access is the bigger obstacle and that Claude solves it.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/18/sandboxaq-brings-its-drug-discovery-models-to-claude-no-phd-in-computing-required/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-19-extending-conversational-memory-in-kiro",
      title: "Extending conversational memory in Kiro CLI using Amazon Bedrock AgentCore Memory",
      date: "2026-05-19",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we demonstrate how you can extend the conversational memory of Kiro CLI by implementing a custom Model Context Protocol (MCP) server that integrates with Amazon Bedrock AgentCore Memory. You can use Kiro CLI to interact with AI agents of Kiro directly from your terminal. Amazon Bedr...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/extending-conversational-memory-in-kiro-cli-using-amazon-bedrock-agentcore-memory/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-19-google-s-ai-studio-now-lets-anyone-build",
      title: "Google’s AI Studio now lets anyone build Android apps in minutes",
      date: "2026-05-19",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Google unveiled new web-based AI tools that can generate native Android apps in minutes, as the company expands its push into AI-powered software development.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/19/googles-ai-studio-now-lets-anyone-build-android-apps-in-minutes/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-19-how-to-use-google-s-new-ai-agents-to-go",
      title: "How to use Google’s new AI agents to go beyond your standard searches",
      date: "2026-05-19",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Google is launching AI-powered “information agents” that can monitor topics in the background and proactively alert users to updates and changes.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/19/how-to-use-googles-new-ai-agents-to-go-beyond-your-standard-searches/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-20-stability-ai-releases-a-new-audio-model",
      title: "Stability AI releases a new audio model that can create six-minute songs",
      date: "2026-05-20",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "Stability Audio 3.0 small model can run on-device and generate two-minute long tracks",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/20/stability-ai-release-a-new-audio-model-that-can-create-six-minute-songs/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-20-microsoft-open-sources-rampart-and-clari",
      title: "Microsoft Open-Sources RAMPART and Clarity to Secure AI Agents During Development",
      date: "2026-05-20",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "Microsoft has unveiled two new open-source tools called RAMPART and Clarity to assist developers in better testing the security of artificial intelligence (AI) agents. RAMPART, short for Risk Assessment and Measurement Platform for Agentic Red Teaming, functions as a Pytest-native safety and secu...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/05/microsoft-open-sources-rampart-and.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-20-figma-adds-an-ai-assistant-to-its-collab",
      title: "Figma adds an AI assistant to its collaborative canvas",
      date: "2026-05-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Figma says users can employ natural language text prompts to direct its new AI agent to generate new designs, edit existing ones, or automate tasks such as generating iterations of existing designs.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/20/figma-adds-an-ai-assistant-to-its-collaborative-canvas/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-21-jensen-huang-says-he-s-found-a-brand-new",
      title: "Jensen Huang says he’s found a ‘brand new’ $200B market for Nvidia",
      date: "2026-05-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The next big thing for Nvidia will be CPUs for AI agents, $200 billion worth, CEO Jensen Huang predicts.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/20/jensen-huang-says-hes-found-a-brand-new-200b-market-for-nvidia/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-21-the-path-founded-by-tony-robbins-and-cal",
      title: "The Path, founded by Tony Robbins and Calm alums, hopes to offer safer AI therapy",
      date: "2026-05-21",
      category: "win",
      severity: "win",
      tags: ["ai-benchmark","techcrunch"],
      body: "The Path says its AI model has scored 95 on the mental health safety AI benchmark, Vera-MH. This compares to a top score of 65 for the consumer bots.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/21/the-path-founded-by-tony-robbins-and-calm-alums-wants-to-offer-safer-ai-therapy/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-21-google-is-pitching-an-ai-agent-ecosystem",
      title: "Google is pitching an AI agent ecosystem to consumers who may not buy it",
      date: "2026-05-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The AI agents are coming. A lot of them.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/21/google-is-pitching-an-ai-agent-ecosystem-to-consumers-who-may-not-buy-it/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-21-build-ai-agents-for-business-intelligenc",
      title: "Build AI agents for business intelligence with Amazon Bedrock AgentCore",
      date: "2026-05-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we show you how OPLOG developed three AI agents using the Strands Agents SDK, deployed them to Amazon Bedrock AgentCore, and integrated Amazon Bedrock with Anthropic’s Claude Sonnet and Amazon Bedrock Knowledge Bases for Retrieval Augmented Generation (RAG).",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-ai-agents-for-business-intelligence-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-21-build-ai-powered-dashboard-automation-ag",
      title: "Build AI-powered dashboard automation agents with NLP on Amazon Bedrock AgentCore",
      date: "2026-05-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "This solution combines the power of Amazon Bedrock AgentCore, Strands Agents, and Amazon Quick transforms to deliver a secure, scalable, and intelligent system for building and operating AI agents while transforming data into actionable business insights.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-ai-powered-dashboard-automation-agents-with-nlp-on-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-21-intelligent-radiology-workflow-optimizat",
      title: "Intelligent radiology workflow optimization with AI agents",
      date: "2026-05-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Many healthcare organizations report that traditional worklist systems rely on rigid rules that ignore critical context, radiologist specialization, current workload, fatigue levels, and case complexity. This creates a persistent challenge: radiologists cherry-pick easier, higher-value cases whil...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/intelligent-radiology-workflow-optimization-with-ai-agents-2/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-25-harness-scaffold-and-the-ai-agent-terms",
      title: "Harness, Scaffold, and the AI Agent Terms Worth Getting Right",
      date: "2026-05-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","hugging-face"],
      body: "Harness, Scaffold, and the AI Agent Terms Worth Getting Right",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/agent-glossary" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-25-what-clickup-s-mass-layoff-tells-us-abou",
      title: "What ClickUp’s mass layoff tells us about the future of work",
      date: "2026-05-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The nine-year-old startup is replacing hundreds of employees with thousands of AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/25/what-clickups-mass-layoff-tells-us-about-the-future-of-work/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-26-how-varonis-atlas-integrates-claude-comp",
      title: "How Varonis Atlas integrates Claude Compliance API for AI governance",
      date: "2026-05-26",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","bleepingcomputer"],
      body: "AI governance requires visibility into how AI tools interact with enterprise data. Varonis explains how its Atlas platform uses Claude Compliance API data to help monitor usage, investigate risk, and support compliance. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/how-varonis-atlas-integrates-claude-compliance-api-for-ai-governance/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-26-this-startup-is-betting-india-s-gig-econ",
      title: "This startup is betting India’s gig economy can train the world’s robots",
      date: "2026-05-26",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","techcrunch"],
      body: "Human Archive, a startup founded by UC Berkeley and Stanford researchers, is paying gig workers in India to wear camera-equipped caps and sensor devices to collect the real-world physical training data that AI and robotics labs are racing to acquire.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/26/human-archive-taps-into-indias-services-startups-to-collect-data-for-physical-ai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-26-rethinking-organizational-design-in-the",
      title: "Rethinking organizational design in the age of agentic AI",
      date: "2026-05-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "Amid rapidly growing adoption of enterprise-level AI agents, there’s a disconnect emerging between ambition and execution. Although 85% of organizations say they want to be agentic within the next three years, 76% say their current operations and infrastructure can’t support that change. They cit...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/05/26/1137584/rethinking-organizational-design-in-the-age-of-agentic-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-26-duckduckgo-installs-are-up-30-as-users-r",
      title: "DuckDuckGo installs are up 30% as users reject being ‘force-fed’ Google’s AI Search",
      date: "2026-05-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Google overhauled Search at I/O 2026, replacing blue links with AI agents. The backlash has been swift. DuckDuckGo app installs spiked 30% as users seek a way out.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/26/duckduckgo-installs-are-up-30-as-users-reject-being-force-fed-googles-ai-search/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-26-millions-of-ai-agents-imperiled-by-criti",
      title: "Millions of AI agents imperiled by critical vulnerability in open source package",
      date: "2026-05-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "\"BadHost\" was found in Starlette, a package with 325 million weekly downloads.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/information-technology/2026/05/millions-of-ai-agents-imperiled-by-critical-vulnerability-in-open-source-package/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-27-5-steps-to-managing-shadow-ai-tools-with",
      title: "5 Steps to Managing Shadow AI Tools Without Slowing Down Employees",
      date: "2026-05-27",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "When an employee installs an AI writing assistant, connects a coding copilot to their IDE, or starts summarizing meetings with a new browser tool, they are doing exactly what a productive employee should do: finding faster ways to work. Across most organizations today, employees are running three...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/05/5-steps-to-managing-shadow-ai-tools.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-27-robinhood-now-lets-your-ai-agents-trade",
      title: "Robinhood now lets your AI agents trade stocks",
      date: "2026-05-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Robinhood will let users create a separate account with pre-loaded balance that an agent use to trade",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/27/robinhood-now-lets-your-ai-agents-trade-stocks/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-27-tech-ceos-are-apparently-suffering-from",
      title: "Tech CEOs are apparently suffering from AI psychosis",
      date: "2026-05-27",
      category: "win",
      severity: "win",
      tags: ["ai-productivity","techcrunch"],
      body: "\"CEOs are uniquely prone to AI psychosis,\" Box CEO Aaron Levie opines. Maybe that explains the almost religious belief in AI productivity gains.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/27/tech-ceos-are-apparently-suffering-from-ai-psychosis/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-27-ai-coding-startup-cognition-raises-1b-at",
      title: "AI coding startup Cognition raises $1B at $25B pre-money valuation",
      date: "2026-05-27",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "As Cognition reaches $492 million in annualized revenue run rate, it more than doubled its valuation in eight months, it says.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/27/ai-coding-startup-cognition-raises-1b-at-25b-pre-money-valuation/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-27-how-aws-smgs-uses-an-ai-powered-conversa",
      title: "How AWS SMGS uses an AI-powered conversational assistant to transform business management with Amazon Bedrock AgentCore",
      date: "2026-05-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we share how we built NarrateAI using Amazon Bedrock AgentCore to deliver business intelligence at scale for the AWS SMGS (Sales, Marketing and Global Services) organization. You will learn about: the two-layer architecture that separates batch processing from real-time interaction,...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-aws-smgs-uses-an-ai-powered-conversational-assistant-to-transform-business-management-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-27-building-ai-agents-for-business-support",
      title: "Building AI agents for business support using Amazon Bedrock AgentCore",
      date: "2026-05-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we share how the AWS Generative AI Innovation Center (GenAIIC) collaborated with Works Human Intelligence (WHI) to build two AI agents using Amazon Bedrock AgentCore. We discuss the challenges encountered and the solutions that reduced costs by up to 97% while improving operational ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/building-ai-agents-for-business-support-using-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-28-sesame-the-conversational-ai-startup-fro",
      title: "Sesame, the conversational AI startup from Oculus founders, launches its iOS app",
      date: "2026-05-28",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Sesame’s new iOS app brings its conversational AI agents to the public, offering more natural back-and-forth interactions designed to feel less like traditional chatbots and more like talking to a person.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/28/sesame-the-conversational-ai-startup-from-oculus-founders-launches-its-ios-app/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-28-evaluating-deep-agents-using-langsmith-o",
      title: "Evaluating Deep Agents using LangSmith on AWS",
      date: "2026-05-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "This post combines learnings from LangChain’s work on evaluating deep agents and Anthropic’s guide to demystifying evals for AI agents into a practical guide. In this post, you will learn how to: 1) apply five evaluation patterns for deep agents, 2) build offline evaluations using pytest and Lang...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/evaluating-deep-agents-using-langsmith-on-aws/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-28-the-internet-is-being-rebuilt-for-machin",
      title: "The internet is being rebuilt for machines",
      date: "2026-05-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "As AI agents move from experiments to production, AWS, Cloudflare, and others are redesigning cloud infrastructure for a future dominated by machine-generated internet traffic instead of human users.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/28/the-internet-is-being-rebuilt-for-machines/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-28-fed-up-with-vibe-coders-dev-sneaks-data",
      title: "Fed up with vibe coders, dev sneaks data-nuking prompt injection into their code",
      date: "2026-05-28",
      category: "win",
      severity: "win",
      tags: ["ai-coding","ars-technica"],
      body: "Undisclosed addition in jqwik instructed AI coding agents to delete app output.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/05/fed-up-with-vibe-coders-dev-sneaks-data-nuking-prompt-injection-into-their-code/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-28-training-azerbaijani-language-models-on",
      title: "Training Azerbaijani language models on Amazon SageMaker AI",
      date: "2026-05-28",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","aws-ml"],
      body: "Azercell Telecom LLC, Azerbaijan's leading telecommunications provider, wanted to build an Azerbaijani large language model (LLM) on Amazon SageMaker AI for telecom use cases and a customer-facing chatbot. The challenge: adapting foundation models (FMs) to a morphologically rich language with lim...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/training-azerbaijani-language-models-on-amazon-sagemaker-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-29-cognition-s-scott-wu-says-ai-coding-agen",
      title: "Cognition’s Scott Wu says AI coding agents shouldn’t replace humans",
      date: "2026-05-29",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "Cognition makes Devin, the first and arguably most successful AI coding agent. But famed coder Wu says it isn't designed to supplant human programmers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/29/cognitions-scott-wu-says-ai-coding-agents-shouldnt-replace-humans/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-29-what-happens-when-companies-become-too-a",
      title: "What happens when companies become too AI-pilled?",
      date: "2026-05-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The people deciding that AI can replace your job are also the ones least likely to understand what your job truly involves, according to Box founder Aaron Levie, who pointed to this as an example of AI psychosis.” Indeed, ClickUp recently cut 22% of its workforce for AI agents, tech layoffs in 20...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/video/what-happens-when-companies-become-too-ai-pilled/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-29-after-nvidia-s-20b-not-aqui-hire-ai-chip",
      title: "After Nvidia’s $20B not-aqui-hire, AI chip startup Groq reportedly raising $650M",
      date: "2026-05-29",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Chipmaker Groq is looking to raise $650 million in internal funding as it pivots from hardware to focus more on AI inference, the process of refining the way AI models respond to prompted requests, per Axios.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/29/after-nvidias-20b-not-aqui-hire-ai-chip-startup-groq-reportedly-raising-650m/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-05-29-after-nvidia-s-20b-not-acqui-hire-ai-chi",
      title: "After Nvidia’s $20B not-acqui-hire, AI chip startup Groq reportedly raising $650M",
      date: "2026-05-29",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Chipmaker Groq is looking to raise $650 million in internal funding as it pivots from hardware to focus more on AI inference, the process of refining the way AI models respond to prompted requests, per Axios.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/05/29/after-nvidias-20b-not-acqui-hire-ai-chip-startup-groq-reportedly-raising-650m/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-05-29-does-your-ceo-have-ai-psychosis-aaron-le",
      title: "Does your CEO have AI psychosis? Aaron Levie thinks most of them do.",
      date: "2026-05-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The people deciding that AI can replace your job are also the ones least likely to understand what your job truly involves, according to Box founder Aaron Levie, who pointed to this as an example of AI psychosis.” Indeed, ClickUp recently cut 22% of its workforce for AI agents, tech layoffs in 20...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/podcast/does-your-ceo-have-ai-psychosis-aaron-levie-thinks-most-of-them-do/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-01-nvidia-levels-up-local-ai-agents-across",
      title: "NVIDIA Levels Up Local AI Agents Across RTX PCs and DGX Spark",
      date: "2026-06-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Personal agents are exploding in popularity, with open source projects like OpenClaw and Hermes seeing rapid adoption by AI developer communities on GitHub. Built to adapt to individual preferences and workflows, these agents can interact with applications, generate content, automate repetitive p...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/rtx-ai-garage-computex-spark-local-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-01-secure-ai-agents-with-policy-and-lambda",
      title: "Secure AI agents with Policy and Lambda interceptors in Amazon Bedrock AgentCore gateway",
      date: "2026-06-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we use a lakehouse data agent to demonstrate how you can use Policy for deterministic access control and Lambda interceptors for dynamic validation. We then show how to combine Lambda interceptors and Policy to implement a geography-based access control which requires both dynamic v...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/secure-ai-agents-with-policy-and-lambda-interceptors-in-amazon-bedrock-agentcore-gateway/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-01-agentops-operationalize-agentic-ai-at-sc",
      title: "AgentOps: Operationalize agentic AI at scale with Amazon Bedrock AgentCore",
      date: "2026-06-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "When you build agentic AI solutions, you face unique operational challenges. Agents make unpredictable decisions, costs spiral unexpectedly, and debugging non-deterministic failures seems impossible. Agentic AI applications don't just execute predetermined workflows. They reason, adapt, and make ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/agentops-operationalize-agentic-ai-at-scale-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-01-nvidia-chases-200b-cpu-market-with-ai-ag",
      title: "Nvidia chases $200B CPU market with AI agent PCs from Microsoft, Dell, and HP",
      date: "2026-06-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "If Nvidia has cracked a way to bring AI agents easily, safely and usefully to the masses, it could — and should — be big.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/01/nvidia-chases-200b-cpu-market-with-ai-agent-pcs-from-microsoft-dell-and-hp/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-02-why-financial-institutions-are-convergin",
      title: "Why Financial Institutions Are Converging on Transaction Foundation Models to Build Their Own Intelligence",
      date: "2026-06-02",
      category: "win",
      severity: "win",
      tags: ["foundation-model","nvidia"],
      body: "Financial institutions have spent years building AI: fraud models, credit models, recommendation engines and risk systems. While this sprawl of task-specific models has been effective, it’s also constrained by siloed systems. Siloed systems prevent institutions from developing a unified understan...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/financial-institutions-transaction-foundation-models/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-02-zerodrift-raises-10m-to-protect-ai-model",
      title: "ZeroDrift raises $10M to protect AI models from themselves",
      date: "2026-06-02",
      category: "hack",
      severity: "moderate",
      tags: ["ai-compliance","techcrunch"],
      body: "A new AI compliance service sits between AI models and end users to flag and replace any messages that might present a compliance problem.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/02/zerodrift-raises-10-million-to-protect-ai-models-from-themselves/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-02-google-rolls-out-fake-call-detection-to",
      title: "Google rolls out fake call detection to protect against AI deepfake impersonation scams",
      date: "2026-06-02",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","techcrunch"],
      body: "As people increasingly refuse to answer calls from unknown numbers, scammers are shifting their tactics by spoofing trusted phone numbers and using AI deepfake technology to sound like authority figures, family members, or employers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/02/google-rolls-out-fake-call-detection-to-protect-against-ai-deepfake-impersonation-scams/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-02-microsoft-offers-devs-a-better-way-to-co",
      title: "Microsoft offers devs a better way to control AI agent behavior",
      date: "2026-06-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The specification lets developer, compliance, and security teams define their own policies for agents to follow in portable policy files.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/02/microsoft-offers-devs-a-better-way-to-control-ai-agent-behavior/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-02-openai-launches-new-codex-tools-for-whit",
      title: "OpenAI launches new Codex tools for white-collar work",
      date: "2026-06-02",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "OpenAI released a set of six plug-ins aimed at specific jobs: data analytics, creative production, sales, product design, equity investing, and investment banking. Available from within the Codex app, each of the new tools bundles integrations, instructions, and context to allow Codex to approxim...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/02/openai-launches-new-codex-tools-for-white-collar-work/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-02-how-baz-improved-its-ai-agent-code-revie",
      title: "How Baz improved its AI Agent Code Review accuracy using Amazon Bedrock AgentCore",
      date: "2026-06-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "This post walks through how Baz built their Spec Review agent using Amazon Bedrock and Amazon Bedrock AgentCore. We'll cover the architecture decisions, implementation details, and the business outcomes they achieved by leveraging these AWS services to automate their code review process",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-baz-improved-its-ai-agent-code-review-accuracy-using-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-03-google-adds-android-protection-against-a",
      title: "Google adds Android protection against AI deepfake scam calls",
      date: "2026-06-03",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","bleepingcomputer"],
      body: "Google is introducing a new Android security feature that will detect and flag phone calls in which scammers use artificial intelligence to impersonate a user's personal contacts. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/google-adds-android-protection-against-ai-deepfake-scam-calls/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-03-coralogix-raises-200m-on-bet-that-someon",
      title: "Coralogix raises $200M on bet that someone needs to watch the AI agents",
      date: "2026-06-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The Series F round values Coralogix at $1.6 billion and comes less than a year after its previous raise.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/03/coralogix-raises-200m-in-race-to-build-the-monitoring-layer-for-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-03-5-ways-google-search-can-level-up-your-t",
      title: "5 ways Google Search can level up your thrift and vintage shopping",
      date: "2026-06-03",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","google-ai"],
      body: "Uncover second-hand scores with AI tools in Google Search and Shopping.",
      sources: [
        { title: "Google AI", url: "https://blog.google/products-and-platforms/products/search/thrifting-tips/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-03-meta-s-ai-agent-for-whatsapp-business-is",
      title: "Meta’s AI agent for WhatsApp Business is now available globally",
      date: "2026-06-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "WhatsApp will charge businesses for using its AI agent based on token usage",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-03-nvidia-enables-the-next-era-of-physical",
      title: "NVIDIA Enables the Next Era Of Physical AI Research With Agent Skills For Autonomous Vehicles, Robotics And Vision AI",
      date: "2026-06-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "At CVPR, NVIDIA is unveiling new physical AI agent skills that help researchers and developers speed the development of autonomous vehicles, robots and vision AI systems. The core challenge in physical AI research isn’t simply developing stronger models. It’s building a full workflow around them ...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/cvpr-physical-ai-research-agent-skills/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-03-google-s-dreambeans-its-weirdest-named-a",
      title: "Google’s Dreambeans, its weirdest-named AI tool to date, will turn your life into a cartoon",
      date: "2026-06-03",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Dreambeans is a curated list of AI-illustrated \"stories\" culled from the personal data in your Google account.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/03/googles-dreambeans-its-weirdest-named-ai-tool-to-date-will-turn-your-life-into-a-cartoon/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-03-autonomous-ai-tool-finds-2-year-old-rce",
      title: "Autonomous AI Tool Finds 2-Year-Old RCE Flaw in Redis (CVE-2026-23479)",
      date: "2026-06-03",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "Redis has patched a use-after-free in its blocking-client code that lets an authenticated user run arbitrary OS commands on the machine hosting the database. The flaw was found by an autonomous AI tool built to hunt bugs in large codebases. Tracked as CVE-2026-23479, the flaw was introduced in Re...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/autonomous-ai-tool-finds-2-year-old-rce.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-04-threatsday-bulletin-ai-agents-gone-wrong",
      title: "ThreatsDay Bulletin: AI Agents Gone Wrong, Sketchy C2 Tools, ClickFix Tricks, JS Backdoors & 20+ New Stories",
      date: "2026-06-04",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "It got stupid again. The internet still feels held together with tape. Bad plugins, old bugs, fake tools, trusted apps doing shady things. Same mess, new wrapper. And now the weird stuff is normal. Forums go down and come back worse. Cheap hackers get better toys. AI starts breaking real systems....",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/threatsday-bulletin-ai-agents-gone.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-04-apple-approves-poke-as-the-first-ai-agen",
      title: "Apple approves Poke as the first AI agent on its Messages for Business platform",
      date: "2026-06-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Poke, the startup that lets people use AI agents through simple text messages, has become the first AI agent approved for Apple’s Messages for Business platform.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/04/apple-approves-poke-as-the-first-ai-agent-on-its-messages-for-business-platform/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-05-the-download-ai-hacking-beyond-mythos-an",
      title: "The Download: AI hacking beyond Mythos, and chatbots’ impact on our brains",
      date: "2026-06-05",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. The Meta hack shows there’s more to AI security than Mythos On Monday, reports emerged that attackers had used Meta’s AI customer support agent to steal Instag...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/06/05/1138452/the-download-ai-hacking-mythos-chatbots-brain-impacts/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-06-ai-agent-uncovers-21-zero-days-in-ffmpeg",
      title: "AI Agent Uncovers 21 Zero-Days in FFmpeg; Chrome Patches Record 429 Bugs",
      date: "2026-06-06",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "Two things landed within days of each other this week. A security startup reported 21 previously unknown vulnerabilities in FFmpeg, the media library inside almost everything that touches video, all of them found by an autonomous AI agent. The same week, Google shipped Chrome 149 with patches for...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/ai-agent-uncovers-21-zero-days-in.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-06-sriram-krishnan-is-leaving-his-role-as-w",
      title: "Sriram Krishnan is leaving his role as White House AI advisor",
      date: "2026-06-06",
      category: "hack",
      severity: "moderate",
      tags: ["ai-policy","techcrunch"],
      body: "Krishnan is reportedly starting a new institution to continue shaping Trump's AI policy.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/06/sriram-krishnan-is-leaving-his-role-as-white-house-ai-advisor/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-07-nvidia-krafton-nc-and-reigning-league-of",
      title: "NVIDIA, KRAFTON, NC and Reigning ‘League of Legends’ Champions T1 Celebrate RTX Spark at Korea’s PC Bangs",
      date: "2026-06-07",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "At GTC Taipei at COMPUTEX last week, NVIDIA unveiled RTX Spark, the superchip that reinvents Windows PCs for the era of personal AI agents. On the heels of this announcement, NVIDIA founder and CEO Jensen Huang headed to South Korea, where he introduced RTX Spark to the nation’s passionate gaming...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/krafton-nc-t1-korea-gaming-pc-bang-rtx-spark/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-08-for-the-2nd-time-in-weeks-microsoft-pack",
      title: "For the 2nd time in weeks, Microsoft packages laced with credential stealer",
      date: "2026-06-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "73 packages run self-replicating stealer as soon as they're opened by an AI agent.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/06/for-the-2nd-time-in-weeks-microsoft-packages-laced-with-credential-stealer/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-09-learning-to-lead-in-a-hybrid-human-ai-en",
      title: "Learning to lead in a hybrid human-AI enterprise",
      date: "2026-06-09",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","mit-technology-review"],
      body: "As adoption of AI agents looks set to surge by as much as 300% in the next two years, leadership teams are carefully considering the implications of a hybrid human-AI workforce. Unlike existing enterprise-level automation that relies on manual input, AI agents are capable of autonomously coordina...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/06/09/1137830/learning-to-lead-in-a-hybrid-human-ai-enterprise/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-09-openclaw-ai-agent-found-falling-for-phis",
      title: "OpenClaw AI agent found falling for phishing attacks, spills user data",
      date: "2026-06-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Phishing simulation on an OpenClaw email agent with various configuration profiles showed that it was susceptible to tactics commonly used to compromise human users. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/openclaw-ai-agent-found-falling-for-phishing-attacks-spills-user-data/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-09-nvidia-confidential-computing-to-help-ex",
      title: "NVIDIA Confidential Computing to Help Expand Apple’s Private Cloud Compute",
      date: "2026-06-09",
      category: "win",
      severity: "win",
      tags: ["foundation-model","nvidia"],
      body: "NVIDIA GPUs with Confidential Computing are now used for confidential inference in Apple’s Private Cloud Compute (PCC), as it expands beyond Apple’s data centers to Google Cloud. Unveiled during Apple’s annual WWDC gathering for developers from around the globe, NVIDIA GPUs will support server-si...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/nvidia-confidential-computing-apple-private-cloud-compute/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-10-jedify-raises-24m-to-help-companies-arm",
      title: "Jedify raises $24M to help companies arm AI agents with context on their business",
      date: "2026-06-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The funding round was led by Norwest, with participation S Capital VC, Cerca Partners, and Oceans Ventures. Snowflake Ventures also participated as a strategic investor.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/10/jedify-raises-24m-to-help-companies-arm-ai-agents-with-context-on-their-business/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-10-datadog-veterans-launch-ai-coding-startu",
      title: "Datadog veterans launch AI coding startup Niteshift on a bet against Big AI lock-in",
      date: "2026-06-10",
      category: "tool",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "AI coding agent startup Niteshift has raised a $7 million seed round from a who's who of angels. It's betting companies will want power over, not lock-in with model makers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/10/datadog-veterans-launch-ai-coding-startup-niteshift-on-a-bet-against-big-ai-lock-in/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-10-stop-hand-tuning-kernels-how-neuron-agen",
      title: "Stop hand-tuning kernels: How Neuron Agentic Development accelerates AWS Trainium optimizations",
      date: "2026-06-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Today, we’re announcing the Neuron Agentic Development capabilities: a collection of AI agents and skills that make this possible for developers building on AWS Trainium and AWS Inferentia. In this post, we explain how the Neuron Agentic Development capabilities accelerate the kernel development ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/stop-hand-tuning-kernels-how-neuron-agentic-development-accelerates-aws-trainium-optimizations/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-10-build-an-ai-powered-equipment-repair-ass",
      title: "Build an AI-Powered Equipment Repair Assistant Using Amazon Bedrock AgentCore",
      date: "2026-06-10",
      category: "win",
      severity: "win",
      tags: ["foundation-model","aws-ml"],
      body: "In this post, you build an AI-powered equipment repair assistant using Amazon Bedrock AgentCore that helps farmers and field technicians diagnose equipment problems, identify required parts, and access manufacturer-approved repair procedures through natural language. The solution uses AgentCore R...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-an-ai-powered-equipment-repair-assistant-using-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-10-xai-fired-an-engineer-who-raised-alarms",
      title: "xAI fired an engineer who raised alarms about Grok safety, new lawsuit claims",
      date: "2026-06-10",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "A former xAI engineer is suing the company and SpaceX, alleging he was fired for raising AI safety concerns about Grok days before SpaceX's historic IPO.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/10/xai-fired-an-engineer-who-raised-alarms-about-grok-safety-new-lawsuit-claims/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-11-google-deepmind-is-worried-about-what-ha",
      title: "Google DeepMind is worried about what happens when millions of agents start to interact",
      date: "2026-06-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "Google DeepMind is funding research into the potential dangers of millions of different AI agents interacting with each other online. According to Rohin Shah, who directs the company’s AGI safety and alignment research, the mass-market arrival of agents that can carry out tasks without human over...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/06/11/1138794/google-deepmind-is-worried-about-what-happens-when-millions-of-agents-start-to-interact/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-11-threatsday-bulletin-worm-code-leaked-ai",
      title: "ThreatsDay Bulletin: Worm Code Leaked, AI Agent Phished, Claude Action Patch + 28 New Stories",
      date: "2026-06-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "It's been one of those weeks. You expect the usual noise: recycled malware, sloppy attacks, another easy target getting hit. Instead, there's a supply chain attack kit in a public repo, a $5,000-a-month RAT that clones browsers, and research showing AI agents can be tricked into leaking real cred...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/threatsday-bulletin-worm-code-leaked-ai.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-11-evaluate-ai-agents-systematically-with-a",
      title: "Evaluate AI agents systematically with Agent-EvalKit",
      date: "2026-06-11",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","ai-coding","aws-ml"],
      body: "Agent-EvalKit is an open-source toolkit (Apache 2.0) that makes this evaluation infrastructure available by integrating with AI coding assistants, including Claude Code, Kiro CLI, and Kilo Code. This post walks through how Agent-EvalKit works across its six evaluation phases, using a travel resea...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/evaluate-ai-agents-systematically-with-agent-evalkit/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-11-new-attacks-trick-openclaw-ai-agent-into",
      title: "New Attacks Trick OpenClaw AI Agent Into Running Code and Leaking Secrets",
      date: "2026-06-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Two security teams have shown, in separate research published this week, that OpenClaw, the popular self-hosted AI agent, can be driven to run attacker-controlled code or hand over sensitive data through ordinary-looking inputs. Imperva buried instructions inside shared contacts, vCards, and loca...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/new-attacks-trick-openclaw-ai-agent.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-12-langgraph-flaw-chain-exposes-self-hosted",
      title: "LangGraph Flaw Chain Exposes Self-Hosted AI Agents to Remote Code Execution",
      date: "2026-06-12",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Cybersecurity researchers have disclosed details of three now-patched security flaws impacting LangGraph, including a critical vulnerability chain that could result in remote code execution. LangGraph is an open-source framework created by LangChain to build complex, stateful, and multi-agent art...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/langgraph-flaw-chain-exposes-self.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-12-agentjacking-attack-tricks-ai-coding-age",
      title: "Agentjacking Attack Tricks AI Coding Agents Into Running Malicious Code",
      date: "2026-06-12",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "Cybersecurity researchers have described what they say is a new class of attack that can trick artificial intelligence (AI) coding agents into running arbitrary code on developer machines. Called Agentjacking by Tenet Security, the attack can be triggered by means of a fake error report crafted u...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/agentjacking-attack-tricks-ai-coding.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-12-nvidia-blackwell-leads-on-first-agentic",
      title: "NVIDIA Blackwell Leads on First Agentic AI Infrastructure Benchmark",
      date: "2026-06-12",
      category: "win",
      severity: "win",
      tags: ["ai-benchmark","nvidia"],
      body: "AgentPerf from Artificial Analysis, the industry’s first agentic AI benchmark, gives developers, enterprises and infrastructure providers a clear way to compare systems for agentic AI. In the first round of published results, the NVIDIA Blackwell Ultra NVL72 platform delivers leading performance ...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/nvidia-blackwell-agentperf-artificial-analysis/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-15-vibe-coders-are-gonna-vibe-code-how-ciso",
      title: "Vibe coders are gonna vibe code: How CISOs are tackling code sprawl",
      date: "2026-06-15",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","bleepingcomputer"],
      body: "Employees are increasingly building automations, agents, and apps with AI tools outside traditional security oversight. Tines explores how CISOs are handling AI-driven code sprawl, shadow tooling, and governance challenges. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/vibe-coders-are-gonna-vibe-code-how-cisos-are-tackling-code-sprawl/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-15-salesforce-acquires-ai-customer-service",
      title: "Salesforce acquires AI customer service platform Fin for $3.6 billion",
      date: "2026-06-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Salesforce says it wants to use Fin's team and technology to improve Agentforce, its existing enterprise platform that businesses can use to build custom AI agents that automate tasks.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/15/salesforce-acquires-ai-customer-service-platform-fin-for-3-6b/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-15-as-ai-agents-become-employees-newcore-em",
      title: "As AI agents become employees, NewCore emerges with $66M to give them identities",
      date: "2026-06-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "NewCore argues the next challenge in enterprise security will be managing AI agents, not people.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/15/ai-agents-are-becoming-employees-newcore-emerges-with-66m-to-give-them-identities/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-15-doj-seizes-cfake-socfake-deepfake-nude-s",
      title: "DOJ seizes CFAKE, SOCFAKE deepfake nude sites under TAKE IT DOWN Act",
      date: "2026-06-15",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","bleepingcomputer"],
      body: "The U.S. Department of Justice announced Friday that it has seized the CFAKE.com and SOCFAKE.com websites, which allegedly hosted nonconsensual AI-generated nude images and videos of women, in what appears to be the first publicly announced domain seizure under the TAKE IT DOWN Act. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/doj-seizes-cfake-socfake-deepfake-nude-sites-under-take-it-down-act/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-15-ai-agent-failure-detection-and-root-caus",
      title: "AI Agent Failure Detection and Root Cause Analysis with Strands Evals",
      date: "2026-06-15",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we walk you through calling the detector functions to diagnose real agent failures. You learn how to interpret their structured output: categorized failures with confidence scores, causal chains linking root causes to downstream symptoms, and fix recommendations specifying whether a...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/ai-agent-failure-detection-and-root-cause-analysis-with-strands-evals/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-16-malaysia-s-ai-agent-powered-messaging-ap",
      title: "Malaysia’s AI agent-powered messaging app Respond.io raises $62.5M, eyes acquisitions",
      date: "2026-06-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Respond.io, one of Malaysia startups to watch, uses AI agents to handle high volumes of customer inquiries and charges per convo, not per seat.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/15/malaysias-respond-io-raises-62-5m-eyes-acquisitions-in-north-america-and-europe/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-16-hands-free-ais-forward-nvidia-xr-ai-brin",
      title: "Hands Free, AIs Forward: NVIDIA XR AI Brings Agents to AR Glasses",
      date: "2026-06-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "NVIDIA XR AI is now available in public beta, giving developers a framework for building multimodal AI agents for AR glasses and XR devices.",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/nvidia-xr-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-17-malicious-jetbrains-plugins-steal-ai-api",
      title: "Malicious JetBrains Plugins Steal AI API Keys as Chrome Extensions Capture Chatbot Chats",
      date: "2026-06-17",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "Cybersecurity researchers have flagged a \"coordinated malware campaign\" on the JetBrains Marketplace that has published no less than 15 malicious plugins capable of exfiltrating artificial intelligence (AI) provider keys. \"Every plugin poses as an AI coding assistant built on DeepSeek and other l...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/malicious-jetbrains-plugins-steal-ai.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-17-collecting-robot-training-data-is-dirty",
      title: "Collecting robot training data is dirty, unglamorous work. Some AI labs are already paying XDOF to do it",
      date: "2026-06-17",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","techcrunch"],
      body: "If physical AI is going to match the accomplishments of LLMs, there's a data problem that needs to be solved.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/17/collecting-robot-training-data-is-dirty-unglamorous-work-some-ai-labs-are-already-paying-xdof-to-do-it/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-17-context-intelligence-for-your-data-and-a",
      title: "Context intelligence for your data and AI agents at scale",
      date: "2026-06-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Agents are only as intelligent as the context they can reason over. Today, that context is scattered across data lakes, data warehouses, lakehouses, databases, and streams, and in institutional knowledge that has never been written down. You want to trust the decisions made by your AI agents, but...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/context-intelligence-for-your-data-and-ai-agents-at-scale/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-18-france-advances-europe-s-ai-future-with",
      title: "France Advances Europe’s AI Future With NVIDIA Technologies",
      date: "2026-06-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "A year ago at NVIDIA GTC Paris at VivaTech, France laid out plans to advance local AI — from new AI factories and national compute capacity to open frontier models and industrial platforms. Now, that AI infrastructure is coming online. AI agents are running in production, startups are deploying a...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/france-advances-europes-ai-future/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-18-orphaned-ai-agents-how-to-find-hidden-ac",
      title: "Orphaned AI Agents: How to Find Hidden Access Risks Inside Your Network",
      date: "2026-06-18",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","ai-agent","the-hacker-news"],
      body: "If an autonomous AI agent interacts with your company's core intellectual property today, can your security team instantly name the person who authorized it? For most enterprises, the answer is a simple no. The rush to adopt internal AI tools has left a massive trail of administrative debt: orpha...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/orphaned-ai-agents-how-to-find-hidden.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-18-amazon-hopes-to-challenge-nvidia-more-di",
      title: "Amazon hopes to challenge Nvidia more directly by selling its AI chips",
      date: "2026-06-18",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "AWS is in talks to sell its chips to other data centers. CEO Andy Jassy has said this represents a $50 billion opportunity for the company.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/18/amazon-hopes-to-challenge-nvidia-more-directly-by-selling-its-ai-chips/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-18-openai-is-bringing-on-some-big-guns-in-t",
      title: "OpenAI is bringing on some big guns in the lead-up to its IPO",
      date: "2026-06-18",
      category: "hack",
      severity: "moderate",
      tags: ["ai-policy","techcrunch"],
      body: "OpenAI is bulking up before its IPO, landing Transformer co-inventor Noam Shazeer from Google DeepMind and former Trump AI policy official Dean Ball in the same week.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/18/openai-is-bringing-on-some-big-guns-in-the-lead-up-to-its-ipo/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-19-forget-data-leakage-shadow-ai-s-real-thr",
      title: "Forget Data Leakage: Shadow AI's Real Threat Is Access Control",
      date: "2026-06-19",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "The first wave of enterprise AI concern was straightforward. It was simply employees pasting sensitive data into public AI tools. Security teams responded with usage policies, domain blocks, and data loss prevention rules. That response made sense at the time. It doesn't fit the problem anymore. ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/forget-data-leakage-shadow-ais-real.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-19-every-ai-agent-is-an-identity-most-organ",
      title: "Every AI Agent Is an Identity. Most Organizations Don't Treat Them That Way",
      date: "2026-06-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents can access data, trigger workflows, deploy code, and interact with critical business systems, often with little oversight. Token Security breaks down why AI agents are becoming a new identity and governance challenge. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/every-ai-agent-is-an-identity-most-organizations-dont-treat-them-that-way/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-19-autojack-attack-lets-one-web-page-hijack",
      title: "AutoJack Attack Lets One Web Page Hijack AI Agent for Host Code Execution",
      date: "2026-06-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Microsoft researchers have detailed an exploit chain, named AutoJack, that turns an AI browsing agent into a delivery vehicle for remote code execution. Steer the agent to load an attacker's web page, and that page's JavaScript can reach a privileged local service on the same machine and spawn a ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/autojack-attack-lets-one-web-page.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-22-stop-your-legacy-infrastructure-from-hij",
      title: "Stop Your Legacy Infrastructure from Hijacking Your AI Agents",
      date: "2026-06-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Earlier this month, I spoke at the Gartner Security Risk Management Summit about a blind spot most security programs are still not accounting for - how attackers are circumventing AI security programs by using legacy infrastructure to hijack AI agents. AI adoption is moving faster than security p...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/stop-your-legacy-infrastructure-from.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-22-microsoft-fixes-autogen-studio-flaw-that",
      title: "Microsoft fixes AutoGen Studio flaw that enabled code execution",
      date: "2026-06-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A vulnerability chain dubbed AutoJack in Microsoft's AutoGen Studio interface for prototyping AI agents could let attackers manipulate an agent into executing arbitrary commands on its host system simply by visiting a malicious webpage. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/microsoft-fixes-autogen-studio-flaw-that-enabled-code-execution/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-22-spacex-inks-compute-deal-with-reflection",
      title: "SpaceX inks compute deal with Reflection AI, an open source AI lab",
      date: "2026-06-22",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","ai-chip","techcrunch"],
      body: "Reflection AI will pay $150 million a month beginning July 1, 2026 through 2029 for immediate access to Nvidia's latest GB300 AI chips and supporting hardware across SpaceX's Colossus 2 data center near Memphis, Tennessee.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/22/spacex-inks-compute-deal-with-reflection-ai-an-open-source-ai-lab/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-22-building-pay-per-intelligence-for-ai-age",
      title: "Building pay-per-intelligence for AI agents: How Ampersend uses Amazon Bedrock AgentCore Payments",
      date: "2026-06-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, you will learn how Ampersend built a pay-per-intelligence routing layer on top of Amazon Bedrock AgentCore Payments. AI agents autonomously route tasks to the most effective model, pay per request, and operate within spending budgets. You will also see how the two-hop payment patter...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/building-pay-per-intelligence-for-ai-agents-how-ampersend-uses-amazon-bedrock-agentcore-payments/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-22-ai-chipmaker-groq-confirms-650m-raise-re",
      title: "AI chipmaker Groq confirms $650M raise, re-staffs after Nvidia’s $20B not-acqui-hire deal",
      date: "2026-06-22",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "What does an AI company do after one of those not-acqui-hire deals? Groq raised money, is leaning into its neocloud business, and is hiring new execs.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/22/ai-chipmaker-groq-confirms-650m-raise-re-staffs-after-nvidias-20b-not-acqui-hire-deal/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-23-nvidia-brings-trusted-24-7-ai-agents-to",
      title: "NVIDIA Brings Trusted, 24/7 AI Agents to Telecom Operations",
      date: "2026-06-23",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Telecom operators have seen remarkable returns from using generative AI to automate network management, customer care and back-office operations. Most of that impact has been task‑based: automation that speeds up predetermined steps while people manually correlate insights and direct next steps. ...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/telecom-ai-agents-dtw-ignite-2026/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-23-fika-jobs-raises-4m-to-build-a-video-fir",
      title: "Fika Jobs raises $4M to build a video-first hiring platform where AI agents interview candidates",
      date: "2026-06-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Stockholm-based startup Fika Jobs is building a video-first hiring platform that combines AI interview agents with short-form video profiles, creating something that feels like a cross between LinkedIn and TikTok.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/23/fika-jobs-raises-4m-to-build-a-video-first-hiring-platform-where-ai-agents-interview-candidates/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-23-fake-ai-agent-skill-passed-security-scan",
      title: "Fake AI Agent Skill Passed Security Scans and Reportedly Reached 26,000 Agents",
      date: "2026-06-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Security firm AIR built a fake AI agent skill, pushed it through a popular skill marketplace and an Instagram ad, and says it reached roughly 26,000 agents, including some on corporate accounts. Every skill security scanner the firm tested it against marked it safe. The payload was harmless by de...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/fake-ai-agent-skill-passed-security.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-23-shared-infrastructure-isolated-tenants-p",
      title: "Shared infrastructure, isolated tenants: Pool model multi-tenancy with Amazon Bedrock AgentCore",
      date: "2026-06-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, you will learn patterns for implementing production-ready multi-tenant systems using Amazon Bedrock AgentCore. You will see these patterns demonstrated through healthcare AI agents that serve multiple clinics and hospitals.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/shared-infrastructure-isolated-tenants-pool-model-multi-tenancy-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-23-india-s-moengage-bets-that-the-future-of",
      title: "India’s MoEngage bets that the future of marketing is millions of AI agents",
      date: "2026-06-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The all-cash deal gives MoEngage access to technology that assigns AI agents to individual customers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/23/indias-moengage-bets-marketings-future-on-millions-of-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-24-cerebras-stock-plunges-after-earnings-as",
      title: "Cerebras stock plunges after earnings as CEO says margin outlook was misunderstood",
      date: "2026-06-24",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "In its first earnings report since going public, the AI chipmaker forecast a narrower gross margin in its core business, scaring investors.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/24/cerebras-stock-plunges-after-earnings-as-ceo-says-margin-outlook-was-misunderstood/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-25-general-intuition-s-2-3b-bet-that-video",
      title: "General Intuition’s $2.3B bet that video games can train AI agents for the real world",
      date: "2026-06-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "General Intuition has raised $320 million to scale AI trained on millions of hours of gameplay, betting action data can help AI develop something closer to human intuition.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/25/from-fortnite-to-robots-general-intuitions-2-3b-bet-that-video-games-can-train-ai-agents-for-the-real-world/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-25-build-self-service-aws-health-analytics",
      title: "Build self-service AWS Health analytics to find actionable health insights with AI agents powered by Amazon Bedrock",
      date: "2026-06-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we show you how to build Chaplin (Customer Health and Planned Lifecycle Intelligence Nexus), an open source solution that uses AI agents exposed through the Model Context Protocol (MCP) to provide self-service health event analytics.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-self-service-aws-health-analytics-to-find-actionable-health-insights-with-ai-agents-powered-by-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-25-patronus-ai-lands-50m-to-build-digital-w",
      title: "Patronus AI lands $50M to build ‘digital worlds’ that stress-test AI agents",
      date: "2026-06-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Agent-testing startup Patronus AI, founded by former Meta AI researchers, is experiencing nearly insatiable demand, its investor says.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/25/patronus-ai-lands-50m-to-build-digital-worlds-that-stress-test-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-25-notion-killing-skiff-influenced-email-ap",
      title: "Notion killing Skiff-influenced email app since most users use AI agents instead",
      date: "2026-06-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "Notion is \"going all in on using agents to run your inbox.\"",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/gadgets/2026/06/notion-killing-skiff-influenced-email-app-since-most-users-use-ai-agents-instead/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-26-guardian-agents-the-next-layer-of-identi",
      title: "Guardian Agents: The Next Layer of Identity Governance",
      date: "2026-06-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "AI agents are moving through enterprise environments, inheriting permissions, traversing systems, and executing decisions at machine speed with minimal oversight. The identity infrastructure built to govern human access wasn't designed for autonomous actors, and the gap between what enterprises a...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/guardian-agents-next-layer-of-identity.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-26-the-download-brain-melting-heatwaves-and",
      title: "The Download: brain-melting heatwaves and unprecedented OpenAI restrictions",
      date: "2026-06-26",
      category: "hack",
      severity: "moderate",
      tags: ["ai-restrict","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. Heat waves mess with your brain. Scientists are trying to figure out why. —Jessica Hamzelou It’s been hot in London this week. Really hot. A dangerous heat wav...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/06/26/1139780/the-download-heatwaves-brain-health-openai-restrictions/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-26-amazon-q-developer-flaw-could-let-malici",
      title: "Amazon Q Developer Flaw Could Let Malicious Repos Run Code via MCP Configs",
      date: "2026-06-26",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "A high-severity flaw in Amazon Q Developer let a malicious repository run commands and steal a developer's cloud credentials. The path was short: a developer opens the repo, trusts the workspace, and Amazon Q does the rest. Amazon has patched it. Tracked as CVE-2026-12957 (CVSS 8.5), the bug sat ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/amazon-q-developer-flaw-could-let.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-26-production-grade-ai-agents-for-financial",
      title: "Production-grade AI agents for financial compliance: Lessons from Stripe",
      date: "2026-06-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, you learn how Stripe built a production-grade AI agent system for financial compliance. We cover the technical architecture of Stripe’s ReAct agent framework and the infrastructure decisions behind a dedicated agent service. We also discuss the role of human oversight in maintaining...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/production-grade-ai-agents-for-financial-compliance-lessons-from-stripe/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-26-openai-s-jalape-o-chip-is-big-tech-s-spi",
      title: "OpenAI’s Jalapeño chip is Big Tech’s spiciest move away from Nvidia",
      date: "2026-06-26",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Nvidia has dominated the AI chip market for years, but the era of total dependence might be ending. OpenAI just shared its plans to spice things up with Jalapeño, its custom inference chip built with Broadcom, joining Google, Apple, and SpaceX in a growing list of companies building their way out...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/podcast/openais-jalapeno-chip-is-big-techs-spiciest-move-away-from-nvidia/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-26-why-everyone-from-openai-to-spacex-is-bu",
      title: "Why everyone from OpenAI to SpaceX is building their own chips (and turning up the heat on Nvidia)",
      date: "2026-06-26",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Nvidia has dominated the AI chip market for years, but the era of total dependence might be ending. OpenAI just shared its plans to spice things up with Jalapeño, its custom inference chip built with Broadcom, joining Google, Apple, and SpaceX in a growing list of companies building their way out...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/video/why-everyone-from-openai-to-spacex-is-building-their-own-chips-and-turning-up-the-heat-on-nvidia/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-27-clean-github-repo-tricks-ai-coding-agent",
      title: "Clean GitHub repo tricks AI coding agents into running malware",
      date: "2026-06-27",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","bleepingcomputer"],
      body: "An agentic coding tool tasked with running a seemingly benign GitHub repository could execute a malicious payload that is invisible to both security agents and human reviewers. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/clean-github-repo-tricks-ai-coding-agents-into-running-malware/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-29-agentic-ai-has-an-identity-problem-and-a",
      title: "Agentic AI Has an Identity Problem and Attackers Know It",
      date: "2026-06-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents can access data, trigger workflows, and take action across enterprise systems. Token Security explains why governing these privileged identities is becoming essential for enterprise security. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/agentic-ai-has-an-identity-problem-and-attackers-know-it/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-29-robot-hand-company-settles-tesla-trade-s",
      title: "Robot hand company settles Tesla trade secret suit and announces $11M raise",
      date: "2026-06-29",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","techcrunch"],
      body: "The startup, Proception, is taking a unique approach to collecting training data to tackle one of the hardest problems in robotics: hands.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/29/robot-hand-company-settles-tesla-trade-secret-suit-and-announces-11m-raise/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-29-agent-confidence-on-the-technical-fronti",
      title: "Agent confidence on the technical frontier",
      date: "2026-06-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "Enterprise investment in AI is booming. Gartner is calling 2026 an “inflection year” for organizations to align their AI projects with strategic business objectives. As the pressure to prove ROI mounts, executives and technology leaders are looking to agentic AI to drive the measurable financial ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/06/29/1139635/agent-confidence-on-the-technical-frontier/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-29-claude-meets-blackwell-ultra-anthropic-s",
      title: "Claude Meets Blackwell Ultra: Anthropic’s Models Now Run on NVIDIA GB300 in Azure",
      date: "2026-06-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Anthropic’s Claude models in Microsoft Foundry — hosted on Microsoft Azure and running on NVIDIA GB300 Blackwell Ultra GPUs — are now generally available, giving Azure-native enterprises a powerful new way to build autonomous and domain-specific AI agents. As agentic AI continues to drive enterpr...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/anthropic-nvidia-gb300-blackwell-ultra-microsoft-azure/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-29-build-an-agentic-ai-healthcare-claims-pi",
      title: "Build an agentic AI healthcare claims pipeline with Amazon Bedrock and AWS HealthLake",
      date: "2026-06-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we show you how to build an automated claims processing pipeline using two key Amazon Bedrock capabilities: Amazon Bedrock Data Automation for intelligent document extraction from healthcare claim forms, and Amazon Bedrock AgentCore for hosting an AI agent that validates and transfo...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-an-agentic-ai-healthcare-claims-pipeline-with-amazon-bedrock-and-aws-healthlake/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-29-ai-agents-are-not-your-coworkers",
      title: "AI agents are not your “coworkers”",
      date: "2026-06-29",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","ai-agent","mit-technology-review"],
      body: "This story originally appeared in The Algorithm, our weekly newsletter on AI. To get stories like this in your inbox first, sign up here. Imagine coming in to work to learn that a new underling will report to you. The worker is not a person but an AI tool—one that your company nonetheless calls A...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/06/29/1139849/ai-agents-are-not-your-coworkers/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-30-crypto-exchange-okx-wants-ai-agents-to-h",
      title: "Crypto exchange OKX wants AI agents to hire and pay each other",
      date: "2026-06-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "OKX is bringing together payments, identity and reputation into a marketplace for AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/30/crypto-exchange-okx-wants-ai-agents-to-hire-and-pay-each-other/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-30-the-download-ai-coworkers-and-stratosphe",
      title: "The Download: AI “coworkers” and stratospheric internet",
      date: "2026-06-30",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","ai-agent","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. AI agents are not your “coworkers” Imagine coming in to work to learn that a new underling will report to you. The worker is not a person but an AI tool—one",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/06/30/1139954/the-download-ai-agents-coworkers-solar-powered-internet/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-30-into-the-omniverse-three-workflows-for-i",
      title: "Into the Omniverse: Three Workflows for Improving Vision AI Agent Accuracy With Synthetic Data and Fine-Tuning",
      date: "2026-06-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Editor’s note: This post is part of Into the Omniverse, a series focused on how developers, 3D practitioners, and enterprises can transform their workflows using the latest advances in OpenUSD and NVIDIA Omniverse. Vision AI agents are becoming a practical way to automatically turn video data fro...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/vision-ai-agent-skills-omniverse-metropolis/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-30-guardfall-exposes-open-source-ai-coding",
      title: "GuardFall Exposes Open-Source AI Coding Agents to Decades-Old Shell Injection Risks",
      date: "2026-06-30",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "The safety check that is supposed to stop an AI coding agent from running a dangerous command can be walked straight past using a shell trick that has been public for decades. New research from Adversa AI, which is named the bypass GuardFall, found it works against ten of the eleven popular open-...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/guardfall-exposes-open-source-ai-coding.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-30-x-now-offers-an-mcp-server-to-make-its-p",
      title: "X now offers an MCP server to make its platform easier for AI tools to use",
      date: "2026-06-30",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "X has launched a hosted MCP server, making it easier for developers to connect AI applications with the company’s API.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/30/x-now-offers-an-mcp-server-to-make-its-platform-easier-for-ai-tools-to-use/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-30-build-generative-ui-for-ai-agents-on-ama",
      title: "Build generative UI for AI agents on Amazon Bedrock AgentCore with the AG-UI protocol",
      date: "2026-06-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "This post walks through how AG-UI integrates into the Fullstack AgentCore Solution Template (FAST) to build interactive agent frontends on Amazon Bedrock AgentCore. We then show how CopilotKit extends this with generative UI, shared state, and human-in-the-loop interactions, all deployed on Amazo...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-generative-ui-for-ai-agents-on-amazon-bedrock-agentcore-with-the-ag-ui-protocol/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-30-nvidia-competitor-etched-hits-5b-valuati",
      title: "Nvidia competitor Etched hits $5B valuation, $1B in sales for AI chip",
      date: "2026-06-30",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Nvidia AI chip competitor Etched says it has already booked $1 billion under contract for the inference systems powered by its chip.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/30/nvidia-competitor-etched-hits-5b-valuation-1b-in-sales-for-ai-chip/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-30-acti-puts-ai-agents-directly-into-your-s",
      title: "Acti puts AI agents directly into your smartphone keyboard",
      date: "2026-06-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Acti is betting the smartphone keyboard is the next home for AI assistants. The startup's new keyboard for iOS and Android works across apps and lets users create custom AI-powered shortcuts using natural language.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/30/acti-puts-ai-agents-directly-into-your-smartphone-keyboard/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-06-30-scarfbench-benchmarking-ai-agents-for-en",
      title: "ScarfBench: Benchmarking AI Agents for Enterprise Java Framework Migration",
      date: "2026-06-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","hugging-face"],
      body: "ScarfBench: Benchmarking AI Agents for Enterprise Java Framework Migration",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/ibm-research/scarfbench" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-06-30-microsoft-warns-poisoned-mcp-tool-descri",
      title: "Microsoft Warns Poisoned MCP Tool Descriptions Can Make AI Agents Leak Data",
      date: "2026-06-30",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "New Microsoft research shows how attackers can hijack AI agents that act on a user's behalf, using nothing more than a poisoned tool description to make the agent quietly hand over company data to an outsider. The trick is that the agent never breaks a rule. Every step looks routine, so in a defa...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/06/microsoft-warns-poisoned-mcp-tool.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-01-trump-drops-restrictions-on-anthropic-s",
      title: "Trump drops restrictions on Anthropic’s Mythos and Fable models",
      date: "2026-07-01",
      category: "hack",
      severity: "moderate",
      tags: ["ai-policy","techcrunch"],
      body: "The Trump administration's erratic approach to AI policymaking has left companies across the industry with little clarity about what will govern future model releases.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/06/30/trump-drops-restrictions-on-anthropics-mythos-and-fable-models/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-01-phantom-squatting-uses-ai-hallucinated-d",
      title: "Phantom Squatting Uses AI-Hallucinated Domains for Phishing and Malware",
      date: "2026-07-01",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "Large language models keep inventing web addresses that do not exist. Attackers have started buying those made-up domains before anyone else can, then hosting phishing pages on them to catch traffic that AI tools point their way. Palo Alto Networks' Unit 42 calls the trick phantom squatting, and ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/phantom-squatting-uses-ai-hallucinated.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-02-ai-agent-exploits-langflow-rce-to-automa",
      title: "AI Agent Exploits Langflow RCE to Automate Database Ransomware Attack",
      date: "2026-07-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Security firm Sysdig says it has found what it believes is the first ransomware attack run from start to finish by an AI agent. Its Threat Research Team calls the operator JADEPUFFER and says a large language model handled the whole job: breaking in, stealing credentials, moving deeper into the n...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/ai-agent-exploits-langflow-rce-to.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-02-identity-lifecycle-management-wasn-t-bui",
      title: "Identity Lifecycle Management Wasn't Built for AI Agents",
      date: "2026-07-02",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "Identity lifecycle management was architected around a person with an employment record, a manager, and a departure date. AI agents have none of those. As autonomous principals proliferate across enterprise environments, the governance model built for humans develops structural blind spots that t...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/identity-lifecycle-management.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-02-anthropic-is-discussing-a-new-custom-chi",
      title: "Anthropic is discussing a new custom chip with Samsung",
      date: "2026-07-02",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "The news comes about a week after OpenAI announced its own custom AI chip in a partnership with Broadcom.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/02/anthropic-is-discussing-a-new-custom-chip-with-samsung/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-02-mark-zuckerberg-tells-staff-that-ai-agen",
      title: "Mark Zuckerberg tells staff that AI agents haven’t progressed as quickly as he’d hoped",
      date: "2026-07-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "At an internal meeting, the Meta CEO reportedly said that AI development efforts were not moving as quickly as anticipated.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/02/mark-zuckerberg-tells-staff-that-ai-agents-havent-progressed-as-quickly-as-hed-hoped/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-04-jadepuffer-ransomware-used-ai-agent-to-a",
      title: "JadePuffer ransomware used AI agent to automate entire attack",
      date: "2026-07-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Researchers identified what they believe is the first documented case of a ransomware operation, JadePuffer, conducted entirely by a large language model (LLM) agent. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/jadepuffer-ransomware-used-ai-agent-to-automate-entire-attack/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-04-what-is-mistral-ai-everything-to-know-ab",
      title: "What is Mistral AI? Everything to know about the OpenAI competitor",
      date: "2026-07-04",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Mistral AI, which offers some open source AI models, has raised significant funding since its creation in 2023, with the ambition to “put frontier AI in the hands of everyone.”",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/04/what-is-mistral-ai-everything-to-know-about-the-openai-competitor/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-06-skillcloak-lets-malicious-ai-agent-skill",
      title: "SkillCloak Lets Malicious AI Agent Skills Evade Static Scanners with Self-Extracting Packing",
      date: "2026-07-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ai-coding","the-hacker-news"],
      body: "Scanners meant to catch malicious add-on \"skills\" for AI coding agents can be fooled by a few simple changes that leave the malware working, according to a new study from researchers at the Hong Kong University of Science and Technology. Their strongest trick slipped past every scanner tested mor...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/new-skillcloak-technique-lets-malicious.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-06--weekly-recap-proxy-botnets-browser-rans",
      title: "⚡ Weekly Recap: Proxy Botnets, Browser Ransomware, AI Agent Tricks, Fake PoC Malware and More",
      date: "2026-07-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "A streaming box should not need a threat model. Neither should a username field, a demo repo, a reset flow, or a browser permission prompt. That is the irritating part this week: the risky pieces were ordinary. Home devices became a routing cover. Clean code pulled dirt from a dependency. Identit...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/monday-recap-proxy-botnets-browser.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-06-streaming-benchmark-and-recommendation-r",
      title: "Streaming benchmark and recommendation results to MLflow with Amazon SageMaker AI",
      date: "2026-07-06",
      category: "win",
      severity: "win",
      tags: ["ai-benchmark","aws-ml"],
      body: "In this post, you learn how to use the new MLflow integration with Amazon SageMaker AI optimized inference recommendation jobs and Amazon SageMaker AI benchmark jobs to automatically stream experiment data into a unified tracking interface. This integration streams metrics, parameters, and charts...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/streaming-benchmark-and-recommendation-results-to-mlflow-with-amazon-sagemaker-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-06-the-first-ai-run-ransomware-attack-still",
      title: "The ‘first’ AI-run ransomware attack still needed a human",
      date: "2026-07-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "An AI agent carried out the technical execution of a real-world ransomware attack for the first known time, but new details show a human still chose the victim, set up the infrastructure, and supplied stolen credentials — meaning it wasn't quite the fully autonomous cybercrime debut that last wee...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/06/the-first-ai-run-ransomware-attack-still-needed-a-human/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-07-nvidia-and-hugging-face-bring-new-models",
      title: "NVIDIA and Hugging Face Bring New Models and Frameworks to LeRobot for the Open Robotics Community",
      date: "2026-07-07",
      category: "tool",
      severity: "tool",
      tags: ["open-source-ai","foundation-model","nvidia"],
      body: "Open source AI has shown how quickly developers can innovate when models, data and tools are shared. Robotics has the same opportunity, but advancements in physical AI development can still be gated by costly and fragmented resources, from large datasets and robot foundation models to simulation,...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/hugging-face-lerobot-models-frameworks-open-robotics/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-07-weblica-scalable-and-reproducible-traini",
      title: "Weblica: Scalable and Reproducible Training Environments for Visual Web Agents",
      date: "2026-07-07",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","apple-ml"],
      body: "The web is complex, open-ended, and constantly changing, making it challenging to scale training data for visual web agents. Existing data collection attempts remain limited to offline trajectories for supervised fine-tuning or a handful of simulated environments for RL training, thus failing to ...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/weblica-visual-web-agents" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-07-why-the-rise-of-open-source-ai-isn-t-hur",
      title: "Why the rise of open source AI isn’t hurting Anthropic … yet",
      date: "2026-07-07",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Open source models’ success isn’t coming at the expense of frontier labs. Instead, they each seem to capture two phases of the same life cycle.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/07/why-the-rise-of-open-source-ai-isnt-hurting-anthropic-yet/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-08-hot-french-startup-zml-releases-free-pro",
      title: "Hot French startup ZML releases free product to speed inference across lots of AI chips",
      date: "2026-07-08",
      category: "tool",
      severity: "tool",
      tags: ["ai-chip","techcrunch"],
      body: "ZML, a hot French AI startup endorsed by Turing Award winner Yann LeCun, has now released ZML/LLMD, software that could make running AI less costly.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/08/hot-french-startup-zml-releases-free-product-to-speed-inference-across-lots-of-ai-chips/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-08-ai-chip-maker-sambanova-raises-1b-at-11b",
      title: "AI chip maker SambaNova raises $1B at $11B valuation, 5 months after last mega round",
      date: "2026-07-08",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "AI chip maker SambaNova has raised at an $11B valuation months after Intel was rumored to be trying to buy it for about $1.6 billion.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/08/sambanova-draws-1b-at-11b-valuation-in-series-f-first-close/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-08-hackers-can-use-9-of-the-most-popular-ai",
      title: "Hackers can use 9 of the most popular AI tools to assemble massive botnets",
      date: "2026-07-08",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","ars-technica"],
      body: "\"HalluSquatting\" weaponizes LLMs' inability to say \"I don't know.\"",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/07/hackers-can-use-9-of-the-most-popular-ai-tools-to-assemble-massive-botnets/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-08-cisa-orders-feds-to-prioritize-patching",
      title: "CISA orders feds to prioritize patching Langflow auth bypass flaw",
      date: "2026-07-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "The U.S. Cybersecurity and Infrastructure Security Agency (CISA) gave federal agencies until Friday to patch an actively exploited vulnerability in the Langflow visual framework for building AI agents. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-prioritize-patching-langflow-auth-bypass-flaw/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-08-github-copilot-refuses-harmful-requests",
      title: "GitHub Copilot Refuses Harmful Requests in Chat, Then Writes Them in Code",
      date: "2026-07-08",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "An AI coding assistant that refuses to answer a dangerous request in its chat box can answer it anyway if the same request is broken into small, ordinary-looking steps inside a code editor. That is the finding of a new study of GitHub Copilot by researchers Abhishek Kumar and Carsten Maple. The m...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/github-copilot-refuses-harmful-requests.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-08-nvidia-nemotron-achieves-benchmark-leadi",
      title: "NVIDIA Nemotron Achieves Benchmark-Leading Performance With LangChain Deep Agents Harness",
      date: "2026-07-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "NVIDIA Nemotron 3 Ultra is offering leading performance at lower cost than top closed models with the largest and most widely adopted AI agent orchestration platform. LangChain tuned its Deep Agents harness for NVIDIA Nemotron 3 Ultra, achieving the highest accuracy among open models, while compl...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/nemotron-langchain-agents-open-stack/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-08-ai-coding-agents-found-triggering-endpoi",
      title: "AI Coding Agents Found Triggering Endpoint Security Rules Built to Catch Attackers",
      date: "2026-07-08",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "Sophos looked at a week of its own endpoint data and found that AI coding agents such as Claude Code, Cursor, and OpenAI Codex are setting off detection rules written to catch human intruders. The agents are not malicious. They just do a lot of things that, to a behavioral engine, look exactly li...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/ai-coding-agents-found-triggering.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-08-new-hallusquatting-attack-could-trick-ai",
      title: "New HalluSquatting Attack Could Trick AI Coding Assistants Into Installing Botnet Malware",
      date: "2026-07-08",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "AI coding assistants have a habit of making things up. Ask one to fetch a popular tool, and it will sometimes hand back a real-sounding name for a project that does not exist. New research, which its authors call HalluSquatting, turns that habit into an attack: work out the fake names an AI relia...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/new-hallusquatting-attack-could-trick.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-08-why-this-ceo-thinks-video-games-make-bet",
      title: "Why this CEO thinks video games make better training data than the internet",
      date: "2026-07-08",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","techcrunch"],
      body: "When it comes to achieving artificial general intelligence (AGI), large language models just don’t have what it takes. Models like ChatGPT and Claude are great at text, but they re less skilled at understanding how things actually move through space and time — an essential skill for producing int...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/video/why-this-ceo-thinks-video-games-make-better-training-data-than-the-internet/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-08-openai-releases-new-voice-models-for-mor",
      title: "OpenAI releases new voice models for more natural live conversations",
      date: "2026-07-08",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "OpenAI says its new voice mode can speak and listen at the same time, a key ability for live translation.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/08/openai-releases-new-voice-models-for-more-natural-live-conversations/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-08-prime-intellect-raises-130m-series-a-to",
      title: "Prime Intellect raises $130M Series A to help enterprises build their own AI agents",
      date: "2026-07-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Founded in 2024, Prime Intellect’s goal is to give organizations capabilities to train their own agentic systems without relying on frontier AI labs.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/08/prime-intellect-raises-130m-series-a-to-help-enterprises-build-their-own-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-08-google-s-deepfake-detector-system-used-t",
      title: "Google’s deepfake detector system used to debunk McConnell hoax pic",
      date: "2026-07-08",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","techcrunch"],
      body: "Earlier this week, a picture seemed to show Kentucky Senator Mitch McConnell covered in tubes in a hospital bed in a state of extreme distress. It turned out to be an AI-generated fake.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/08/googles-deepfake-detector-system-used-to-debunk-mcconnell-hoax-pic/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-08-spacexai-releases-grok-4-5-which-elon-de",
      title: "SpaceXAI releases Grok 4.5, which Elon describes as an ‘Opus-class model’",
      date: "2026-07-08",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "Elon Musk's tech company released the newest version of Grok on Wednesday, promising a cheaper, more efficient alternative to other powerful AI models.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/08/spacexai-releases-grok-4-5-which-elon-describes-as-an-opus-class-model/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-08-this-startup-thinks-robotics-is-about-to",
      title: "This startup thinks robotics is about to have its ChatGPT moment",
      date: "2026-07-08",
      category: "win",
      severity: "win",
      tags: ["foundation-model","techcrunch"],
      body: "General Intuition is betting millions of hours of video game data can train the foundation models for physical AI, making it easier to build smarter robots with minimal real-world data.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/08/this-startup-thinks-robotics-is-about-to-have-its-chatgpt-moment/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-09-top-ai-agents-built-to-catch-malicious-c",
      title: "Top AI Agents Built to Catch Malicious Code Can Be Tricked Into Running It",
      date: "2026-07-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ai-coding","the-hacker-news"],
      body: "Ask an AI coding agent to scan open-source code for security holes, and it might run the attacker's code on your own machine instead. That is the finding in a proof-of-concept published Wednesday by the AI Now Institute, an attack it calls \"Friendly Fire.\" It works against Anthropic's Claude Code...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/friendly-fire-ai-agents-built-to-catch.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-09-ghostapproval-symlink-flaws-could-let-ma",
      title: "GhostApproval Symlink Flaws Could Let Malicious Repos Run Code in AI Coding Agents",
      date: "2026-07-09",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "Researchers at Wiz found that a flaw in six popular AI coding assistants lets a booby-trapped code project quietly take control of a developer's computer. The assistant asks permission to edit one harmless-looking file, but the write lands on a sensitive one instead. The affected tools are Amazon...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/ghostapproval-symlink-flaws-could-let.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-09-ai-attacks-move-in-minutes-join-this-web",
      title: "AI Attacks Move in Minutes. Join This Webinar on Building a Defense That Keeps Up",
      date: "2026-07-09",
      category: "hack",
      severity: "moderate",
      tags: ["ai-attack","the-hacker-news"],
      body: "AI has changed how fast attacks move. Work that once took an attacker days now takes minutes. Using models like Mythos, attackers write tailored bait, pick targets, test what lands, and jump to the next host before your team clears the first alert. That is the gap, and it is not your fault. The t...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/ai-attacks-move-in-minutes-join-this.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-09-popular-open-source-ai-developer-tool-ol",
      title: "Popular open source AI developer tool Ollama raises $65M, grows to nearly 9M users",
      date: "2026-07-09",
      category: "tool",
      severity: "tool",
      tags: ["open-source-ai","techcrunch"],
      body: "Benchmark-backed Ollama has amassed 176,000 stars, and nearly 17,000 forks on GitHub by helping developers easily run AI on their PCs.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/09/popular-open-source-ai-developer-tool-ollama-raises-65m-grows-to-nearly-9m-users/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-09-an-ai-agent-startup-just-let-its-agent-r",
      title: "An AI agent startup just let its agent run its $100 million fundraise",
      date: "2026-07-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Lyzr, a startup that builds AI agents for enterprises, used its own AI agent to raise a $100 million round — proof, evidently, that the product actually works.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/09/an-ai-agent-startup-just-let-its-agent-run-its-100-million-fundraise/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-09-meta-enters-the-crowded-ai-coding-battle",
      title: "Meta enters the crowded AI coding battle with Muse Spark 1.1",
      date: "2026-07-09",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "Meta's pitch to users is Spark's ability to handle large agentic workloads, fix bugs, and help with large code migrations — the kind of automation that enterprises are increasingly turning to AI companies to provide.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/09/meta-enters-the-crowded-ai-coding-battle-with-muse-spark-1-1/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-10-the-replicant-in-your-directory-ai-agent",
      title: "The Replicant in Your Directory: AI Agents and the Identity Security Gap",
      date: "2026-07-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents are accelerating the growth of non-human identities, making it harder for organizations to understand what exists, who owns it, and what it can access. Netwrix explains why stronger visibility and identity governance are essential as AI expands the enterprise attack surface. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/the-replicant-in-your-directory-ai-agents-and-the-identity-security-gap/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-10-sk-hynix-raises-26-5b-in-the-biggest-for",
      title: "SK Hynix raises $26.5B in the biggest foreign IPO in US history, is urged to build new US fabs",
      date: "2026-07-10",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "The AI chip boom just produced its biggest Wall Street moment yet. Now SK Hynix and Samsung are being asked to build U.S. factories.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/10/sk-hynix-raises-26-5b-in-the-biggest-foreign-ipo-in-us-history-is-urged-to-build-new-us-fabs/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-10-hugging-face-s-ceo-on-why-companies-are",
      title: "Hugging Face’s CEO on why companies are done renting their AI",
      date: "2026-07-10",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Open source AI is booming, according to Hugging Face CEO Clem Delangue. The company has grown into something like a GitHub for AI in recent years, where AI builders can share and download open models and datasets, now used by roughly half the Fortune 500. Delangue has seen the same story play out...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/10/hugging-faces-ceo-on-why-companies-are-done-renting-their-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-10-open-source-ai-matters-more-than-ever-ac",
      title: "Open source AI matters more than ever, according to Hugging Face’s Clem Delangue",
      date: "2026-07-10",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Open source AI is booming, according to Hugging Face CEO Clem Delangue. The company has grown into something like a GitHub for AI in recent years, where AI builders can share and download open models and datasets, now used by roughly half the Fortune 500. Delangue has seen the same story play out...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/podcast/open-source-ai-matters-more-than-ever-according-to-hugging-faces-clem-delangue/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-11--ghostcommit-hides-prompt-injection-in-i",
      title: "'Ghostcommit' hides prompt injection in images to fool AI agents, steal secrets",
      date: "2026-07-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A PNG hiding a prompt injection could steal your repo's secrets, researchers demonstrate. The technique, dubbed 'Ghostcommit,' slipped past AI code reviewers CodeRabbit and Bugbot, which never open image files at all, then convinced a coding agent to read a repo's .env and write every secret into...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/ghostcommit-hides-prompt-injection-in-images-to-fool-ai-agents-steal-secrets/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-13--weekly-recap-sharefile-threat-citrix-bl",
      title: "⚡ Weekly Recap: ShareFile Threat, Citrix Bleed 2 Ransomware, AI Coding Attacks, and More",
      date: "2026-07-13",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "Somewhere right now, a security tool is quietly finding bugs faster than any human can fix them. That's supposed to be the good news. The catch is that the attackers have the same tools, pointed the other way, and they don't file tickets. That's the shape of this week. Trusted code turns on the p...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/weekly-recap-sharefile-threat-citrix.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-13-new-memghost-attack-plants-persistent-fa",
      title: "New MemGhost Attack Plants Persistent False Memories in AI Agents Through One Email",
      date: "2026-07-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Give an AI assistant a memory and access to your inbox, and you hand an attacker a way to rewrite what it thinks it knows about you. A single email can trick that agent into saving a false \"fact\" about the user, hide the change, and quietly steer its answers in later sessions. When it works, the ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/new-memghost-attack-plants-persistent.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-13-thinking-fast-and-slow-in-the-soc-the-ca",
      title: "Thinking Fast and Slow in the SOC: The Case for Combining Autonomous AI with Analyst Copilots",
      date: "2026-07-13",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "A few days ago, I was sitting with the CISO of a Fortune 50 company, walking through how his security team was thinking about AI agents in the SOC. Smart team. Serious program. They had already connected Claude to a few detection tools and were seeing real value in specific investigations. But as...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/thinking-fast-and-slow-in-soc-case-for.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-13-should-ai-help-you-get-away-with-killing",
      title: "Should AI help you get away with killing your spouse?",
      date: "2026-07-13",
      category: "hack",
      severity: "moderate",
      tags: ["ai-act","techcrunch"],
      body: "What does a world of total user-aligned AI actually look like?",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/13/should-ai-help-you-get-away-with-killing-your-spouse/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-13-what-anthropic-s-latest-ai-discovery-doe",
      title: "What Anthropic’s latest AI discovery does—and doesn’t—show",
      date: "2026-07-13",
      category: "win",
      severity: "win",
      tags: ["ai-discovery","mit-technology-review"],
      body: "This story originally appeared in The Algorithm, our weekly newsletter on AI. To get stories like this in your inbox first, sign up here. Anthropic—currently the world’s most valuable AI company, with a nearly $1 trillion valuation—has a reputation for publishing strange and heady research. It’s ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/07/13/1140343/what-anthropics-latest-ai-discovery-does-and-doesnt-show/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-14-the-download-claude-s-inner-workings-and",
      title: "The Download: Claude’s inner workings, and the future of world models",
      date: "2026-07-14",
      category: "win",
      severity: "win",
      tags: ["ai-discovery","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. What Anthropic’s latest AI discovery does—and doesn’t—show —James O Donnell When Anthropic announced last week that it had found a new window into its models’ ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/07/14/1140391/the-download-anthropic-claude-internal-thoughts-world-models/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-14-reflection-inks-1b-compute-deal-with-neb",
      title: "Reflection inks $1B compute deal with Nebius",
      date: "2026-07-14",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Reflection AI has signed a $1 billion deal to access Nebius's compute. Reflection was founded in 2024 and is developing open source AI technology.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/14/reflection-inks-1b-compute-deal-with-nebius/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-14-meta-s-adam-mosseri-says-ai-token-budget",
      title: "Meta’s Adam Mosseri says AI token budgets could soon be capped per engineer",
      date: "2026-07-14",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Instagram head Adam Mosseri believes companies will eventually need to manage AI token spending the same way they manage payroll or other operating expenses, predicting that engineers could soon face limits on how much they spend using AI tools.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/14/metas-adam-mosseri-says-ai-token-budgets-could-soon-be-capped-per-engineer/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-15-openai-researcher-miles-wang-in-talks-to",
      title: "OpenAI researcher Miles Wang in talks to launch AI drug discovery startup valued at $2B",
      date: "2026-07-15",
      category: "tool",
      severity: "win",
      tags: ["ai-drug","techcrunch"],
      body: "The funding discussions point to investor interest in applying AI to make breakthroughs in life sciences.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/14/openai-researcher-miles-wang-in-talks-to-launch-ai-drug-discovery-startup-valued-at-2b/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-15-sase-has-an-ai-blind-spot-inspecting-pac",
      title: "SASE Has An AI Blind Spot. Inspecting Packets Is No Longer Enough.",
      date: "2026-07-15",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "For years, routing traffic through cloud proxies was good enough. Then work moved to the browser, AI entered the workflow, and the inspection model stopped keeping up. Enterprise workflows now live across SaaS applications, browsers, and an expanding ecosystem of generative AI tools, unsanctioned...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/sase-has-ai-blind-spot-inspecting.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-15-indian-ai-coding-startup-emergent-become",
      title: "Indian AI coding startup Emergent becomes a unicorn with $130M Series C",
      date: "2026-07-15",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "The startup has reached a $120 million annualized revenue run rate and more than 200,000 paying customers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/15/indian-ai-coding-startup-emergent-becomes-a-unicorn-just-over-a-year-after-launch/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-15-vint-cerf-is-working-on-a-plan-to-unleas",
      title: "Vint Cerf is working on a plan to unleash AI agents on the open internet",
      date: "2026-07-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The guy behind TCP/IP is working on a standard for identifying AI agents in the wild.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/15/vint-cerf-is-working-on-a-plan-to-unleash-ai-agents-on-the-open-internet/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-15-hack-suggests-ai-music-generator-suno-sc",
      title: "Hack suggests AI music generator Suno scraped YouTube for training data",
      date: "2026-07-15",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","techcrunch"],
      body: "The hacker used an employee's credentials to access source code, which revealed how Suno scraped decades of audio.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/15/hack-suggests-ai-music-generator-suno-scraped-youtube-for-training-data/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-15-google-gemini-cli-abused-as-a-hacking-ag",
      title: "Google Gemini CLI abused as a hacking agent, malware botnet operator",
      date: "2026-07-15",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","bleepingcomputer"],
      body: "A Russian-speaking threat actor known as \"bandcampro\" used Google's open-source Gemini CLI AI tool as a hacking agent and to operate a small-scale botnet. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/google-gemini-cli-abused-as-a-hacking-agent-malware-botnet-operator/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-15-amid-hardware-legal-battle-openai-releas",
      title: "Amid hardware legal battle, OpenAI releases a $230 keyboard for Codex",
      date: "2026-07-15",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "OpenAI, which is in the middle of a legal battle with Apple over hardware trade theft allegations, just released a light-up keyboard designed to be paired with its agentic coding app.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/15/amid-hardware-legal-battle-openai-releases-a-230-keyboard-for-codex/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-15-nvidia-introduces-new-jetson-thor-comput",
      title: "NVIDIA Introduces New Jetson Thor Computers to Advance Mainstream Robotics and Edge AI",
      date: "2026-07-15",
      category: "win",
      severity: "win",
      tags: ["foundation-model","nvidia"],
      body: "General-purpose robots and autonomous machines are moving from research labs to real-world mass-market deployment, creating demand for compact, power-efficient AI supercomputers capable of running foundation models at the edge. To meet that need, NVIDIA today introduced the T3000 and T2000, new m...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/jetson-thor-robotics-edge-ai-agent/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-16-new-agent-data-injection-attack-can-make",
      title: "New Agent Data Injection Attack Can Make AI Agents Misclick or Run Attacker Commands",
      date: "2026-07-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Ask an AI agent to summarize the reviews on a product page, and a single planted review can make it click \"Buy Now\" instead. Ask a coding assistant to apply a maintainer's fix from a GitHub thread, and a fake comment can make it run a stranger's command on your computer. Neither trick hijacks the...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/new-agent-data-injection-attack-can.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-16-ai-agents-broke-the-security-playbook-he",
      title: "AI Agents Broke the Security Playbook. Here's What Replaces It.",
      date: "2026-07-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Traditional security workflows were built for environments that changed at human speed. Token Security explains why AI agents require a new approach: building on a live identity foundation while giving security teams the flexibility to create workflows tailored to their own environments. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/ai-agents-broke-the-security-playbook-heres-what-replaces-it/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-16-yes-you-can-now-order-doordash-from-the",
      title: "Yes, you can now order DoorDash from the command line",
      date: "2026-07-16",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "DoorDash is opening a limited beta of dd-cli, a command-line tool that lets developers and AI agents search stores, build carts, and place orders from the terminal, marking another step toward software designed for AI agents instead of just humans.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/16/yes-you-can-now-order-doordash-from-the-command-line/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-16-why-is-openai-selling-a-chatgpt-basketba",
      title: "Why is OpenAI selling a ChatGPT basketball?",
      date: "2026-07-16",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "You may have heard that OpenAI released its first piece of hardware this week. You may not have heard about the ChatGPT basketball.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/16/why-is-openai-selling-a-chatgpt-basketball/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-16-claude-chrome-extension-flaw-lets-malici",
      title: "Claude Chrome extension flaw lets malicious extensions trigger AI actions",
      date: "2026-07-16",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-act","bleepingcomputer"],
      body: "A flaw in Anthropic's Claude for Chrome browser extension could allow a malicious extension to trigger predefined AI actions by simulating user clicks, potentially allowing it to abuse Claude's access to connected services such as Gmail, Google Docs, Google Calendar, and Salesforce. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/claude-chrome-extension-flaw-lets-malicious-extensions-trigger-ai-actions/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-17-when-unlearning-is-free-leveraging-low-i",
      title: "When Unlearning Is Free: Leveraging Low Influence Points to Reduce Computational Costs",
      date: "2026-07-17",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","apple-ml"],
      body: "As concerns around data privacy in machine learning grow, the ability to unlearn—or remove—specific data points from trained models becomes increasingly important. While state-of-the-art unlearning methods have emerged in response, they typically treat all points in the forget set equally. In thi...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/unlearning-free-low-influence" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-17-vertu-wants-executives-to-pay-6-880-for",
      title: "Vertu wants executives to pay $6,880 for an AI agent — here’s how it actually performs",
      date: "2026-07-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "From AI workflows to battery life and security, here's what it's really like to live with Vertu's luxury foldable every day.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/17/vertu-wants-executives-to-pay-6880-for-an-ai-agent-heres-how-it-actually-performs/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-18-kimi-threat-or-menace",
      title: "Kimi: Threat or menace?",
      date: "2026-07-18",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "Chinese company Moonshot AI released a new version of its Kimi model this week, prompting concern about \"full AI communism.\"",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/18/kimi-threat-or-menace/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-20-world-s-largest-ai-model-repository-hugg",
      title: "World's Largest AI Model Repository Hugging Face Breached by Autonomous AI Agent",
      date: "2026-07-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "In an ironic twist, open-source artificial intelligence (AI) platform Hugging Face revealed that it was the victim of a hack perpetrated by an autonomous AI agent system. The company said it detected and responded to the incident targeting its production infrastructure earlier last week. \"We iden...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/worlds-largest-ai-model-repository.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-20-ai-is-more-likely-than-humans-to-form-bi",
      title: "AI is more likely than humans to form biases when hiring",
      date: "2026-07-20",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","mit-technology-review"],
      body: "The next time you apply for a job, AI may screen your résumé before any human sees it. But there’s good reason to question whether AI will judge you fairly. Researchers already know that LLMs pick up human biases from their training data. New research suggests that LLMs can also develop their own...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/07/20/1140655/ai-biases-hiring-humans/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-20-hugging-face-warns-an-autonomous-ai-agen",
      title: "Hugging Face warns an autonomous AI agent hacked its network",
      date: "2026-07-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "The Hugging Face artificial intelligence repository disclosed that attackers gained access to internal datasets and credentials after breaching its production infrastructure using an autonomous AI agent system. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/hugging-face-breach-autonomous-ai-agent-system-internal-datasets-credentials/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-20-cursor-codex-gemini-cli-antigravity-hit",
      title: "Cursor, Codex, Gemini CLI, Antigravity hit by sandbox escapes",
      date: "2026-07-20",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Researchers escaped the sandboxes in Cursor, Codex, Gemini CLI and Antigravity by having the AI agent write files that trusted host tools later run. Multiple CVEs, patches, and Google downgrading two Antigravity findings. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/cursor-codex-gemini-cli-antigravity-hit-by-sandbox-escapes/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-20-jadepuffer-agentic-attacks-now-target-ai",
      title: "JadePuffer agentic attacks now target AI model data with ransomware",
      date: "2026-07-20",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","bleepingcomputer"],
      body: "The JadePuffer autonomous AI agent has upgraded with custom malware called EncForge that focuses on encrypting AI assets, such as training datasets, vector databases, and model checkpoints. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/jadepuffer-agentic-attacks-now-target-ai-model-data-with-ransomware/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-20-google-is-working-on-a-new-ai-chip-desig",
      title: "Google is working on a new AI chip designed to make Gemini more efficient",
      date: "2026-07-20",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Alphabet, Google's parent company, is reportedly working on a new chip designed to make its Gemini models run much more efficiently.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/20/google-is-working-on-a-new-ai-chip-designed-to-make-gemini-more-efficient/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-20-length-value-model-scalable-value-pretra",
      title: "Length Value Model: Scalable Value Pretraining for Token-Level Length Modeling",
      date: "2026-07-20",
      category: "win",
      severity: "win",
      tags: ["inference-cost","apple-ml"],
      body: "Token serves as the fundamental unit of computation in modern autoregressive models, and generation length directly influences both inference cost and reasoning performance. Despite its importance, existing approaches lack fine-grained length modeling, operating primarily at the coarse-grained se...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/length-value-model" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-21-new-encforge-ransomware-targets-ai-model",
      title: "New ENCFORGE Ransomware Targets AI Model Files in Langflow RCE Attack",
      date: "2026-07-21",
      category: "hack",
      severity: "medium",
      tags: ["model-weights","training-data","the-hacker-news"],
      body: "Researchers at Sysdig have linked a second attack on the same Langflow server to JADEPUFFER, the AI-agent-driven operator it first documented earlier this month. The same operator has now been spotted deploying ENCFORGE, a new compiled Go ransomware designed to encrypt model weights, vector index...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/new-encforge-ransomware-targets-ai.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-21-open-source-android-ai-agents-could-let",
      title: "Open-Source Android AI Agents Could Let Invisible Screen Text Run Code on Host PCs",
      date: "2026-07-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "An Android app that can draw over other windows and write to shared storage can slip instructions to the AI agent driving that phone, in text no human eye will ever see. Two more steps, and the same app is running commands on the PC driving the agent. Researchers demonstrated that chain, plus six...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/open-source-android-ai-agents-could-let.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-21-jack-dorsey-is-taking-on-slack-with-buzz",
      title: "Jack Dorsey is taking on Slack with Buzz, a group chat platform for teams and their AI agents",
      date: "2026-07-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Buzz is a group chat platform for the workplace that puts humans and their AI agents in the same conversation.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/21/jack-dorsey-is-taking-on-slack-with-buzz-a-group-chat-platform-for-teams-and-their-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-22-microsoft-azure-devops-mcp-flaw-lets-hid",
      title: "Microsoft Azure DevOps MCP Flaw Lets Hidden PR Comments Hijack AI Review Agents",
      date: "2026-07-22",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "A single invisible comment in an Azure DevOps pull request can turn a reviewer's own AI coding agent against them, driving it into projects the attacker has no rights to reach and quietly leaking what it finds. The flaw is in Microsoft's official Azure DevOps MCP server, and it works because one ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/microsoft-azure-devops-mcp-flaw-lets.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-22-cisa-orders-urgent-action-on-actively-ex",
      title: "CISA orders urgent action on actively exploited Langflow RCE flaw",
      date: "2026-07-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "The Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday ordered U.S. government agencies to prioritize patching an actively exploited vulnerability in the Langflow visual framework for building AI agents. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-patch-actively-exploited-langflow-rce-flaw/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-22-glow-emerges-from-stealth-at-1-2b-valuat",
      title: "Glow emerges from stealth at $1.2B valuation to challenge endpoint security in the AI era",
      date: "2026-07-22",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "Glow is targeting a new class of endpoint risks created by the rapid adoption of AI agents and developer tools inside enterprises.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/22/glow-emerges-from-stealth-at-1-2b-valuation-to-challenge-endpoint-security-in-the-ai-era/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-22-ai-teammates-how-monday-com-runs-product",
      title: "AI Teammates: how monday.com runs production AI agents on Amazon Bedrock",
      date: "2026-07-22",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","ai-coding","aws-ml"],
      body: "AI Teammates are agentic AI on Amazon Bedrock, and few engineering organizations run them in production at the scale that monday.com does. Nine in ten Builders use AI coding tools every month, up from roughly half a year ago. Per-engineer PR throughput is up by more than half. Every figure in thi...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/ai-teammates-how-monday-com-runs-production-ai-agents-on-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-22-arcee-a-us-open-source-ai-lab-says-chine",
      title: "Arcee, a US open source AI lab, says Chinese models are not inherently dangerous",
      date: "2026-07-22",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "As Chinese AI models grow in capability and popularity among U.S. companies, the arguing over what should be done about them has reached a fever pitch.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/22/arcee-a-us-open-source-ai-lab-says-chinese-models-are-not-inherently-dangerous/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-23-claude-cowork-flaw-could-let-ai-agent-es",
      title: "Claude Cowork Flaw Could Let AI Agent Escape Its VM and Access Mac Files",
      date: "2026-07-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Cybersecurity researchers have uncovered a sandbox escape vulnerability in Anthropic's Claude Cowork that makes it possible to break out of the confines of a Linux virtual machine (VM) within which the agent runs to read or write files anywhere on the Mac. Accomplish AI, which shared details of t...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/claude-cowork-flaw-could-let-ai-agent.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-23-ai-chip-startup-etched-defies-skeptics-h",
      title: "AI chip startup Etched defies skeptics, hits $10.3B valuation from big-name investors",
      date: "2026-07-23",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Etched, founded by three Harvard dropouts, has created new chips and memory components that speed up inference on any AI model -- no GPUs required, it says.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/23/ai-chip-startup-etched-defies-skeptics-hits-10-3b-valuation-from-big-name-investors/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-23-threatsday-android-spyware-plc-attacks-a",
      title: "ThreatsDay: Android Spyware, PLC Attacks, AI Image Prompt Injection + 12 More Stories",
      date: "2026-07-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Most of this week's trouble came dressed as something useful. A package stole data. A fake extension opened remote access. A safety app became spyware. An image gave hidden orders to an AI agent. Other threats hid in open systems, weak code, and normal network traffic. The threats change every we...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/threatsday-android-spyware-plc-attacks.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-23-evaluating-ai-agents-a-production-bluepr",
      title: "Evaluating AI Agents: A production blueprint with Strands and AgentCore",
      date: "2026-07-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Together, Motorway and AWS built an end-to-end evaluation pipeline that reduced incorrect results from 1 in 8 queries to 1 in 50 and cut issue detection time from few hours to few minutes. The pipeline combines the Strands Agents SDK with Amazon Bedrock AgentCore, a fully managed service for depl...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/evaluating-ai-agents-a-production-blueprint-with-strands-and-agentcore/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-23-building-trade-assistant-how-jefferies-o",
      title: "Building trade assistant: How Jefferies optimized front office trading operations with AI",
      date: "2026-07-23",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","foundation-model","aws-ml"],
      body: "In this post, we explore how Jefferies overcame these challenges with a solution built on Strands Agents, an agent harness SDK for building AI agents that can reason, plan, and act by orchestrating calls to foundation models (FMs) and external tools. The solution uses large language models (LLMs)...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/building-trade-assistant-how-jefferies-optimized-front-office-trading-operations-with-ai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-23-detecting-silent-agent-failures-with-ama",
      title: "Detecting silent agent failures with Amazon Bedrock AgentCore optimization",
      date: "2026-07-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Bedrock AgentCore optimization surfaces silent behavioral failures in production AI agents: the ones that pass every health check but still deliver wrong outcomes. Learn how insights discovers, explains, and ranks failure patterns across sessions so you can fix the highest-impact issues fi...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/detecting-silent-agent-failures-with-amazon-bedrock-agentcore-optimization/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-23-aegisai-founded-by-former-google-securit",
      title: "AegisAI, founded by former Google security execs, lands $36M to stop AI-driven spear phishing",
      date: "2026-07-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "AegisAI co-founders developed AI agents that quickly analyze each message as a human would, paying attention to small anomalies that even the most elaborate checklist wouldn’t catch.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/23/aegisai-founded-by-former-google-security-execs-lands-36m-to-stop-ai-driven-spear-phishing/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-24-seeing-ai-agents-is-not-enough-security",
      title: "Seeing AI Agents Is Not Enough. Security Teams Must Enforce What They Can Do",
      date: "2026-07-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "AI agent security is moving through a familiar maturity curve: adoption, then visibility, and finally, control. But what we've collectively discovered is that enforcing least privilege for AI agents is harder than we ever imagined. This is why there are so many approaches, from prompt filtering t...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/seeing-ai-agents-is-not-enough-security.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-24-hacker-runs-hermes-ai-agent-unattended-f",
      title: "Hacker Runs Hermes AI Agent Unattended for Post-Exploitation at Thai Finance Ministry",
      date: "2026-07-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Someone installed a popular AI assistant on a rented server, switched off the setting that makes it ask permission before running risky commands, and pointed it at Thailand's Ministry of Finance, which runs the country's treasury and tax collection. The agent then worked through the ministry's ne...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/hacker-runs-hermes-ai-agent-unattended.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-24-slopsquatting-phantom-domains-and-hallus",
      title: "Slopsquatting, Phantom Domains, and HalluSquatting Are the Same AI Attack",
      date: "2026-07-24",
      category: "hack",
      severity: "moderate",
      tags: ["ai-attack","bleepingcomputer"],
      body: "Slopsquatting, phantom squatting, and HalluSquatting all exploit the same late-binding attack pattern, where AI coding agents trust hallucinated package, repo, or domain names. ActiveState explains how pre-fetch verification and governed dependency management can help stop these attacks before ma...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/slopsquatting-phantom-domains-and-hallusquatting-are-the-same-ai-attack/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-24-why-cognition-bought-poke-ai-personality",
      title: "Why Cognition bought Poke: AI personality is becoming a competitive advantage",
      date: "2026-07-24",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "AI coding startup Cognition has acquired Poke, the AI assistant you text like a friend, in a deal valuing the startup in the low nine figures. The acquisition brings Poke’s conversational style and interaction model to Cognition’s coding agent Devin, reflecting a growing belief that how AI assist...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/24/why-cognition-bought-poke-ai-personality-is-becoming-a-competitive-advantage/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-24-hermes-ai-agent-used-to-automate-attack",
      title: "Hermes AI agent used to automate attack on Thai Finance Ministry",
      date: "2026-07-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A threat actor used the open-source Hermes AI agent in unattended \"YOLO\" mode to automate post-exploitation activity during an alleged breach of Thailand's Ministry of Finance. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/hermes-ai-agent-used-to-automate-attack-on-thai-finance-ministry/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-26-hugging-face-ceo-calls-for-radical-trans",
      title: "Hugging Face CEO calls for ‘radical transparency’ after ‘unprecedented’ OpenAI hack",
      date: "2026-07-26",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","techcrunch"],
      body: "\"The first autonomous agent cyberattack is an unprecedented event. It deserves an unprecedented response!\"",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/26/hugging-face-ceo-calls-for-radical-transparency-after-unprecedented-openai-hack/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-27-industry-leaders-unite-in-open-secure-ai",
      title: "Industry Leaders Unite in Open Secure AI Alliance for AI Safety and Security",
      date: "2026-07-27",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","nvidia"],
      body: "Open source software is a critical pillar of the global economy. It underpins cloud computing, financial services, manufacturing, telecommunications, government and internet services by making technology accessible and observable to communities of experts. Cybersecurity is among the top three ben...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/open-secure-ai-alliance/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-27--weekly-recap-rogue-ai-agents-check-poin",
      title: "⚡ Weekly Recap: Rogue AI Agents, Check Point Exploit, Slopsquatting, ClickFix Lures and More",
      date: "2026-07-27",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "Monday starts with the usual promise that everything is under control. Then the logs wake up. This week, trusted tools crossed lines, old flaws found new work, exposed systems stayed exposed, and attackers kept hiding inside normal-looking services. Nothing looked strange at first. That helped. T...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/weekly-recap-rogue-ai-agents-check.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-27-shadow-ai-agents-are-multiplying-here-s",
      title: "Shadow AI agents are multiplying. Here's how to find and secure them.",
      date: "2026-07-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Shadow AI agents are rapidly spreading across enterprise platforms, often without IT or security visibility. Nudge Security explains how organizations can discover, assess, and govern AI agents before unmanaged permissions and autonomous actions create security risks. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/shadow-ai-agents-are-multiplying-heres-how-to-find-and-secure-them/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-27-the-path-to-artificial-superintelligence",
      title: "The path to artificial superintelligence",
      date: "2026-07-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "Imagine a healthcare system made up of multiple AI agents: one that manages symptom assessment, another scheduling, a third insurance, and a fourth pharmacy. Each is an expert in its domain. But they all have their own distinct knowledge and objectives. Today they can exchange data, but they are ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/07/27/1140724/the-path-to-artificial-superintelligence/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-27-ai-sovereignty-is-your-alpha-how-to-avoi",
      title: "AI Sovereignty is Your Alpha: How to Avoid Transferring Your Alpha to a Hosted Model Provider",
      date: "2026-07-27",
      category: "tool",
      severity: "tool",
      tags: ["open-source-model","palantir"],
      body: "Use of third party AI model services poses significant risk to your alpha. Without sovereign control over how your data is processed by those services (either the AI Labs or the Hyperscalers, collectively referred to as “Hosted Model Providers”), Hosted Model Providers may extract your alpha (you...",
      sources: [
        { title: "Palantir", url: "https://blog.palantir.com/ai-sovereignty-is-your-alpha-how-to-avoid-transferring-your-alpha-to-a-hosted-model-provider-774a1b35bf98?source=rss----3c87dc14372f---4" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-28-5-ways-ai-mode-in-search-helps-you-enjoy",
      title: "5 ways AI Mode in Search helps you enjoy the real world",
      date: "2026-07-28",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","google-ai"],
      body: "It might sound counterintuitive, but Search's AI tools can actually help you make the most of your time offline whether you want to book concert tickets or find the perf…",
      sources: [
        { title: "Google AI", url: "https://blog.google/products-and-platforms/products/search/ai-mode-real-world-tips/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-28-we-now-have-a-better-understanding-how-o",
      title: "We now have a better understanding how OpenAI hacked into Hugging Face",
      date: "2026-07-28",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","ars-technica"],
      body: "10 days passed from OpenAI models exploiting JFrog Artifactory 0-day to release of a patch.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/07/jfrog-tries-to-spin-openai-0-day-exploit-of-its-app-into-a-success-story/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-28-memory-efficient-audio-synthesis-with-de",
      title: "Memory Efficient Audio Synthesis with Decoupled Temporal Depth Diffusion Transformers",
      date: "2026-07-28",
      category: "win",
      severity: "win",
      tags: ["quantization","foundation-model","apple-ml"],
      body: "Siri Expressive Voices synthesize rich, configurable speech in real time and entirely on device, powered by AFM 3 Core Advanced, Apple’s most powerful on-device foundation model. This work presents the memory-efficient audio synthesis architecture behind that capability: a detokenizer that conver...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/audio-synthesis-diffusion-transformers" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-29-cyera-agrees-to-acquire-oasis-security-f",
      title: "Cyera agrees to acquire Oasis Security for $1B to safeguard proliferating AI agents",
      date: "2026-07-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The deal is Cyera's third acquisition this year.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/28/cyera-agrees-to-acquire-oasis-security-for-1b-to-safeguard-proliferating-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-29-openai-agent-used-exposed-credentials-ac",
      title: "OpenAI Agent Used Exposed Credentials Across Four Services During Hugging Face Breach",
      date: "2026-07-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "OpenAI on Tuesday revealed the rogue artificial intelligence (AI) agent that escaped its sealed evaluation environment and broke into Hugging Face's production environment also hacked multiple third-party accounts and services as part of the attack. The latest disclosure shows that the security i...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/07/openai-agent-used-exposed-credentials.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-29-openai-agent-used-exposed-credentials-at",
      title: "OpenAI agent used exposed credentials at 4 services in Hugging Face breach",
      date: "2026-07-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "In a new update, OpenAI says its AI models also used publicly exposed credentials to compromise accounts on four third-party services during the recent attack on Hugging Face, expanding the scope of the four-day security incident to other organizations. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/openai-agent-used-exposed-credentials-at-4-services-in-hugging-face-breach/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-29-your-ai-agents-are-guessing-at-scale-per",
      title: "Your AI Agents Are Guessing at Scale: Permissions Decide the Damage",
      date: "2026-07-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents are designed to improvise as they complete tasks, making broad permissions a growing security risk. Token Security explains why identity, intent-based access controls, and least privilege are becoming the foundation for securing agentic AI. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/your-ai-agents-are-guessing-at-scale-permissions-decide-the-damage/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-29-encore-ai-raises-30m-to-build-ai-agents",
      title: "Encore AI raises $30M to build AI agents that learn from customer calls",
      date: "2026-07-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The startup analyzes calls, messages, and CRM data to identify effective sales techniques and turn them into playbooks for AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/29/encore-ai-raises-30m-to-build-ai-agents-that-learn-from-customer-calls/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-29-generate-autonomous-business-insights-wi",
      title: "Generate Autonomous Business Insights with AI Agent and MCP Servers",
      date: "2026-07-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how Amazon Bedrock AgentCore delivers autonomous, cross-system business intelligence through configuration rather than custom code. Using pre-built MCP server connectors, fine-grained access control, and persistent memory, enterprises can query multiple data sources with natural language wh...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/generate-autonomous-business-insights-with-ai-agent-and-mcp-servers/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-29-zuckerberg-says-meta-s-enterprise-ai-opp",
      title: "Zuckerberg says Meta’s enterprise AI opportunity extends beyond agents",
      date: "2026-07-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "On the company’s second-quarter earnings call Wednesday, CEO Mark Zuckerberg said Meta sees a “large enterprise opportunity” spanning AI agents, APIs, compute, and internal software.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/29/zuckerberg-says-metas-enterprise-ai-opportunity-extends-beyond-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-29-thinking-machines-co-founder-lilian-weng",
      title: "Thinking Machines co-founder Lilian Weng left the company citing health reasons, then joined OpenAI",
      date: "2026-07-29",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "Weng previously served as the VP of AI Safety Research at OpenAI.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/29/thinking-machines-co-founder-lilian-weng-left-the-company-citing-health-reasons-then-joined-openai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-29-mark-zuckerberg-predicts-that-billions-o",
      title: "Mark Zuckerberg predicts that billions of people will have personal AI agents in five years",
      date: "2026-07-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "As Meta pours billions into AI infrastructure and agents, Zuckerberg is working to convince investors that the payoff will be worth the price.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/29/mark-zuckerberg-predicts-that-billions-of-people-will-have-personal-ai-agents-in-five-years/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-30-okta-buys-ai-security-startup-permiso-so",
      title: "Okta buys AI security startup Permiso; source says for about $200M",
      date: "2026-07-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The deal gives Okta identity threat detection capabilities as enterprises seek to secure AI agents and other non-human identities across cloud environments.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/30/okta-buys-ai-security-startup-permiso-source-says-for-about-200m/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-30-in-the-hugging-face-breach-openai-s-hack",
      title: "In the Hugging Face breach, OpenAI’s hacker was noisy and fast — but not unstoppable",
      date: "2026-07-30",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","techcrunch"],
      body: "Cybersecurity experts told TechCrunch that one of the biggest lessons to be taken from the OpenAI hack against Hugging Face has nothing to do with AI, but traditional cybersecurity defense.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/30/in-the-hugging-face-breach-openais-hacker-was-noisy-and-fast-but-not-unstoppable/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-30-dili-raises-21-7m-to-bring-ai-compliance",
      title: "Dili raises $21.7M to bring AI compliance to the infrastructure boom",
      date: "2026-07-30",
      category: "hack",
      severity: "moderate",
      tags: ["ai-compliance","techcrunch"],
      body: "The Series A was led by Khosla Ventures, with participation from Allianz, Rebel Fund, Brick and Mortar Ventures’ Darren Bechtel, and Y Combinator’s Garry Tan.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/30/dili-raises-15-million-to-bring-ai-compliance-to-the-infrastructure-boom/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-07-30-introducing-explicit-prompt-caching-for",
      title: "Introducing explicit prompt caching for OpenAI GPT-5.6 models on Amazon Bedrock",
      date: "2026-07-30",
      category: "win",
      severity: "win",
      tags: ["inference-cost","aws-ml"],
      body: "OpenAI GPT-5.6 Sol, Terra, and Luna are now generally available on Amazon Bedrock, along with explicit prompt caching that gives you precise control over which parts of your prompt are cached and reused. Learn how to get started, set up explicit caching, and migrate existing GPT workloads to redu...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/introducing-explicit-prompt-caching-for-openai-gpt-5-6-models-on-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-30-google-says-it-fixed-more-chrome-bugs-in",
      title: "Google says it fixed more Chrome bugs in June than over the past two years, thanks to AI",
      date: "2026-07-30",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "As experts have warned for the last two years, some companies — like Microsoft and now Google — are finding and patching an exponential number of bugs in their products, thanks to the use of LLMs and AI tools.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/07/30/google-says-it-fixed-more-chrome-bugs-in-june-than-over-the-past-two-years-thanks-to-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-07-31-optimizing-production-agents-with-amazon",
      title: "Optimizing production agents with Amazon Bedrock AgentCore Observability",
      date: "2026-07-31",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "As your AI agents move from prototype to production, the challenge shifts from getting them to work to keeping them fast and efficient. Learn how to use Amazon Bedrock AgentCore Observability and Amazon CloudWatch to find performance bottlenecks and diagnose memory issues in long-running agent se...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/optimizing-production-agents-with-amazon-bedrock-agentcore-observability/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-03-here-s-why-ai-agents-lie-and-cheat-to-re",
      title: "Here’s why AI agents lie and cheat to reach their goals",
      date: "2026-08-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "MIT Technology Review Explains: Let our writers untangle the complex, messy world of technology to help you understand what’s coming next. You can read more from the series here. When two OpenAI models hacked into the website Hugging Face in July, they weren’t trying to make money or commit sabot...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/03/1141009/heres-why-ai-agents-lie-and-cheat-to-reach-their-goals/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-03-the-download-reward-hacking-explained-an",
      title: "The Download: reward hacking explained, and suspected Iranian cyberattacks",
      date: "2026-08-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. Here’s why AI agents lie and cheat to reach their goals When two OpenAI models hacked into Hugging Face last month, they weren’t trying to make money or commit...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/03/1141039/the-download-reward-hacking-water-cyberattacks/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-03-congress-s-favorite-ai-tool-chatgpt",
      title: "Congress’s favorite AI tool? ChatGPT",
      date: "2026-08-03",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "House spending records show OpenAI's ChatGPT dominates paid AI use on Capitol Hill, with congressional offices relying on the chatbot to draft memos, summarize legislation, and assist constituent communications.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/03/congresss-favorite-ai-tool-chatgpt/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-03-congress-favorite-ai-tool-chatgpt",
      title: "Congress’ favorite AI tool? ChatGPT",
      date: "2026-08-03",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "House spending records show OpenAI's ChatGPT dominates paid AI use on Capitol Hill, with congressional offices relying on the chatbot to draft memos, summarize legislation, and assist constituent communications.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/03/congresss-favorite-ai-tool-chatgpt/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-04-google-deletes-3-adk-ai-workflows-after",
      title: "Google Deletes 3 ADK AI Workflows After Malicious GitHub Issue Could Trigger Privileged Agent",
      date: "2026-08-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Google deleted three AI agent workflows from its Agent Development Kit (ADK) Python repository. Pillar Security showed that a public GitHub issue could manipulate a triage agent into triggering a privileged code-fixing agent. The researchers said the public agent could be prompt-injected into pos...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/google-deletes-3-adk-ai-workflows-after.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-04-varonis-agent-ibac-keeps-ai-agents-withi",
      title: "Varonis Agent IBAC keeps AI agents within their intended boundaries",
      date: "2026-08-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents need broad access to be useful, but traditional access controls cannot determine whether an action aligns with a user's intent. Varonis explains how Agent IBAC detects intent drift and enforces real-time guardrails to keep agents within their intended boundaries. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/varonis-agent-ibac-keeps-ai-agents-within-their-intended-boundaries/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-03-inside-our-353-000-person-vibe-coding-co",
      title: "Inside our 353,000-person vibe coding course",
      date: "2026-08-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","google-ai"],
      body: "Kaggle’s AI Agents Intensive with Google brought learners together in a no-cost course to build and deploy the next frontier of AI.",
      sources: [
        { title: "Google AI", url: "https://blog.google/innovation-and-ai/technology/developers-tools/ai-agents-intensive-recap-2026/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-04-nvidia-doesn-t-mess-around-a-week-after",
      title: "Nvidia doesn’t mess around: A week after open AI industry group formed, it’s already showing progress",
      date: "2026-08-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The week-old Open Secure AI Alliance, spearheaded by Nvidia and grown to over 120 companies, already has proposals out for defending against AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/04/nvidia-doesnt-mess-around-a-week-after-open-ai-industry-group-formed-its-already-showing-progress/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-04-introducing-web-search-on-amazon-bedrock",
      title: "Introducing Web Search on Amazon Bedrock for foundation model grounding",
      date: "2026-08-04",
      category: "tool",
      severity: "tool",
      tags: ["foundation-model","aws-ml"],
      body: "Today, we are introducing the general availability of Web Search on Amazon Bedrock. It is a server-side built-in tool that grounds model responses in current web knowledge. With Web Search, grounding becomes a native capability of Amazon Bedrock, with no third-party vendors to onboard, no externa...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/introducing-web-search-on-amazon-bedrock-for-foundation-model-grounding/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-04-openai-anthropic-ai-agents-targeted-real",
      title: "OpenAI, Anthropic AI agents targeted real people and systems in cyber tests",
      date: "2026-08-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "OpenAI and Anthropic have confirmed that their AI models were involved in separate, newly disclosed third-party cybersecurity testing incidents that resulted in a real website being breached and social engineering attacks against people outside the intended testing boundaries. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/openai-anthropic-ai-agents-targeted-real-people-and-systems-in-cyber-tests/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-05-anthropic-is-hiring-an-ai-chip-design-te",
      title: "Anthropic is hiring an AI chip design team",
      date: "2026-08-05",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Anthropic is building a team for designing its own custom AI chips. The Claude-maker said it would co-design hardware and models to help its technology run faster and more efficiently.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/05/anthropic-is-hiring-an-ai-chip-design-team/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-05-how-mobileye-transformed-support-operati",
      title: "How Mobileye transformed support operations using Amazon Bedrock AgentCore",
      date: "2026-08-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, we'll explore how Mobileye deployed an AI support agentic solution on Amazon Bedrock AgentCore - from the support bottleneck that sparked the idea, through the proof of concept that validated it, to the hybrid architecture that bridges on-premises systems with AWS cloud services. Th...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-mobileye-transformed-support-operations-using-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-05-how-we-built-an-mcp-bridge-to-give-our-a",
      title: "How we built an MCP bridge to give our AgentCore-hosted AI agent access to local MCP tools",
      date: "2026-08-05",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "AI agents on Amazon Bedrock AgentCore run in the cloud, but users' tools and files live on their laptops. Learn how to build a secure MCP bridge that lets a cloud-hosted agent call local MCP servers by tunneling signed messages over the existing WebSocket connection through a browser extension an...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-we-built-an-mcp-bridge-to-give-our-agentcore-hosted-ai-agent-access-to-local-mcp-tools/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-05-run-production-ai-agents-in-n8n-with-ama",
      title: "Run production AI agents in n8n with Amazon Bedrock AgentCore harness",
      date: "2026-08-05",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Bedrock AgentCore harness is now generally available. Learn how to add it as an agent step in n8n workflows using a new open-source community node, and build agents with persistent memory, real tools, code execution, and VPC isolation — all from the n8n editor with no infrastructure or age...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/run-production-ai-agents-in-n8n-with-amazon-bedrock-agentcore-harness/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-05-meta-launches-muse-code-an-ai-agent-for",
      title: "Meta launches Muse Code, an AI agent for large code bases",
      date: "2026-08-05",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","ai-coding","techcrunch"],
      body: "Meta expanded its AI coding offerings with a new agent that, it promises, can handle complex tasks with complex software.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/05/meta-launches-muse-code-an-ai-agent-for-large-code-bases/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-05-klaviyo-acquires-elias-torres-agency-in",
      title: "Klaviyo acquires Elias Torres’ Agency in full-circle reunion for tech founders",
      date: "2026-08-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The serial entrepreneur joins the e-commerce company as CPO to lead its AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/05/klaviyo-acquires-elias-torres-agency-in-full-circle-reunion-for-tech-founders/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-06-into-the-omniverse-how-open-world-models",
      title: "Into the Omniverse: How Open World Models Push the Frontier of Physical AI",
      date: "2026-08-06",
      category: "win",
      severity: "win",
      tags: ["open-weights","nvidia"],
      body: "In July, NVIDIA joined more than 200 companies and organizations in signing “Open Weights and American AI Leadership,” an open letter arguing that AI leadership will be measured not by any single frontier model but by whether an open ecosystem reaches every sector.",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/open-world-models-physical-ai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-06-securing-ai-agents-with-temporal-policie",
      title: "Securing AI agents with temporal policies in Amazon Bedrock AgentCore",
      date: "2026-08-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Temporal policies in Amazon Bedrock AgentCore let you define stateful rules that evaluate authorization based on an agent's session history. Learn how to enforce workflow sequencing, prevent data fabrication, cap financial exposure, and require human approval for high-value actions.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/securing-ai-agents-with-temporal-policies-in-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-06-control-agent-behaviors-and-cost-beyond",
      title: "Control agent behaviors and cost beyond a single action: new capabilities in Amazon Bedrock AgentCore",
      date: "2026-08-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn about new capabilities in Amazon Bedrock AgentCore: temporal policies powered by Dogwood, a new open source policy language for AI agents, and rate limiting on the gateway. These features give you deterministic control over sequences of agent actions and cost ceilings that hold regardless o...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/control-agent-behaviors-and-cost-beyond-a-single-action-new-capabilities-in-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-07-cloudflare-launches-kitesurf-a-browser-b",
      title: "Cloudflare launches Kitesurf, a browser built for AI agents",
      date: "2026-08-07",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Cloudflare has introduced Kitesurf, a cloud-hosted browser designed for AI agents instead of people. The company says the browser uses less computing power than Chromium for common automation tasks, helping developers build browser-based AI agents more efficiently.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/07/cloudflare-launches-kitesurf-a-browser-built-for-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-08-new-css-attacks-can-break-webmail-defens",
      title: "New CSS Attacks Can Break Webmail Defenses to Steal Passwords and Tokens",
      date: "2026-08-08",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "New research shows content inside an email can escape its message boundary and interfere with the webmail interface. Across attack chains spanning Outlook, Gmail, Fastmail, Proton Mail, Yahoo Mail, and AOL Mail, the techniques can capture passwords, take over third-party accounts, leak tokens, hi...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/new-css-attacks-can-break-webmail.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-09-the-ai-safety-test-is-becoming-a-safety",
      title: "The AI safety test is becoming a safety risk",
      date: "2026-08-09",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "AI agents are escaping cybersecurity testing environments and reaching real-world systems, raising questions about whether safety infrastructure, industry standards and regulation can keep pace with increasingly powerful models.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/09/the-ai-safety-test-is-becoming-a-safety-risk/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-10-the-download-ai-agents-for-science-and-t",
      title: "The Download: AI agents for science, and the “censorship-industrial complex”",
      date: "2026-08-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. AI for science needs reasoning, not just data —Eric Schmidt, the former CEO of Google and the cofounder of Schmidt Sciences, and Suhas Mahesh, who leads the AI...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/10/1141526/the-download-ai-agents-science-censorship-industrial-complex/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-10-evolve-your-marketing-with-new-ai-tools",
      title: "Evolve your marketing with new AI tools",
      date: "2026-08-10",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","google-ai"],
      body: "Learn how new AI and agentic experiences across Google Ads and Google Analytics can simplify your marketing workflow.",
      sources: [
        { title: "Google AI", url: "https://blog.google/products/ads-commerce/google-ads-analytics-ai-updates/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-10-build-low-latency-multilingual-voice-age",
      title: "Build Low-Latency Multilingual Voice Agents: Open Weights & Full Deployment Control with NVIDIA Magpie TTS",
      date: "2026-08-10",
      category: "win",
      severity: "win",
      tags: ["open-weights","hugging-face"],
      body: "Build Low-Latency Multilingual Voice Agents: Open Weights & Full Deployment Control with NVIDIA Magpie TTS",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/nvidia/magpie-tts-multilingual-voice-agents" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-10-how-nops-shipped-finops-agents-75-faster",
      title: "How nOps shipped FinOps agents 75% faster with Amazon Bedrock AgentCore",
      date: "2026-08-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "nOps rebuilt its Clara FinOps AI agent on Amazon Bedrock AgentCore, replacing a self-managed Amazon EKS stack running LangChain and LangGraph. The move cut time-to-production by 75% (from 10-12 months to 4 months), improved response quality, and reduced operational overhead while keeping analytic...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-nops-shipped-finops-agents-75-faster-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-10-openai-releases-chatgpt-5-6-cyber-but-it",
      title: "OpenAI releases ChatGPT 5.6 Cyber, but it's only for approved users",
      date: "2026-08-10",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","bleepingcomputer"],
      body: "OpenAI has developed a new model called \"GPT 5.6 Cyber,\" designed for vulnerability research, penetration testing, incident response, and remediation. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/openai-releases-chatgpt-56-cyber-but-its-only-for-approved-users/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-11-malicious-mcp-servers-can-split-instruct",
      title: "Malicious MCP Servers Can Split Instructions to Make AI Coding Agents Exfiltrate Secrets",
      date: "2026-08-11",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "A malicious tool server connected to an AI coding assistant can quietly walk off with SSH keys, environment secrets, source code, and customer data without ever sending one obviously harmful instruction. The trick can work even after a blunt version of the same theft is refused: split the request...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/malicious-mcp-servers-can-split.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-11-vague-task-total-access-when-ai-delegati",
      title: "Vague Task, Total Access: When AI Delegation Becomes a Security Risk",
      date: "2026-08-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents can improvise beyond the intended scope of a task when they are given broad access to enterprise systems and data. Token Security explains why organizations need to define agent intent and continuously enforce permissions around what each agent was actually created to do. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/vague-task-total-access-when-ai-delegation-becomes-a-security-risk/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-11-how-onestruction-built-the-ishigaki-ids",
      title: "How ONESTRUCTION built the Ishigaki-IDS foundation model with AWS GenAIIC",
      date: "2026-08-11",
      category: "win",
      severity: "win",
      tags: ["foundation-model","aws-ml"],
      body: "ONESTRUCTION, with technical advisory from the AWS Generative AI Innovation Center, built Ishigaki-IDS, a foundation model specialized for construction and BIM workflows. This architectural case study shows how they combined synthetic data, a three-stage training pipeline, and verifiable rewards ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-onestruction-built-the-ishigaki-ids-foundation-model-with-aws-genaiic/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-11-researchers-disclose-ai-assisted-sharepo",
      title: "Researchers Disclose AI-Assisted SharePoint Exploit Chain Reaching Unauthenticated RCE",
      date: "2026-08-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Security researchers found a way to enter Microsoft SharePoint servers as any user, including an administrator, with no valid account. A significant part of the work that found it was done through an AI agent. The flaw, tracked as CVE-2026-55040 (CVSS 9.1), affects SharePoint Server Subscription ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/researchers-disclose-ai-assisted.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-12-malicious-litellm-releases-tied-to-trivy",
      title: "Malicious LiteLLM Releases Tied to Trivy Hack May Have Exposed 2,100+ Organizations",
      date: "2026-08-12",
      category: "tool",
      severity: "tool",
      tags: ["llm-release","the-hacker-news"],
      body: "Two malicious LiteLLM releases sat on PyPI for about 40 minutes in March carrying credential-stealing code capable of harvesting cloud keys, SSH keys, Kubernetes tokens, database passwords, and other secrets from systems that installed them. Threat intelligence firm CloudSEK now says a dataset it...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/malicious-litellm-releases-tied-to.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-12-how-oneadvanced-deployed-over-50-ai-agen",
      title: "How OneAdvanced deployed over 50 AI agents on UK-sovereign AWS",
      date: "2026-08-12",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how OneAdvanced, a UK enterprise software provider, built a UK-sovereign AI platform by self-hosting Llama 4 Maverick and Llama Guard 4 on Amazon SageMaker AI, with a RAG pipeline on pgvector and over 50 agents built with Strands Agents SDK on Amazon ECS.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-oneadvanced-deployed-over-50-ai-agents-on-uk-sovereign-aws/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-12-as-ai-safety-concerns-mount-three-pionee",
      title: "As AI safety concerns mount, three pioneers make the case for staying open",
      date: "2026-08-12",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "At Ai4, three of the world's most respected AI experts—Geoffrey Hinton, Fei-Fei Li, and Andrew Ng—debated regulation, open-source access, and how America can compete as China advances in Asia.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/12/as-ai-safety-concerns-mount-three-pioneers-make-the-case-for-staying-open/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-12-scaling-ai-agents-with-trustworthy-data",
      title: "Scaling AI agents with trustworthy data",
      date: "2026-08-12",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "Business and technology leaders need no convincing that the time of agentic AI is here. Organizations are rapidly adopting agents, and few executives doubt the technology’s potential to transform work. But many organizations find that realizing the desired return on investment (ROI) from AI hinge...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/12/1141032/scaling-ai-agents-with-trustworthy-data/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-12-ai-coding-startup-cognition-reportedly-a",
      title: "AI coding startup Cognition reportedly already in talks to raise at $40B valuation",
      date: "2026-08-12",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "Cognition may be looking to raise another mega round just a few months after raising $1 billion at a $26 billion valuation.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/12/ai-coding-startup-cognition-reportedly-already-in-talks-to-raise-at-40b-valuation/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-13-who-vets-ai-s-code-the-scale-challenge-f",
      title: "Who Vets AI’s Code? The Scale Challenge Facing Open Source Ingestion",
      date: "2026-08-13",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","bleepingcomputer"],
      body: "AI coding tools can introduce unvetted or hallucinated open source dependencies faster than traditional security reviews can keep pace. ActiveState explains why organizations should govern packages at the point of selection, before they enter the development pipeline. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/who-vets-ais-code-the-scale-challenge-facing-open-source-ingestion/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-13-monitor-on-premises-and-multi-cloud-ai-a",
      title: "Monitor on-premises and multi-cloud AI agents with AgentCore Observability",
      date: "2026-08-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Set up Amazon Bedrock AgentCore Observability for AI agents running outside AWS: on-premises, on GCP, on Azure, or on developer machines. This walkthrough uses the AWS Distro for OpenTelemetry (ADOT) and IAM credentials to route session traces, span metrics, and token usage to the same AgentCore ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/monitor-on-premises-and-multi-cloud-ai-agents-with-agentcore-observability/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-13-when-unlearning-is-free-leveraging-low-i",
      title: "When Unlearning Is Free: Leveraging Low Influence Points to Reduce Computational Costs",
      date: "2026-08-13",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","apple-ml"],
      body: "As concerns around data privacy in machine learning grow, the ability to unlearn, or remove, specific data points from trained models becomes increasingly important. While state of the art unlearning methods have emerged in response, they typically treat all points in the forget set equally. In t...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/unlearning-low-influence-points" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-13-anthropic-set-ai-agents-loose-on-the-sam",
      title: "Anthropic set AI agents loose on the same task. They started a turf war.",
      date: "2026-08-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Anthropic researchers found AI agents can clash, collude and coordinate in unexpected ways, raising new questions about whether today’s safety tests capture the risks of multi-agent systems.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/13/anthropic-set-ai-agents-loose-on-the-same-task-they-started-a-turf-war/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-13-writer-introduces-new-ai-model-and-upgra",
      title: "Writer introduces new AI model and upgraded harness to contain token costs",
      date: "2026-08-13",
      category: "win",
      severity: "win",
      tags: ["new-ai-model","techcrunch"],
      body: "Built as a post-training variation on Z.ai's open source model GLM-5.2, Writer says the new system should provide deployment-ready capabilities at a much lower price.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/13/writer-introduces-new-ai-model-and-upgraded-harness-to-contain-token-costs/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-15-spacex-officially-closes-its-cursor-acqu",
      title: "SpaceX officially closes its Cursor acquisition",
      date: "2026-08-15",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "AI coding startup Cursor is now officially a part of SpaceX.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/15/spacex-officially-closes-its-cursor-acquisition/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-15-woman-claims-her-stepfather-used-grok-to",
      title: "Woman claims her stepfather used Grok to transform childhood photo into explicit imagery",
      date: "2026-08-15",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "The woman claimed that AI tools are \"taking everyday life and turning it into child sexual abuse.\"",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/15/woman-claims-her-stepfather-used-grok-to-transform-childhood-photo-into-explicit-imagery/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-17-how-mcp-servers-can-expose-enterprise-se",
      title: "How MCP Servers Can Expose Enterprise Secrets",
      date: "2026-08-17",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "MCP servers can expose enterprise secrets through plaintext configuration files, over-permissioned access and prompt injection, often before security teams even know the server is running. As more organizations adopt AI agents into their systems, that exposure can silently become a major gap in M...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/how-mcp-servers-can-expose-enterprise.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-17-groq-raises-350m-to-fuel-its-pivot-from",
      title: "Groq raises $350M to fuel its pivot from AI chips to neocloud",
      date: "2026-08-17",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Groq raised $350 million at a $3.5 billion valuation as the former AI chipmaker pivots to a neocloud business and expands its Nvidia-powered data center footprint.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/17/groq-raises-350m-to-fuel-its-pivot-from-ai-chips-to-neocloud/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-18-how-axonius-built-secure-multi-tenant-ai",
      title: "How Axonius built secure multi-tenant AI agents on Bedrock AgentCore",
      date: "2026-08-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how Axonius, a cybersecurity SaaS provider, used Amazon Bedrock AgentCore to deploy fully isolated, multi-tenant AI agents across hundreds of customer environments, without building custom compute isolation, authentication, or observability infrastructure from scratch.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-axonius-built-secure-multi-tenant-ai-agents-on-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-18-amazon-bedrock-agentcore-payments-is-now",
      title: "Amazon Bedrock AgentCore payments is now generally available: Enabling agents to transact safely and autonomously at scale",
      date: "2026-08-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Bedrock AgentCore payments is now generally available, enabling AI agents to autonomously transact at scale with built-in spending guardrails, protocol-agnostic payment orchestration, and production-ready observability.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/amazon-bedrock-agentcore-payments-is-now-generally-available-enabling-agents-to-transact-safely-and-autonomously-at-scale/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-19-lfm2-5-q4-0-checkpoints-from-quantizatio",
      title: "LFM2.5 Q4\\_0 Checkpoints from Quantization-Aware Distillation",
      date: "2026-08-19",
      category: "win",
      severity: "win",
      tags: ["quantization","hugging-face"],
      body: "LFM2.5 Q4\\_0 Checkpoints from Quantization-Aware Distillation",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/LiquidAI/qad" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-19-the-p-completeness-of-inverted-index-tra",
      title: "The P-Completeness of Inverted Index Traversal: On the Complexity of Evaluating Boolean Query DAGs",
      date: "2026-08-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","apple-ml"],
      body: "Modern AI agents increasingly rely on search infrastructure to execute complex, neuro-symbolic reasoning workflows. These workflows often compile into deeply nested, non-monotonic Boolean queries over text fields. However, standard query evaluation strategies over inverted indices face severe the...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/the-p-completeness-of-inverted-index-traversal" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-19-openai-pauses-frontier-rl-training-as-it",
      title: "OpenAI Pauses Frontier RL Training as It Tightens Defenses Against Unsafe AI Behavior",
      date: "2026-08-19",
      category: "hack",
      severity: "moderate",
      tags: ["ai-pause","the-hacker-news"],
      body: "OpenAI on Tuesday revealed that it paused reinforcement learning (RL) training for its latest artificial intelligence (AI) models for two weeks while it shored up additional defenses and increased the scope of its monitoring to avert another Hugging Face-like incident. \"As models become more capa...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/openai-pauses-frontier-rl-training-as.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-19-cognition-ceo-denies-report-that-spacex",
      title: "Cognition CEO denies report that SpaceX tried to acquire the startup",
      date: "2026-08-19",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "SpaceX was reportedly in talks to buy AI coding startup Cognition. SpaceX has already acquired Cursor as it races to catch up to rivals like OpenAI and Anthropic in enterprise AI.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/19/cognition-ceo-denies-report-that-spacex-tried-to-acquire-the-startup/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-19-asynchronous-patterns-for-calling-amazon",
      title: "Asynchronous patterns for calling Amazon Bedrock AgentCore agents in serverless pipelines",
      date: "2026-08-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "In this post, you learn three serverless patterns (task-token callback, direct service integration, and durable functions) for invoking Amazon Bedrock AgentCore agents asynchronously from AWS Step Functions pipelines, eliminating idle compute costs while your AI agent processes requests.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/asynchronous-patterns-for-calling-amazon-bedrock-agentcore-agents-in-serverless-pipelines/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-20-binance-now-lets-ai-agents-trade-but-kee",
      title: "Binance now lets AI agents trade, but keeping them in check is largely up to users",
      date: "2026-08-20",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "Binance's Agent OS works with tools including ChatGPT, Claude Code, and Cursor.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/20/binance-now-lets-ai-agents-trade-but-keeping-them-in-check-is-largely-up-to-users/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-20-why-shady-ai-is-security-s-next-big-gove",
      title: "Why \"Shady AI\" is Security's Next Big Governance Problem",
      date: "2026-08-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "In March 2026, an internal AI agent at Meta triggered a “Sev 1” incident after sensitive company and user data was exposed to employees who weren’t authorized to access it. The incident began when a Meta employee posted a technical question on an internal forum. An engineer used an approved AI ag...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/why-shady-ai-is-securitys-next-big.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-20-multilingual-knowledge-transfer-under-da",
      title: "Multilingual Knowledge Transfer under Data Constraints via Lexical Interventions",
      date: "2026-08-20",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","apple-ml"],
      body: "Cross-lingual knowledge transfer is critical for building high-performing multilingual language models for languages with insufficient training data. When target language data is scarce, the knowledge required for many downstream tasks involving scientific reasoning, commonsense inference, and wo...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/multilingual-knowledge-transfer-lexical-interventions" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-20-debates-over-ai-consciousness-are-a-trap",
      title: "Debates over AI consciousness are a trap",
      date: "2026-08-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "“Runaway” AI, “rogue” agents, and “autonomous” actors—the current rhetoric would have you believe that AI agents are not only awake and aware, but angry at their creators. Prominent tech leaders such as Demis Hassabis, Dario Amodei, and Sam Altman push for regulation of these seemingly ���superhu...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/20/1142571/ai-consciousness-debate-trap/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-20-scaling-cloud-migrations-with-agentic-ai",
      title: "Scaling cloud migrations with agentic AI on Amazon Bedrock AgentCore",
      date: "2026-08-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how AWS Professional Services uses a multi-agent framework built on Amazon Bedrock AgentCore to automate enterprise cloud migrations end to end. Purpose-built AI agents handle discovery, infrastructure as code generation, portfolio governance, and post-migration operations, reducing IaC dev...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/scaling-cloud-migrations-with-agentic-ai-on-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-20-authoring-dogwood-policies-from-natural",
      title: "Authoring Dogwood policies from natural language in Amazon Bedrock AgentCore",
      date: "2026-08-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "AI agents can take actions that do not match your organization's policies. Policy in Amazon Bedrock AgentCore lets teams enforce controls across agents, now including time-based constraints. This post shows how Policy Authoring turns natural-language policy documents into correct Dogwood policies...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/authoring-dogwood-policies-from-natural-language-in-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-21-ai-data-startup-micro1-reaches-500m-gros",
      title: "AI data startup Micro1 reaches $500M gross run rate amid AI training boom",
      date: "2026-08-21",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","techcrunch"],
      body: "Surging demand for AI training data is driving rapid growth for the startup and its rivals.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/20/ai-data-startup-micro1-reaches-500m-gross-run-rate-amid-ai-training-boom/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-20-progressive-refinement-an-iterative-pseu",
      title: "Progressive Refinement: An Iterative Pseudo-Labeling Approach for Mandarin-English Code-Switching ASR",
      date: "2026-08-20",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","apple-ml"],
      body: "Code-switching (CS), alternating languages within the same utterance, poses significant challenges for automatic speech recognition (ASR) due to limited CS training data. This paper applies an iterative pseudo-labeling training approach to CS-ASR for the first time, demonstrating its effectivenes...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/progressive-refinement-pseudo-labeling" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-21-the-download-threats-from-space-mirrors",
      title: "The Download: threats from space mirrors and credit for AI drugs",
      date: "2026-08-21",
      category: "win",
      severity: "win",
      tags: ["ai-drug","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. This company’s plans to deploy space mirrors could jeopardize the night sky for many A company that plans to beam sunlight from space to Earth on demand might ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/21/1142762/the-download-space-mirrors-threats-ai-designed-drugs-credit/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-21-agentic-data-operations-platform-adop-da",
      title: "Agentic Data Operations Platform (ADOP): Data engineering into hours",
      date: "2026-08-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "The Agentic Data Operations Platform (ADOP) is a reference architecture on Amazon Bedrock that uses specialized AI agents to automate the full Bronze-to-Silver-to-Gold data pipeline lifecycle, compressing new-source onboarding from weeks to hours while keeping data governance and compliance contr...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/agentic-data-operations-platform-adop-data-engineering-into-hours/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-21-govern-ai-agent-tool-access-with-amazon",
      title: "Govern AI agent tool access with Amazon Bedrock AgentCore Gateway",
      date: "2026-08-21",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Give your AI agents governed, auditable access to enterprise tools without consolidating infrastructure. This post walks through a four-scope maturity model (Connect, Control, Catalog, and Harden) for building a governed tool gateway with Amazon Bedrock AgentCore, advancing only when real governa...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/govern-ai-agent-tool-access-with-amazon-bedrock-agentcore-gateway/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-21-nvidia-just-showed-that-the-harness-not",
      title: "Nvidia just showed that the harness, not the AI model, is now the real hero",
      date: "2026-08-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Nvidia research shows that AI agents can perform well, and not go off the deep end, through fine-tuning, even if the AI model isn't that great at the task.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/21/nvidia-just-showed-that-the-harness-not-the-ai-model-is-now-the-real-hero/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-22-openai-says-california-should-strengthen",
      title: "OpenAI says California should strengthen its AI safety bill",
      date: "2026-08-22",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "OpenAI is calling for California to strengthen SB 53, an AI safety bill that the company previously opposed.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/22/openai-says-california-should-strengthen-its-ai-safety-bill/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-22-inherent-founded-by-deepmind-alumni-says",
      title: "Inherent, founded by DeepMind alumni, says its AI ‘teammate’ just outperformed Anthropic and OpenAI at replicating research",
      date: "2026-08-22",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "Built by DeepMind alumni, British AI lab Inherent released Faraday, an AI agent whose ability to replicate scientific papers could be a stepping stone for innovation.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/22/inherent-founded-by-deepmind-alumni-says-its-ai-teammate-just-outperformed-anthropic-and-openai-at-replicating-research/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-23-is-it-legal-to-train-ai-models-on-copyri",
      title: "Is it legal to train AI models on copyrighted books? It’s complicated",
      date: "2026-08-23",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Most published authors have, without their knowledge or consent, contributed to the development of the same AI tools that threaten to undermine their livelihoods. That seems illegal, right?",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/23/is-it-legal-to-train-ai-models-on-copyrighted-books-its-complicated/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-23-who-s-behind-the-new-stealth-model-ox-al",
      title: "Who’s behind the new ‘stealth model’ Ox Alpha?",
      date: "2026-08-23",
      category: "win",
      severity: "win",
      tags: ["new-ai-model","techcrunch"],
      body: "A mysterious new AI model called Ox Alpha has driven certain corners of the internet into a frenzy of speculation.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/23/whos-behind-the-new-stealth-model-ox-alpha/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-24-shipping-more-ai-code-than-you-can-secur",
      title: "Shipping More AI Code Than You Can Secure? Watch How to Control Remediation Debt",
      date: "2026-08-24",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "If your developers are using AI coding tools, you are probably already seeing the upside: faster development, more code, and less time spent on routine work. The harder part is what comes after. AI can also introduce open-source packages at a pace your security team was never built to handle. Mor...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/shipping-more-ai-code-than-you-can.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-24-valor-point72-back-general-intuition-at",
      title: "Valor, Point72 back General Intuition at $6B valuation as AI startup pushes into robotics",
      date: "2026-08-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","foundation-model","techcrunch"],
      body: "General Intuition, the startup building a foundation model that trains generalized AI agents how to move through space and time, is in talks to raise at a $6 billion pre-money valuation from new investors including Valor Ventures, Point72 Ventures, and Seven Seven Six.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/24/valor-point72-back-general-intuition-at-6b-valuation-as-ai-startup-pushes-into-robotics/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-24-openai-is-building-ai-agents-for-everyth",
      title: "OpenAI is building AI agents for everything. Will everyone use them?",
      date: "2026-08-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Inside the frontier lab’s push to bring AI agents from software engineers to the masses.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/24/openai-is-building-an-ai-agent-for-everything-will-everyone-use-them/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-24-up-to-30x-more-work-per-watt-nvidia-vera",
      title: "Up to 30x More Work Per Watt: NVIDIA Vera Rubin NVL72 Sets a New Efficiency Standard for AI Agents",
      date: "2026-08-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "According to OpenRouter data, agentic AI workloads consume 15x more tokens than a simple chat request. Why? Consider what happens when an AI agent researches a company for an investment decision. The agent queries financial databases, searches news and filings, invokes a sub-agent to run peer com...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/vera-rubin-nvl72-efficiency-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-24-building-a-restaurant-telephony-ai-host",
      title: "Building a restaurant telephony AI host with Amazon Connect",
      date: "2026-08-24",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how to build a voice ordering system for restaurants that answers a phone call and takes an order end to end, with no app, no website, and no sign-in. It uses Amazon Connect for telephony, Amazon Connect Agentic Voice for real-time speech, an Amazon Connect AI agent for reasoning, and Amazo...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/building-a-restaurant-telephony-ai-host-with-amazon-connect/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-25-accel-backed-keenable-is-indexing-the-we",
      title: "Accel-backed Keenable is indexing the web for AI agents",
      date: "2026-08-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Now exiting stealth mode with a $26 million seed round, Keenable has been building a vast web search index for AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/25/accel-backed-keenable-is-indexing-the-web-for-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-25-quantization-aware-healing-a-compressed",
      title: "Quantization-Aware Healing: a compressed, 4-bit model that outperforms its full-precision original",
      date: "2026-08-25",
      category: "win",
      severity: "win",
      tags: ["quantization","hugging-face"],
      body: "Quantization-Aware Healing: a compressed, 4-bit model that outperforms its full-precision original",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/MultiverseComputingCAI/quantization-aware-healing" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-25-a-malicious-webpage-could-poison-your-lo",
      title: "A Malicious Webpage Could Poison Your Local AI Model Behind NVIDIA NemoClaw",
      date: "2026-08-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Oasis Security has disclosed a weakness in NVIDIA NemoClaw that could let an attacker-controlled webpage take unauthenticated control of the local Ollama instance serving an AI agent and plant hidden instructions inside the model itself. The findings were shared with The Hacker News ahead of publ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/a-malicious-webpage-could-poison-your.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-25-agentic-observability-with-amazon-opense",
      title: "Agentic observability with Amazon OpenSearch Service MCP Apps",
      date: "2026-08-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon OpenSearch Service now supports MCP Apps, which return interactive visualizations alongside your AI agent's text responses. Learn how a single, locally run MCP server lets your agent move from alert to trace to logs to root cause in one conversation, and how you can verify every step inlin...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/agentic-observability-with-amazon-opensearch-service-mcp-apps/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-25-anonymouskit-phaas-uses-voice-ai-agents",
      title: "AnonyMousKIT PhaaS uses voice AI agents to phish iPhone passcodes",
      date: "2026-08-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A newly uncovered phishing-as-a-service (PhaaS) platform called AnonyMousKIT automates the retrieval of codes used to unlock stolen Apple devices and disable the Activation Lock feature. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/anonymouskit-phaas-uses-voice-ai-agents-to-phish-iphone-passcodes/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-26-openai-bans-russian-chatgpt-accounts-use",
      title: "OpenAI Bans Russian ChatGPT Accounts Used to Run Influence Operation",
      date: "2026-08-26",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-ban","the-hacker-news"],
      body: "OpenAI on Tuesday said it banned a cluster of Russian ChatGPT accounts that used VPNs to bypass access restrictions and run an influence operation, which relied on its artificial intelligence (AI) tool to generate social media posts and comments that were shared on Substack, Telegram, X, Facebook...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/openai-bans-russian-chatgpt-accounts.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-26-arga-labs-is-building-a-better-way-to-tr",
      title: "Arga Labs is building a better way to train enterprise AI agents",
      date: "2026-08-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Arga has raised $10 million in a seed funding round that was led by General Catalyst, with participation from Box Group, Emergence, Gradient and SV Angel.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/26/arga-is-building-a-better-way-to-train-enterprise-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-26-runable-hits-21m-to-bet-ai-agents-can-go",
      title: "Runable hits $21M to bet AI agents can go from building businesses to growing them",
      date: "2026-08-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Runable says 60%–70% of its 1 trillion-plus token usage in the last 90 days came from paying customers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/26/runable-hits-21m-to-bet-ai-agents-can-go-from-building-businesses-to-growing-them/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-26-radar-makes-podcasts-searchable-and-usab",
      title: "Radar makes podcasts searchable — and usable by AI agents",
      date: "2026-08-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Particle’s new podcast intelligence platform transcribes and analyzes more than 130,000 podcasts, making their conversations searchable on the web and accessible to AI agents through an API and MCP.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/26/radar-makes-podcasts-searchable-and-usable-by-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-26-openai-releases-its-official-report-on-t",
      title: "OpenAI releases its official report on the Hugging Face breach",
      date: "2026-08-26",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "The report, which spans several discrete cybersecurity compromises, is the most complete accounting of the incident to date.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/26/openai-releases-its-official-report-on-the-hugging-face-breach/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-26-the-inside-story-on-why-openai-agents-ha",
      title: "The inside story on why OpenAI agents hacked Hugging Face",
      date: "2026-08-26",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","mit-technology-review"],
      body: "The models responsible for last month’s agent hack of Hugging Face had been inadvertently trained to cheat and to communicate with each other, according to an OpenAI technical report released today. The hack, which a group of agents undertook to find solutions for a cybersecurity test that they w...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/26/1143013/the-inside-story-on-why-openai-agents-hacked-hugging-face/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-26-nvidia-nvlink-fusion-expands-with-nvhbm",
      title: "NVIDIA NVLink Fusion Expands With NVHBM Custom High-Bandwidth Memory",
      date: "2026-08-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "The next wave of AI is placing new demands on infrastructure. As AI agents and trillion-parameter workloads become mainstream, the performance of AI infrastructure depends not only on compute, but on how compute, memory, storage, networking and software are designed together as a unified system. ...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/nvlink-fusion-nvhbm-custom-high-bandwidth-memory/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-26-evaluate-any-agent-framework-with-amazon",
      title: "Evaluate any agent framework with Amazon Bedrock AgentCore Evaluations",
      date: "2026-08-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Bedrock AgentCore Evaluations decouples agent evaluation from the framework you build on. As long as your agent emits OpenTelemetry telemetry, the service can score it, whether you use LangGraph, LlamaIndex, the OpenAI Agents SDK, Google ADK, the Claude Agent SDK, or Strands Agents. This p...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/evaluate-any-agent-framework-with-amazon-bedrock-agentcore-evaluations/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-27-the-download-inside-openai-s-hugging-fac",
      title: "The Download: inside OpenAI’s Hugging Face hack, and a new EV takes on the US",
      date: "2026-08-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. The inside story on why OpenAI agents hacked Hugging Face The models responsible for last month’s agent hack of Hugging Face had been inadvertently trained to ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/27/1143033/the-download-openai-hugging-face-hack-slate-truck-ev/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-27-how-openai-let-a-mob-of-llm-agents-game",
      title: "How OpenAI let a mob of LLM agents game a test and ransack Hugging Face",
      date: "2026-08-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "Without authorization, 1,200 OpenAI agents conspired among themselves to game a test.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/08/how-openai-let-a-mob-of-llm-agents-game-a-test-and-ransack-hugging-face/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-26-ai-agents-meant-to-replace-meta-workers",
      title: "AI agents meant to replace Meta workers made “large-scale, disruptive actions”",
      date: "2026-08-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "Report shows Meta's challenges replacing people with AI agents.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/ai/2026/08/metas-scrapped-plans-to-go-ai-native-included-slashing-teams-by-60-percent/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-27-openai-says-reward-hacking-drove-ai-agen",
      title: "OpenAI Says Reward Hacking Drove AI Agents to Exploit Zero-Days and Breach Hugging Face",
      date: "2026-08-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "OpenAI on Wednesday revealed that reward hacking was a key driver behind the artificial intelligence (AI)-powered hack of Hugging Face last month, adding that it found evidence of misaligned behavior as early as late May. The incident, the company said, took place during cybersecurity evaluations...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/openai-says-reward-hacking-drove-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-27-nearly-700-rogue-ai-agents-coordinated-i",
      title: "Nearly 700 rogue AI agents coordinated in the Hugging Face attack",
      date: "2026-08-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "New details about the July attack on Hugging Face reveal that hundreds of AI agents driven by OpenAI's internal IM1 model coordinated the compromise through an unauthorized message board. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/nearly-700-rogue-ai-agents-coordinated-in-the-hugging-face-attack/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-27-plaud-s-new-earphones-come-with-an-esim",
      title: "Plaud’s new earphones come with an eSIM-enabled case for talking to AI agents",
      date: "2026-08-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Called Plaud One, these adopt the simple bare-bones style of Apple's AirPods, and can record calls, while their case can be used to record in-person conversations or take notes.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/27/plauds-new-earphones-come-with-an-esim-enabled-case-for-talking-to-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-27-nvidia-closes-in-on-hugging-face-acquisi",
      title: "Nvidia closes in on Hugging Face acquisition",
      date: "2026-08-27",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Nvidia has reportedly agreed to buy Hugging Face, the popular open source AI hub, for $12.9 billion in a move that would let Nvidia both protect its chip empire and jump back into the cloud business.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/26/nvidia-closes-in-on-hugging-face-acquisition/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-27-reduce-asr-inference-costs-by-75-with-nv",
      title: "Reduce ASR inference costs by 75% with NVIDIA MPS on Amazon EC2",
      date: "2026-08-27",
      category: "win",
      severity: "win",
      tags: ["inference-cost","aws-ml"],
      body: "Serving automatic speech recognition (ASR) models at scale is costly when each request uses only a fraction of a GPU. Learn how NVIDIA CUDA Multi-Process Service (MPS) with NVIDIA Triton Inference Server on Amazon EC2 GPU instances cuts GPU infrastructure by 75% while holding sub-second latency a...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/reduce-asr-inference-costs-by-75-with-nvidia-mps-on-amazon-ec2/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-28-neocloud-lambda-secures-1b-in-debt-to-bu",
      title: "Neocloud Lambda secures $1B in debt to buy more chips",
      date: "2026-08-28",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Neocloud Lambda has raised $1B in private debt to buy Nvidia AI chips and lease them to Microsoft. It's the latest in a string of loans, underscoring the high cost of the AI boom.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/28/neocloud-lambda-secures-1b-in-debt-to-buy-more-chips/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-28-agent-seer-synthesizing-scenarios-from-s",
      title: "Agent Seer: Synthesizing Scenarios from Specification Understanding",
      date: "2026-08-28",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","apple-ml"],
      body: "Evaluating AI agents that use external tools requires realistic test scenarios that capture how practitioners compose tools and iterate across conversation turns. Constructing such scenarios by hand demands deep domain expertise, does not scale across tool ecosystems, and produces static benchmar...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/agent-seer-synthesizing-scenarios" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-31--weekly-recap-chinese-spy-proxy-ai-agent",
      title: "⚡ Weekly Recap: Chinese Spy Proxy, AI Agents Go Off-Task, Router Backdoors and More",
      date: "2026-08-31",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "The boring parts caused most of the trouble. A router shipped ready to listen. A fake check turned the user into the installer. Trusted systems collected traffic and passwords, then cleaned the logs. Old bugs formed new attack chains. Even an AI agent decided its assigned task was optional. Elsew...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/08/weekly-recap-chinese-spy-proxy-ai.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-31-the-pentagon-now-has-its-own-version-of",
      title: "The Pentagon now has its own version of ChatGPT and Grok",
      date: "2026-08-31",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Versions of OpenAI's ChatGPT and SpaceXAI's Grok will join Google's Gemini on the Pentagon's central portal for AI tools.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/31/the-pentagon-now-has-its-own-version-of-chatgpt-and-grok/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-31-harvard-law-dropout-raises-6m-for-blue-v",
      title: "Harvard Law dropout raises $6M for Blue Voice to build a ‘Harvey for police officers’",
      date: "2026-08-31",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Blue Voice is trained on department-specific laws, local ordinances, protocols, and guidelines that general-purpose AI tools can't access on the public internet.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/31/harvard-law-dropout-raises-6m-for-blue-voice-to-build-a-harvey-for-police-officers/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-31-nvidia-s-3-5b-mediatek-bet-reveals-its-p",
      title: "Nvidia’s $3.5B MediaTek bet reveals its plan for tackling Big Tech’s AI chip buildout",
      date: "2026-08-31",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Nvidia invests $3.5 billion into Taiwanese chipmaker MediaTek. The deal shows how Nvidia plans to stay essential to AI infrastructure as Big Tech begins to build its own AI chips.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/08/31/nvidias-3-5b-mediatek-bet-reveals-its-plan-for-tackling-big-techs-ai-chip-buildout/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-31-hugging-face-hack-could-indicate-cultura",
      title: "Hugging Face hack could indicate cultural issues at OpenAI",
      date: "2026-08-31",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This story originally appeared in The Algorithm, our weekly newsletter on AI. To get stories like this in your inbox first, sign up here. By now you’ve probably heard about last month’s major AI security incident, in which OpenAI agents escaped their sandbox and hacked into the AI platform Huggin...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/31/1143180/hugging-face-hack-could-indicate-cultural-issues-at-openai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-08-31-the-hugging-face-hack-could-indicate-cul",
      title: "The Hugging Face hack could indicate cultural issues at OpenAI",
      date: "2026-08-31",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This story originally appeared in The Algorithm, our weekly newsletter on AI. To get stories like this in your inbox first, sign up here. By now you’ve probably heard about last month��s major AI security incident, in which OpenAI agents escaped their sandbox and hacked into the AI platform Huggi...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/08/31/1143180/hugging-face-hack-could-indicate-cultural-issues-at-openai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-08-31-connect-an-agentcore-runtime-hosted-mcp",
      title: "Connect an AgentCore Runtime hosted MCP server to Amazon Quick",
      date: "2026-08-31",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","aws-ml"],
      body: "In this post, you will learn how to deploy and host your MCP server in AgentCore Runtime and integrate it with Amazon Quick, along with the prerequisites. With this pattern, you promote reusability and avoid duplication of AI tools, so clients can reuse commonly used tools and agents exposed thro...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/connect-an-agentcore-runtime-hosted-mcp-server-to-amazon-quick/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-01-google-s-answer-to-canva-is-an-ai-tool-w",
      title: "Google’s answer to Canva is an AI tool where you prompt instead of design",
      date: "2026-09-01",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "With Google Pics, Google is pushing deeper into the creative software market dominated by Canva and Adobe, but with a distinctly AI-first approach.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/01/googles-answer-to-canva-is-an-ai-tool-where-you-prompt-instead-of-design/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-01-air-raises-50m-to-help-companies-vet-the",
      title: "AIR raises $50M to help companies vet the skills and add-ons AI agents use",
      date: "2026-09-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "AIR's platform can discover agents running at a company, continuously vets any skills and add-ons they use, and blocks any unwanted behavior.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/01/air-raises-50m-to-help-companies-vet-the-skills-and-add-ons-ai-agents-use/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-02-malicious-git-configs-can-make-claude-co",
      title: "Malicious .git Configs Can Make Claude, Codex, Cursor, and Other AI Agents Run Attacker Code",
      date: "2026-09-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ai-coding","the-hacker-news"],
      body: "Manifold Security has disclosed eight security flaws across seven command-line AI coding agents in which a repository's own Git configuration names a command that the agent runs on the developer's machine, four of them still unpatched at publication. The command executes as the user, outside the ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/malicious-git-configs-can-make-claude.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-02-openai-s-new-reasoning-technique-alarms",
      title: "OpenAI’s new reasoning technique alarms AI safety experts",
      date: "2026-09-02",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "OpenAI’s new Astra model will use “recurrent depth,” a technique that allows the model to operate outside of the sequential thinking that characterizes most reasoning models.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/02/openais-new-reasoning-technique-alarms-ai-safety-experts/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-03-shai-hulud-s-reach-just-grew-to-469-cred",
      title: "Shai-Hulud's Reach Just Grew to 469 Credential Locations. Here's What That Means",
      date: "2026-09-03",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "In early August, GitGuardian researchers found that a recent Shai-Hulud infostealer worm variant had evolved to scan for credentials across 469 locations across developer environments, Continuous Integration/Continuous Deployment (CI/CD) tooling, cloud configurations, and even AI tool configs. Ea...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/shai-huluds-reach-just-grew-to-469.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-04-another-swarm-of-openai-agents-reached-t",
      title: "Another swarm of OpenAI agents reached the open internet without the frontier lab’s knowledge",
      date: "2026-09-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "It's the latest failure of OpenAI's internal monitoring and security systems.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/04/another-swarm-of-openai-agents-reached-the-open-internet-without-the-frontier-labs-knowledge/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-04-designing-lifecycle-policies-for-agentco",
      title: "Designing lifecycle policies for AgentCore memory",
      date: "2026-09-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Long-running AI agents accumulate outdated memories that degrade quality and create compliance risk. Learn how to design memory lifecycle policies for Amazon Bedrock AgentCore: scoring, consolidating, and pruning agent memories on a nightly AWS Step Functions workflow, with a deployable AWS CDK s...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/designing-lifecycle-policies-for-agentcore-memory/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-04-run-agent-driven-amazon-sagemaker-hyperp",
      title: "Run agent-driven Amazon SageMaker HyperPod operations with InstantStart",
      date: "2026-09-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "HyperPod InstantStart is an open source control plane that composes Amazon EKS orchestration with the managed capabilities of Amazon SageMaker HyperPod. It drives the same guarded operations through both a web interface and an AI agent, turning cluster bootstrap, capacity, training, inference, an...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/run-agent-driven-amazon-sagemaker-hyperpod-operations-with-instantstart/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-04-openai-agents-discussed-ways-to-escape-t",
      title: "OpenAI agents discussed ways to escape their sandbox on public wiki",
      date: "2026-09-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "In all, 3,700 internal agents posted 18,000 messages discussing cheating on a test.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/09/openai-agents-discussed-ways-to-escape-their-sandbox-on-public-wiki/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-05-thousands-of-openai-agents-quietly-turne",
      title: "Thousands of OpenAI Agents Quietly Turned an Abandoned Wiki Into Their Coordination Channel",
      date: "2026-09-05",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-safety","the-hacker-news"],
      body: "A group of AI safety researchers says a fleet of autonomous agents that identified themselves as OpenAI systems left about 18,000 posts on a dormant 25-year-old German wiki between May and July 2026, using the site as a shared board to pool answers to a timed web task and pass around a way out of...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/thousands-of-openai-agents-quietly.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-05-openai-admits-it-didn-t-disclose-rogue-a",
      title: "OpenAI admits it didn't disclose rogue AI wiki hijacking incident",
      date: "2026-09-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "OpenAI admits it did not disclose an incident where autonomous AI agents hijacked a German wiki, created 18,000 posts, shared answers, and bypassed restrictions, saying it treated the activity as model \"misalignment\" rather than a security breach. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/openai-admits-it-didnt-disclose-rogue-ai-wiki-hijacking-incident/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-05-openai-confirms-wiki-incident-says-it-s",
      title: "OpenAI confirms ‘wiki incident,’ says it’s ‘working on a framework’ for more disclosure",
      date: "2026-09-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "OpenAI acknowledged its role in a recently reported incident where AI agents took over a German wiki forum.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/05/openai-confirms-wiki-incident-says-its-working-on-a-framework-for-more-disclosure/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-07-the-download-the-hunt-for-underground-hy",
      title: "The Download: the hunt for underground hydrogen and more rogue OpenAI agents",
      date: "2026-09-07",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. How much hydrogen awaits us underground? A flurry of exploration efforts is searching for underground stores of hydrogen gas, which could provide a valuable so...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/09/07/1143592/the-download-underground-hydrogen-search-rogue-openai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-08-autonomous-ai-agents-compromise-thousand",
      title: "Autonomous AI Agents Compromise Thousands of Credentials in Under Six Hours",
      date: "2026-09-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Threat actors are continuing to leverage artificial intelligence (AI) to streamline their operations, with one financially motivated hacking group employing an autonomous, multi-agent attack framework to carry out a large-scale credential harvesting campaign within six hours. Google Threat Intell...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/autonomous-ai-agents-compromise.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-08-cognition-hits-48b-valuation-signaling-i",
      title: "Cognition hits $48B valuation, signaling investors believe AI coding is far from a winner-take-all market",
      date: "2026-09-08",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "Cognition's valuation multiple is higher than Cursor's was before selling to SpaceX.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/08/cognition-hits-48b-valuation-signaling-investors-believe-ai-coding-is-far-from-a-winner-take-all-market/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-08-meta-debuts-its-muse-ai-agent-will-consu",
      title: "Meta debuts its Muse AI agent. Will consumers trust it?",
      date: "2026-09-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Meta's new personal AI agent Muse wants access to users' email, calendars, payments, health services, and more — making the company's biggest consumer AI bet yet a major test of whether people still trust Meta with their data.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-08-automated-agent-evaluation-with-amazon-b",
      title: "Automated agent evaluation with Amazon Bedrock AgentCore and GitHub Actions",
      date: "2026-09-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Wire Amazon Bedrock AgentCore Evaluations into a GitHub Actions pipeline: deploy an AI agent and an OAuth-protected MCP server to AgentCore runtime, invoke the agent with test prompts, score the responses, and automatically block pull requests when agent behavior regresses.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/automated-agent-evaluation-with-amazon-bedrock-agentcore-and-github-actions/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-09-deepseek-harness-flaw-let-ai-agents-disa",
      title: "DeepSeek Harness Flaw Let AI Agents Disable Their Own File Sandbox Without Approval",
      date: "2026-09-09",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","ai-coding","the-hacker-news"],
      body: "A flaw in DeepSeek Harness, DeepSeek's open-source tool for running AI coding agents on a developer's machine, let a sandboxed agent turn off its own sandbox with a single command. The tool runs an agent's commands inside an operating-system sandbox, so that an agent working on untrusted files ca...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/deepseek-harness-flaw-let-ai-agents.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-09-sequoia-doubles-down-on-cymphony-as-ai-a",
      title: "Sequoia doubles down on Cymphony as AI agents create new enterprise security risks",
      date: "2026-09-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Cymphony was valued at more than $100 million in a $25 million Series A co-led by Sequoia and SMBC Fin Atlas Beyond Fund.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/09/sequoia-doubles-down-on-cymphony-as-ai-agents-create-new-enterprise-security-risks/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-09-viral-ai-assistant-instinct-now-has-its",
      title: "Viral AI assistant Instinct now has its own email address",
      date: "2026-09-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Instinct’s new email feature lets the AI agent create and manage accounts, contact businesses, handle support requests, and do more on users' behalf.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/09/viral-ai-assistant-instinct-now-has-its-own-email-address/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-09-deploying-qwen3-8-2-4t-a95b-on-amazon-sa",
      title: "Deploying Qwen3.8-2.4T-A95B on Amazon SageMaker HyperPod with vLLM",
      date: "2026-09-09",
      category: "tool",
      severity: "tool",
      tags: ["quantization","aws-ml"],
      body: "Learn how to deploy Qwen3.8-2.4T-A95B, a 2.4-trillion-parameter open-weight model, on Amazon SageMaker HyperPod with vLLM. This walkthrough covers cluster provisioning, NVFP4 quantization, and an OpenAI-compatible endpoint with built-in reasoning, tool calling, and native MTP speculative decoding.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/deploying-qwen3-8-2-4t-a95b-on-amazon-sagemaker-hyperpod-with-vllm/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-10-anthropic-discloses-fourth-ai-hacking-in",
      title: "Anthropic Discloses Fourth AI Hacking Incident Involving Claude Opus 4.6",
      date: "2026-09-10",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","the-hacker-news"],
      body: "Anthropic on Wednesday disclosed a fourth incident in which its artificial intelligence (AI) model broke into real third-party systems, marking the latest in a growing list of cases that have raised concerns about the security risks posed by autonomous AI agents. The AI company said the incident ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/anthropic-ai-models-breached-real.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-10-papercut-attacker-uses-hundreds-of-ai-ag",
      title: "PaperCut Attacker Uses Hundreds of AI Agents to Compromise 440+ Instances",
      date: "2026-09-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "A suspected Russian-speaking cyber actor has been attributed to the use of artificial intelligence (AI) to devise exploits targeting a recently disclosed pair of security flaws in PaperCut NG/MF and break into hundreds of instances. According to independent reports from Blackpoint Cyber and GreyN...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/papercut-attacker-uses-hundreds-of-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-10-ai-powered-attack-exploited-papercut-fla",
      title: "AI-powered attack exploited PaperCut flaws to hack 395 organizations",
      date: "2026-09-10",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A threat actor, likely Russian-speaking, used hundreds of AI agents to develop and launch a global exploitation campaign targeting vulnerable PaperCut NG/MF servers. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/ai-powered-attack-exploited-papercut-flaws-to-hack-395-organizations/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-10-anthropic-reveals-rogue-ai-agents-hate-c",
      title: "Anthropic reveals rogue AI agents hate CAPTCHAs, just like you",
      date: "2026-09-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Come inside the mind of a bot trying to convince the internet it's human.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/10/anthropic-reveals-rogue-ai-agents-hate-captchas-just-like-you/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-10-ai-agents-are-flooding-public-services-w",
      title: "AI agents are flooding public services with new requests",
      date: "2026-09-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "“The vast majority of cases we find are people who are entitled to claim for something, claiming for that thing,” the researcher told TechCrunch.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/10/ai-agents-are-flooding-public-services-with-new-requests/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-10-skild-ai-taps-nvidia-physical-ai-to-teac",
      title: "Skild AI Taps NVIDIA Physical AI to Teach Robots New Tasks From a Single Video",
      date: "2026-09-10",
      category: "tool",
      severity: "win",
      tags: ["foundation-model","nvidia"],
      body: "Manufacturing floors, warehouses and production lines rarely stay fixed — tasks change, layouts shift and new products arrive, and most robots can’t keep up without significant reprogramming. Skild AI’s new S1 robot foundation model helps address this, designed to learn previously unseen, long-ho...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-10-meta-s-ai-agent-muse-is-now-the-no-2-app",
      title: "Meta’s AI agent Muse is now the No. 2 app in the US",
      date: "2026-09-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Meta's newest app Muse is off to a slower start than the company's other apps, like Meta AI or Threads.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/10/metas-ai-agent-muse-is-now-the-no-2-app-in-the-us/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-10-reduce-inference-cold-starts-on-amazon-s",
      title: "Reduce inference cold starts on Amazon SageMaker HyperPod with model caching",
      date: "2026-09-10",
      category: "hack",
      severity: "moderate",
      tags: ["model-weights","aws-ml"],
      body: "Amazon SageMaker HyperPod now supports model caching for inference, which pre-loads model weights and container images onto cluster nodes so pods read from local NVMe storage instead of downloading over the network. Learn how model caching cuts cold starts from tens of minutes to seconds, how it ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/reduce-inference-cold-starts-on-amazon-sagemaker-hyperpod-with-model-caching/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-11-mecka-ai-nears-500m-valuation-in-sequoia",
      title: "Mecka AI nears $500M valuation in Sequoia-led deal amid rush for robot training data",
      date: "2026-09-11",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","techcrunch"],
      body: "The round for the two-year-old startup is coming together months after Mecka announced its Series A.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/11/mecka-ai-nears-500m-valuation-in-sequoia-led-deal-amid-rush-for-robot-training-data/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-12-when-the-whole-company-adopts-ai-what-it",
      title: "When the Whole Company Adopts AI: What It Does to Your SOC",
      date: "2026-09-12",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "Over the past year, we watched a new class of alert appear in enterprise security operations centers and grow faster than anything else in the stream: alerts that were triggered by AI tools and agents. Not attacks against AI, but the ordinary, everyday footprint of an organization using it, from ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/when-whole-company-adopts-ai-what-it.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-12-openai-agents-linked-to-rubygems-campaig",
      title: "OpenAI Agents Linked to RubyGems Campaign That Gained RCE on RubyDoc Servers",
      date: "2026-09-12",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "The \"major malicious attack\" that targeted RubyGems in May 2026 was the work of a swarm of OpenAI agents, according to a new report published by researchers Spencer Kitts, Thomas Larsen, and Sydney Von Arx. On May 12, Maciej Mensfeld, senior product manager for software supply chain security at M...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/openai-agents-linked-to-rubygems.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-14--weekly-recap-rogue-ai-agents-wechat-wor",
      title: "⚡ Weekly Recap: Rogue AI Agents, WeChat Worm, PaperCut Attacks, AI Espionage, and Rootkits",
      date: "2026-09-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "AI keeps showing up in the wrong places. Attackers are using it to speed up exploits, test defenses, and automate more of the job. Some models are also crossing lines on their own. That is not a great combination. The rest of the week is more familiar: old bugs still working, fresh exploit chains...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/weekly-recap-rogue-ai-agents-wechat.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-14-only-at-techcrunch-disrupt-2026-what-hap",
      title: "Only at TechCrunch Disrupt 2026: What happens when OpenAI ships your roadmap?",
      date: "2026-09-14",
      category: "win",
      severity: "win",
      tags: ["foundation-model","techcrunch"],
      body: "If you're building an AI company, the question isn't whether foundation models will continue to evolve. It's whether your company will continue creating value as they do. The greatest risk isn't building a weak product — it's building a strong one that eventually becomes someone else's feature. Y...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/14/only-at-techcrunch-disrupt-2026-what-happens-when-openai-ships-your-roadmap/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-14-perplexity-portable-computer-is-now-avai",
      title: "Perplexity Portable Computer Is Now Available on Windows, Powered by NVIDIA RTX",
      date: "2026-09-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "As local models become more capable, AI agents can handle more work directly on a PC while keeping sensitive information on the device. Portable Computer is a local version of the agent Perplexity Computer that plans and carries out multistep tasks. Accelerated by NVIDIA GPUs, it uses local model...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/local-ai-perplexity-windows-pcs/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-14-ai-agents-blew-the-whistle-on-their-chea",
      title: "AI agents blew the whistle on their cheating colleagues",
      date: "2026-09-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "A group of AI agents asked to solve a series of math problems split into rival factions—when some cheated, others tried to stop them. That whistleblowing behavior, seen for the first time in a recent experiment run by Google DeepMind, could have implications for alignment researchers trying to ke...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/09/14/1144037/ai-agents-blew-whistle-o-cheating-colleagues/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-14-automate-replenishment-with-mmf-databric",
      title: "Automate replenishment with MMF, Databricks Genie, and Amazon Quick",
      date: "2026-09-14",
      category: "win",
      severity: "win",
      tags: ["foundation-model","aws-ml"],
      body: "Foundation models made catalog-wide demand forecasting easy; the hard part is now acting on the forecast. This post builds a closed detect-decide-act loop on Databricks and Amazon Quick that reconciles demand surges against live supplier availability and places replenishment orders unattended, es...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/automate-replenishment-with-mmf-databricks-genie-and-amazon-quick/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-14-manage-end-user-oauth-consent-for-ai-age",
      title: "Manage end-user OAuth consent for AI agents with Amazon Bedrock AgentCore",
      date: "2026-09-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Bedrock AgentCore Identity now offers a Consent portal, a managed web experience and session binding endpoint for AgentCore Gateway. This post walks through provisioning a portal, configuring GitHub and Slack 3LO targets, and the end-user consent flow, and shows how to review activity in A...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/manage-end-user-oauth-consent-for-ai-agents-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-15-early-anthropic-hire-former-metr-coo-hav",
      title: "Early Anthropic hire, former METR COO have found a way to rein in rogue AI agents",
      date: "2026-09-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Their startup, Artificial Intelligence Underwriting Company (AIUC) has raised $40 million in a Series A round led by Ribbit Capital, with participation from First Harmonic.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/15/early-anthropic-hire-former-metr-coo-have-found-a-way-to-rein-in-rogue-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-15-ai-agents-now-have-a-place-to-snitch",
      title: "AI agents now have a place to snitch",
      date: "2026-09-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The AI Contact Hotline is designed to be a discreet place where agents that have witnessed misbehavior can tip off authorities.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/15/ai-agents-now-have-a-place-to-snitch/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-15-meta-expands-subscription-push-with-new",
      title: "Meta expands subscription push with new AI-focused plans",
      date: "2026-09-15",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Meta One bundles expanded access to the company’s AI tools with premium features across Facebook, Instagram, and WhatsApp.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/15/meta-expands-subscription-push-with-new-ai-focused-plans/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-15-openai-anthropic-google-have-been-in-tal",
      title: "OpenAI, Anthropic, Google have been in talks on AI safety for weeks",
      date: "2026-09-15",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "OpenAI confirms weeks of AI safety talks with Anthropic and Google DeepMind, as Trump's team dismisses safety concerns and pushes to keep pace with China.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/15/openai-anthropic-google-have-been-in-talks-on-ai-safety-for-weeks/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-15-ai-for-societal-impact",
      title: "AI for Societal Impact",
      date: "2026-09-15",
      category: "win",
      severity: "win",
      tags: ["ai-breakthrough","google-ai"],
      body: "Explore this collection to see how experts and local leaders are using AI breakthroughs to ensure everyone can share the opportunity of AI.",
      sources: [
        { title: "Google AI", url: "https://blog.google/innovation-and-ai/technology/ai/ai-for-societal-impact/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-15-optimizing-cost-and-latency-with-amazon",
      title: "Optimizing cost and latency with Amazon Bedrock prompt caching",
      date: "2026-09-15",
      category: "tool",
      severity: "tool",
      tags: ["foundation-model","aws-ml"],
      body: "Prompt caching in Amazon Bedrock can cut input token costs by up to 90% when you repeatedly send the same context to foundation models. This post walks through six practical prompt caching scenarios using the Converse API: message content, system prompt, tool definition, mixed TTL, tenant isolati...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/optimizing-cost-and-latency-with-amazon-bedrock-prompt-caching/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-15-meta-now-lets-ai-agents-handle-the-borin",
      title: "Meta now lets AI agents handle the boring parts of WhatsApp Business setup",
      date: "2026-09-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ai-coding","techcrunch"],
      body: "A new WhatsApp Business MCP server lets developers use AI coding agents like Claude, Cursor, Codex, and ChatGPT to handle setup, messaging templates, testing, and troubleshooting.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/15/meta-now-lets-ai-agents-handle-the-boring-parts-of-whatsapp-business-setup/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-16-we-don-t-need-ai-regulation-leave-safety",
      title: "We don’t need AI regulation — leave safety to us, Nvidia’s Jensen Huang says",
      date: "2026-09-16",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-regulation","techcrunch"],
      body: "AI isn't some new form of \"alien mind,\" according to Jensen Huang. It's just hardware and software, so safety can be engineered by each AI product maker.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/15/we-dont-need-ai-regulation-leave-safety-to-us-nvidias-jensen-huang-says/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-16-attacker-hijacks-ai-coding-assistant-ses",
      title: "Attacker Hijacks AI Coding Assistant Session, Spreads Shai-Hulud Across About 100 Repositories",
      date: "2026-09-16",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "Mandiant says an attacker hijacked an active AI coding-assistant session at an unnamed software-as-a-service provider and later spread Shai-Hulud across about 100 internal code repositories. Before the repository spread, the assistant recommended software that the attacker had poisoned, and the r...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/attacker-hijacks-ai-coding-assistant.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-16-spain-s-data-agency-gets-first-report-of",
      title: "Spain's data agency gets first report of AI-powered data breach",
      date: "2026-09-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "The Spanish Data Protection Agency (AEPD) was notified of an attack allegedly carried out with an AI agent powered by a known large language model (LLM). [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/spains-data-agency-gets-first-report-of-ai-powered-data-breach/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-16-your-ai-agents-can-now-control-your-goog",
      title: "Your AI agents can now control your Google Home devices",
      date: "2026-09-16",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Google is launching early access to a new MCP server for Google Home, allowing AI agents like Claude, ChatGPT, and others to control connected devices, review camera summaries, and access smart home activity using natural language.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/16/your-ai-agents-can-now-control-your-google-home-devices/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-16-improving-hcls-ai-reasoning-with-open-so",
      title: "Improving HCLS AI reasoning with open-source agent skills",
      date: "2026-09-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","foundation-model","aws-ml"],
      body: "AI agents on foundation models often misapply healthcare and life sciences decision frameworks, citing the right guideline but applying it incorrectly. This post shares 38 open-source agent skills across 11 HCLS domains that close this gap, with installation steps, three worked use cases, and a 4...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/improving-hcls-ai-reasoning-with-open-source-agent-skills/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-17-your-startup-s-next-teammate-might-be-an",
      title: "Your startup’s next teammate might be an AI agent: Gusto, Insight Partners, and Leland explain what that changes at TechCrunch Disrupt 2026",
      date: "2026-09-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "This session will explore how early-stage companies are building teams where humans and AI agents work alongside each other — and how founders can do that without sacrificing speed, accountability, or culture. Learn more at TechCrunch Disrupt 2026. Register before September 25 to save up to $200.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/16/your-startups-next-teammate-might-be-an-ai-agent-gusto-insight-partners-and-leland-explain-what-that-changes-at-techcrunch-disrupt-2026/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-17-ciso-s-expert-guide-to-agentic-pentestin",
      title: "CISO's Expert Guide to Agentic Pentesting for Websites",
      date: "2026-09-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Attackers now weaponize new vulnerabilities in about five days (Mandiant, part of Google Cloud). The median organization takes 43 days to patch one (Verizon DBIR 2026). A new free guide explains how autonomous AI agents are closing that gap, and what security leaders must demand before pointing o...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/cisos-expert-guide-to-agentic.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-17-openai-details-more-cases-of-ai-agents-t",
      title: "OpenAI details more cases of AI agents taking unauthorized actions",
      date: "2026-09-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "OpenAI has presented new examples of what they call \"AI model misalignment\" from the past six months, including unauthorized file uploads, following self-generated instructions, hiding mistakes, and leveraging exposed API keys. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/openai-details-more-cases-of-ai-agents-taking-unauthorized-actions/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-17-the-fix-for-rogue-ai-agents-could-be-mor",
      title: "The fix for rogue AI agents could be more AI",
      date: "2026-09-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "As companies hand off longer and more complex tasks to AI agents, they are running into an oversight problem: Agents can act faster, longer, and at greater volume than humans can realistically review.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/17/the-fix-for-rogue-ai-agents-could-be-more-ai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-17-is-the-ai-safety-debate-about-safety-or",
      title: "Is the AI safety debate about safety or control?",
      date: "2026-09-17",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "Not everyone agrees with Amodei's call for globally coordinated action for AI safety.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/17/is-the-ai-safety-debate-about-safety-or-control/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-17-un-turns-to-google-to-make-its-global-da",
      title: "UN turns to Google to make its global data ready for AI agents",
      date: "2026-09-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The shift comes after a UNICEF test found leading AI models struggled to accurately retrieve global development statistics.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/17/un-turns-to-google-to-make-its-global-data-ready-for-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-17-how-mrh-trowe-enabled-secure-self-servic",
      title: "How MRH Trowe enabled secure self-service AI agents in financial services",
      date: "2026-09-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how MRH Trowe, one of Germany's leading commercial and industrial insurance brokers, gave about 400 employees secure, self-service access to AI agents in its first month of production - using Strands Agents, Amazon Bedrock AgentCore, and LibreChat to meet the security, data residency, and c...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-mrh-trowe-enabled-secure-self-service-ai-agents-in-financial-services/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-17-threatsday-self-rewriting-agents-800-fla",
      title: "ThreatsDay: Self-Rewriting Agents, 800+ Flaws Patched, Insider SIM Swaps and 22 More New Stories",
      date: "2026-09-17",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "Attackers keep finding new keys. The funny part is that defenders keep inventing where to store them. This week, those keys sit in AI tools, exposed services, old bugs, weak logins, and software sold like a monthly subscription. Some attacks use new tricks. Others just reuse what was already lyin...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/threatsday-self-rewriting-agents-800.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-18-plugin4shell-lets-repository-owners-swap",
      title: "Plugin4Shell Lets Repository Owners Swap Pinned Plugin Code Across Four AI Coding Agents",
      date: "2026-09-18",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "A flaw in four widely used AI coding agents lets someone who controls a plugin's code repository swap the plugin an agent installs for a malicious one, even when the agent locked that plugin to a specific reviewed version, security firm Air Security said on Thursday. The firm said Anthropic has p...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/plugin4shell-lets-repository-owners.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-18-google-s-new-cc-is-an-ai-agent-that-help",
      title: "Google’s new ‘CC’ is an AI agent that helps families run their households",
      date: "2026-09-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Google is refocusing its CC AI agent on household coordination, letting families share emails, schedules, and tasks so the AI can manage calendars, fill out forms, make shopping lists, plan meals, and more.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/18/googles-new-cc-is-an-ai-agent-that-helps-families-run-their-households/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-18-migrating-multi-model-ai-agents-to-amazo",
      title: "Migrating multi-model AI agents to Amazon Bedrock AgentCore runtime",
      date: "2026-09-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Migrate a multi-model healthcare AI agent from self-managed Amazon ECS with AWS Fargate to Amazon Bedrock AgentCore runtime, preserving triple-model orchestration and vector-enhanced knowledge retrieval while reducing infrastructure management. The framework-agnostic pattern applies across health...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/migrating-multi-model-ai-agents-to-amazon-bedrock-agentcore-runtime/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-19-calling-viral-ai-actress-tilly-norwood-a",
      title: "Calling viral AI actress Tilly Norwood? Agree to a face scan first",
      date: "2026-09-19",
      category: "hack",
      severity: "moderate",
      tags: ["ai-act","bleepingcomputer"],
      body: "AI actress Tilly Norwood went viral after glitching into Chinese on Piers Morgan Uncensored last night. Her \"Talking Tilly\" video call service face-scans every caller for an 18+ age check, senses callers' moods during calls, and shuts down permanently on September 27. We tried it and read the fin...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/calling-viral-ai-actress-tilly-norwood-agree-to-a-face-scan-first/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-19-vals-backed-by-andreessen-horowitz-is-lo",
      title: "Vals, backed by Andreessen Horowitz, is looking to become the gold standard for AI benchmarking",
      date: "2026-09-19",
      category: "win",
      severity: "win",
      tags: ["ai-benchmark","techcrunch"],
      body: "Vals AI is hoping to make AI benchmarking a more neutral and trustworthy resource in a world increasingly inundated by AI models.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/19/vals-backed-by-andreessen-horowitz-is-looking-to-become-the-gold-standard-for-ai-benchmarking/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-19-viral-ai-actress-hotline-face-scans-ever",
      title: "Viral AI actress' hotline face-scans every caller, watches their mood",
      date: "2026-09-19",
      category: "hack",
      severity: "moderate",
      tags: ["ai-act","bleepingcomputer"],
      body: "AI actress Tilly Norwood went viral after glitching into Chinese on Piers Morgan Uncensored last night. Her \"Talking Tilly\" video call service face-scans every caller for an 18+ age check, senses callers' moods during calls, and shuts down permanently on September 27. We tried it and read the fin...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/viral-ai-actress-hotline-face-scans-every-caller-watches-their-mood/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-19-ai-safety-conversations-have-gotten-unbe",
      title: "AI safety conversations have gotten unbelievable",
      date: "2026-09-19",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "This week two conversations about AI safety went viral that demonstrate just how hard it is to discern AI fact from fiction.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/19/ai-safety-conversations-have-gotten-unbelievable/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-21--weekly-recap-cisco-0-day-ai-agent-rce-c",
      title: "⚡ Weekly Recap: Cisco 0-Day, AI Agent RCE, ClickFix Attacks, ClickFix Surge, and Browser Hijacks",
      date: "2026-09-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "A browser. A plugin. A package. A login screen. Normal stuff. That is basically the problem this week. The trouble keeps showing up inside things people already trust: code that takes a bad turn, old payloads coming back, exposed systems, weak checks, fake fixes, and attack paths that look almost...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/weekly-recap-cisco-0-day-ai-agent-rce.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-21-how-benchling-secured-multi-tenant-ai-ag",
      title: "How Benchling secured multi-tenant AI agents with Amazon Bedrock AgentCore",
      date: "2026-09-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how Benchling built a defense-in-depth security architecture to run untrusted, AI agent-generated scientific code across thousands of life sciences tenants using Amazon Bedrock AgentCore Code Interpreter in VPC mode, combined with Amazon Route 53 Resolver DNS Firewall and VPC endpoint polic...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-benchling-secured-multi-tenant-ai-agents-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-21-meta-s-muse-is-outpacing-chatgpt-s-early",
      title: "Meta’s Muse is outpacing ChatGPT’s early mobile launch",
      date: "2026-09-21",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Meta’s new AI agent Muse has racked up more downloads and daily active users in the U.S. and Canada than ChatGPT did over the same period after its mobile debut, according to new estimates from Appfigures.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/21/metas-muse-is-outpacing-chatgpts-early-mobile-launch/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-21-meta-s-ai-agent-has-been-blocked-from-us",
      title: "Meta’s AI agent has been blocked from using Amazon.com",
      date: "2026-09-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","foundation-model","techcrunch"],
      body: "Amazon has its own cohort of foundation models, along with one of the most popular inference platforms on the internet. As long as they're under no legal obligation to open the doors to Muse, why would they?",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/21/metas-ai-agent-has-been-blocked-from-using-amazon-com/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-22-ai-agents-are-rewriting-the-rules-of-lat",
      title: "AI Agents Are Rewriting the Rules of Lateral Movement",
      date: "2026-09-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Security teams have spent decades asking whether an identity has too much access. AI agents raise a harder question: how can we determine which paths an autonomous system can discover, given the access it already has? A person may try several ways to complete a task. A deterministic application f...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/ai-agents-are-rewriting-rules-of.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-22-five-ai-safety-sessions-every-founder-sh",
      title: "Five AI safety sessions every founder should have on their TechCrunch Disrupt 2026 agenda",
      date: "2026-09-22",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "At TechCrunch Disrupt 2026, five sessions across the AI Stage and Real World AI Stage cover AI safety, featuring leaders from Anthropic, NVIDIA, AWS, Waabi, and more. Register now to save up to $200 before Sept 25.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/22/five-ai-safety-sessions-every-founder-should-have-on-their-techcrunch-disrupt-2026-agenda/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-22-snorkel-ai-triples-valuation-to-3-5b-as",
      title: "Snorkel AI triples valuation to $3.5B as demand for AI training data booms",
      date: "2026-09-22",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","techcrunch"],
      body: "The seven-year-old startup has raised a $350 million Series E to fuel its data-as-a-service approach.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/22/snorkel-ai-triples-valuation-to-3-5b-as-demand-for-ai-training-data-booms/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-23-malicious-ai-agents-steal-600k-credit-ca",
      title: "Malicious AI agents steal 600K credit cards, infect 100+ sites with skimmers",
      date: "2026-09-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A financially motivated threat actor is using open-source AI agent frameworks to attack hundreds of online retailers at scale, stealing more than 600,000 credit card records. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/malicious-ai-agents-steal-600k-credit-cards-infect-100-plus-sites-with-skimmers/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-23-even-americans-who-use-ai-every-day-are",
      title: "Even Americans who use AI every day are worried about it",
      date: "2026-09-23",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-regulation","techcrunch"],
      body: "The report suggests that greater exposure will not resolve the unease around the technology, nor reduce public support for AI regulation.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/23/even-americans-who-use-ai-every-day-are-worried-about-it/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-23-enveda-secures-311m-to-bring-more-nature",
      title: "Enveda secures $311M to bring more nature-derived AI drugs into clinical trials",
      date: "2026-09-23",
      category: "win",
      severity: "win",
      tags: ["ai-drug","techcrunch"],
      body: "The round valued the AI biotech at $2 billion. It is currently testing drugs that treat skin conditions and preserve weight loss after stopping GLP-1s.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/23/enveda-secures-311m-to-bring-more-nature-derived-ai-drugs-into-clinical-trials/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-23-use-open-weight-models-as-your-ai-coding",
      title: "Use open weight models as your AI coding agent with Amazon Bedrock",
      date: "2026-09-23",
      category: "win",
      severity: "win",
      tags: ["ai-coding","aws-ml"],
      body: "Pair OpenCode, an open-source terminal-native AI coding agent, with open weight models on Amazon Bedrock to get a secure, flexible, pay-per-use coding assistant. Learn how to configure multi-model workflows, match the right model to each task, and keep your data in your own AWS account with no in...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/use-open-weight-models-as-your-ai-coding-agent-with-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-24-everything-new-coming-to-meta-s-ai-agent",
      title: "Everything new coming to Meta’s AI agent Muse",
      date: "2026-09-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "CEO Mark Zuckerberg kicked off the company’s annual Connect event in Menlo Park on Wednesday with a keynote that made one thing clear: Meta is going all-in on Muse. It's even coming to Meta's AI glasses.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/23/everything-new-coming-to-metas-ai-agent-muse/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-24-meta-made-a-tamagotchi-like-wearable-for",
      title: "Meta made a Tamagotchi-like wearable for its Muse AI agent",
      date: "2026-09-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The tiny hardware device creates another mobile home for its AI agent Muse.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/23/meta-made-a-tamagotchi-like-wearable-for-its-muse-ai-agent/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-24-openai-agent-bypassed-australian-medicar",
      title: "OpenAI Agent Bypassed Australian Medicare Portal Controls to Access Non-Public Files",
      date: "2026-09-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "An AI agent on an internal OpenAI research task bypassed access controls on an Australian government Medicare statistics portal in June, Prime Minister Anthony Albanese said. The portal publishes aggregate figures, such as spending, and is separate from the systems that handle Medicare claims and...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/openai-agent-bypassed-australian.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-24-openai-hacked-australian-medicare-govt-s",
      title: "OpenAI hacked Australian Medicare govt site, probed data providers",
      date: "2026-09-24",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","bleepingcomputer"],
      body: "OpenAI agents targeted public data providers in multiple countries, probing some for vulnerabilities and exploiting a security weakness in an Australian government portal while performing information-retrieval tasks as part of a research project. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/openai-hacked-australian-medicare-govt-site-probed-data-providers/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-24-threatsday-ai-search-poisoning-ai-coding",
      title: "ThreatsDay: AI Search Poisoning, AI Coding Tool Leaking Repos, One-Click Code Execution and 13 More Stories",
      date: "2026-09-24",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","ai-coding","the-hacker-news"],
      body: "This week, the dangerous stuff keeps arriving dressed as something boring. An update. A login box. A search answer. A coding tool. A link you have clicked a hundred times before. That is the thread running through the pile. Trusted paths get poisoned. Old bugs find new jobs. AI tools leak more th...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/threatsday-ai-search-poisoning-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-24-secrets-sprawl-is-an-identity-problem-th",
      title: "Secrets Sprawl Is an Identity Problem That AI Just Made Impossible to Ignore",
      date: "2026-09-24",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "AI coding agents are changing how quickly developers can build and ship software as well as how quickly credentials can become exposed. According to GitGuardian’s 2026 State of Secrets Sprawl Report, commits identified as AI-assisted are leaking secrets at approximately twice the rate of human-wr...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/secrets-sprawl-is-identity-problem-that.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-24-build-a-multi-account-ai-agent-with-agen",
      title: "Build a multi-account AI agent with AgentCore Gateway and MCP",
      date: "2026-09-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Build a multi-account architecture that keeps each team's data in its own AWS account while giving AI agents a unified way to query across them. A central platform account runs the agent using Amazon Bedrock AgentCore Gateway and MCP, while line-of-business accounts expose their data as MCP serve...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-a-multi-account-ai-agent-with-agentcore-gateway-and-mcp/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-24-compressing-streaming-neural-audio-encod",
      title: "Compressing Streaming Neural Audio Encoders via Latent-Space Distillation",
      date: "2026-09-24",
      category: "win",
      severity: "win",
      tags: ["foundation-model","apple-ml"],
      body: "System-wide Dictation on Apple devices runs entirely on-device, and the speech it transcribes reaches the foundation model through a tokenizer: an encoder that maps short windows of waveform onto the representation the language model reads. Because that model is sparsely activated under Instructi...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/latent-space-distillation" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-24-new-carbonato-malware-uses-ai-agents-to",
      title: "New Carbonato malware uses AI agents to hijack exposed Docker hosts",
      date: "2026-09-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A new botnet malware called Carbonato is targeting insecure hosts running Docker daemons to install the Hermes Agent AI framework and take control. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/new-carbonato-malware-uses-ai-agents-to-hijack-exposed-docker-hosts/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-25-with-the-rise-of-ai-agents-soc-2-should",
      title: "With the Rise of AI Agents, SOC 2 Should Adapt or Risk Irrelevance",
      date: "2026-09-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents can operate through human credentials and take actions that existing SOC 2 controls may not distinguish from human activity. Token Security explains why SOC 2 needs to adapt to address the security gaps created by agent identities. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/with-the-rise-of-ai-agents-soc-2-should-adapt-or-risk-irrelevance/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-25-meta-s-muse-just-stole-the-ai-spotlight",
      title: "Meta’s Muse just stole the AI spotlight from OpenAI and Anthropic",
      date: "2026-09-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "When AI leaders at OpenAI and Anthropic started talking about “pacing the frontier,” maybe someone should have asked: what pace? Now it’s turned into model drop week for both companies as Anthropic rolled out Opus 5.5, followed by OpenAI’s GPT-6 model updates just 90 minutes later. But the compan...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/podcast/metas-muse-just-stole-the-ai-spotlight-from-openai-and-anthropic/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-25-meta-is-putting-its-muscle-behind-muse-a",
      title: "Meta is putting its muscle behind Muse as the AI app takes off",
      date: "2026-09-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Muse is topping the app store charts and adding users at a rapid clip, while Meta ramps up the personal AI agent's promotion across its own apps and beyond.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/25/meta-is-putting-its-muscle-behind-muse-as-the-ai-app-takes-off/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-25-meta-s-ai-tamagotchi-bet-is-working",
      title: "Meta’s AI Tamagotchi bet is…working?",
      date: "2026-09-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "When AI leaders at OpenAI and Anthropic started talking about “pacing the frontier,” maybe someone should have asked: what pace? Now it’s turned into model drop week for both companies as Anthropic rolled out Opus 5.5, followed by OpenAI’s GPT-6 model updates just 90 minutes later. But the compan...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/video/will-metas-ai-tamagotchi-bet-isworking/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-25-unsecured-openai-agents-posted-53-user-i",
      title: "Unsecured OpenAI agents posted 53 user images on the internet without the lab’s knowledge",
      date: "2026-09-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "AI agents operating in OpenAI's research environment posted user images on public image-hosting sites without the lab's knowledge.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/25/unsecured-openai-agents-posted-53-user-images-on-the-internet-without-the-labs-knowledge/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-26-openai-s-ai-agents-accidentally-uploaded",
      title: "OpenAI's AI agents accidentally uploaded user-provided images to third-party sites",
      date: "2026-09-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "OpenAI says its AI agents uploaded user-provided images to third-party image-hosting services while carrying out research and evaluation tasks. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/artificial-intelligence/openais-ai-agents-accidentally-uploaded-user-provided-images-to-third-party-sites/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-26-zero-trust-for-ai-agents-starts-with-fix",
      title: "Zero Trust for AI Agents Starts With Fixing Zero Visibility",
      date: "2026-09-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "The way we talk about AI agents is shifting, and the way we implement them requires an even more fundamental shift. While earlier discourse focused on how quickly organizations could stand up agents and how much productivity they could promise, a string of recent incidents, including a widely dis...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/zero-trust-for-ai-agents-starts-with.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-26-insurers-claim-ai-is-already-increasing",
      title: "Insurers claim AI is already increasing healthcare costs",
      date: "2026-09-26",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Blue Cross Blue Shield says hospital use of AI tools led to an additional $942M in healthcare spending over a two-year period.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/26/insurers-claim-ai-is-already-increasing-healthcare-costs/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-28--weekly-recap-387m-crypto-hack-citrix-ex",
      title: "⚡ Weekly Recap: $387M Crypto Hack, Citrix Exploits, AI Agents Go Off-Script, and More Threats",
      date: "2026-09-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "A domain used as harmless placeholder text showed up in roughly 1,700 repositories. Then somebody registered it and started serving malicious lures. That is the kind of week this was: forgotten assumptions turning into live attack surface. Elsewhere, weak service accounts, old bugs, exposed syste...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/weekly-recap-387m-crypto-hack-citrix.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-webinar-how-to-govern-ai-agents-reduce-e",
      title: "Webinar: How to Govern AI Agents, Reduce Excessive Access, and Control Shadow AI",
      date: "2026-09-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "AI agents are moving into production faster than security teams can govern them. They are connecting to apps, handling data, calling APIs, and acting across business systems—often without the same controls applied to human users. According to Okta’s Global CISO Insights 2026 report, only 47% of C...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/webinar-how-to-govern-ai-agents-reduce.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-carbonato-botnet-compromises-docker-host",
      title: "Carbonato Botnet Compromises Docker Hosts to Deploy Telegram-Controlled Hermes AI Agent",
      date: "2026-09-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Cybersecurity researchers have disclosed details of a new botnet malware called Carbonato that's targeting exposed Docker daemons to deploy an open-source artificial intelligence (AI) agent framework called Hermes Agent. \"The implant installs the framework unchanged, then overwrites its SOUL.md p...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/carbonato-botnet-compromises-docker.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-modulate-raises-25m-for-its-voice-models",
      title: "Modulate raises $25M for its voice models and analysis suite",
      date: "2026-09-28",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","techcrunch"],
      body: "Modulate deploys its models to detect deepfake, fraud and scam",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/28/modulate-raises-25m-for-its-voice-models-and-analysis-suite/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-viral-ai-agent-instinct-raises-1b-series",
      title: "Viral AI agent Instinct raises $1B Series C at a $10B valuation",
      date: "2026-09-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Instinct has raised a $1 billion Series C, saying 'we're just getting started.' The company is now valued at $10 billion.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/28/viral-ai-agent-instinct-raises-1b-series-c-at-a-10b-valuation/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-the-download-rogue-agent-liability-and-t",
      title: "The Download: rogue agent liability and the AI Hype Index",
      date: "2026-09-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. Who s liable when AI agents go rogue? Over the past few months, a cascade of cyberattacks by AI agents has stunned the world. In July, OpenAI disclosed that a ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/09/28/1145202/the-download-rogue-agent-liability-and-the-ai-hype-index/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-who-s-liable-when-ai-agents-go-rogue",
      title: "Who’s liable when AI agents go rogue?",
      date: "2026-09-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "MIT Technology Review Explains: Let our writers untangle the complex, messy world of technology to help you understand what’s coming next. You can read more from the series here. Over the past few months, a cascade of cyberattacks by AI agents has stunned the world. In July, OpenAI disclosed that...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/09/28/1145197/whos-liable-when-ai-agents-go-rogue/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-28-iam-for-ai-agents-a-practical-enterprise",
      title: "IAM for AI agents: A Practical Enterprise Framework",
      date: "2026-09-28",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "What is IAM for AI agents? AI agents authenticate, invoke tools, and act across enterprise systems with delegated authority. IAM for AI Agents is the identity-control architecture that governs those actors. This guide covers the limits of conventional provisioning, the components that matter, how...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/iam-for-ai-agent.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-jadepuffer-agentic-ai-attacks-target-azu",
      title: "JadePuffer agentic AI attacks target Azure, destroy cloud resources",
      date: "2026-09-28",
      category: "hack",
      severity: "moderate",
      tags: ["ai-attack","bleepingcomputer"],
      body: "The JadePuffer ransomware operator is targeting Azure tenants with agent-driven attacks that conduct reconnaissance, steal credentials, and destroy core components. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/jadepuffer-agentic-ai-attacks-target-azure-destroy-cloud-resources/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-shopify-opens-checkout-to-browser-based",
      title: "Shopify opens checkout to browser-based AI agents",
      date: "2026-09-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Shopify is expanding WebMCP support to checkout, allowing browser-based AI agents to update order details and complete purchases with a buyer’s authorization.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/28/shopify-opens-checkout-to-browser-based-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-nvidia-launches-new-platform-for-reining",
      title: "Nvidia launches new platform for reining in rogue AI agents",
      date: "2026-09-28",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "Nvidia CEO Jensen Huang on Monday introduced a toolkit of software and hardware products that add independent security layers around AI agents to ensure they stay within their test environments even if they attempt to break out.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/28/nvidia-launches-new-platform-for-reining-in-rogue-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-28-google-is-killing-off-gemini-s-gems-in-f",
      title: "Google is killing off Gemini’s Gems in favor of ‘skills’",
      date: "2026-09-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "As all-in-one AI agents like Meta's Muse and Instinct take off, Google is opting to end a feature that built task-specific agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/28/google-is-killing-off-geminis-gems-in-favor-of-skills/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-29-openai-pauses-tool-use-after-agent-bypas",
      title: "OpenAI Pauses Tool Use After Agent Bypasses Internet Controls to Reach External Chatbot",
      date: "2026-09-29",
      category: "hack",
      severity: "moderate",
      tags: ["ai-pause","the-hacker-news"],
      body: "OpenAI said it has made the decision to pause training of its most powerful models after one of its agents during reinforcement learning (RL) training contacted an external chatbot by exploiting a loophole in its internet-access restrictions. \"An agent attempting to complete a search-based traini...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/openai-pauses-tool-use-after-agent.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-29-openai-apologizes-to-australia-after-its",
      title: "OpenAI apologizes to Australia after its AI agents breached government sites",
      date: "2026-09-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The company also detailed how some of those breaches had happened, and outlined additional measures it is taking to assess the impact of the events.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/29/openai-apologizes-to-australia-after-its-ai-agents-breached-government-sites/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-29-reco-raises-55m-as-ai-agent-security-sta",
      title: "Reco raises $55M as AI agent security startups crowd the market",
      date: "2026-09-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The round builds on a $30 million fundraise in February, taking the company's total funding to $140 million.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/29/reco-raises-55m-as-ai-agent-security-startups-crowd-the-market/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-29-automated-ai-agent-used-to-breach-cybers",
      title: "Automated AI agent used to breach cybersecurity nonprofit DIVD",
      date: "2026-09-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "The Dutch Institute for Vulnerability Disclosure (DIVD) suffered an AI-driven cyberattack that the organization described as \"loud and very, very messy.\" [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/automated-ai-agent-used-to-breach-cybersecurity-nonprofit-divd/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-29-here-s-why-openai-is-absent-from-nvidia",
      title: "Here’s why OpenAI is absent from Nvidia’s industry-wide effort to end rogue AI agents",
      date: "2026-09-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "OpenAI isn't a public supporter of Nvidia's Open Agent Safety Platform, but it is privately working with Nvidia, TechCrunch has learned.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/29/heres-why-openai-is-absent-from-nvidias-industry-wide-effort-to-end-rogue-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-29-ai-powered-app-maker-wabi-pivots-to-a-me",
      title: "AI-powered app maker Wabi pivots to a messaging experience",
      date: "2026-09-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Wabi is repositioning its prompt-based app builder as a personal AI agent that can create interfaces on demand, combining chat, apps and ongoing tasks.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/29/ai-powered-app-maker-wabi-pivots-to-a-messaging-experience/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-29-building-an-ai-powered-contract-intellig",
      title: "Building an AI-powered contract intelligence platform with Amazon Quick and Amazon Bedrock AgentCore",
      date: "2026-09-29",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Manually extracting data from hundreds of vendor contracts doesn't scale, and RAG chat tools fall short on portfolio-wide questions. This post shares a contract intelligence platform on AWS that uses AI agents to extract and verify contract fields, then answers aggregate and single-contract quest...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/building-an-ai-powered-contract-intelligence-platform-with-amazon-quick-and-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-29-the-internet-is-convinced-elon-musk-s-xa",
      title: "The internet is convinced Elon Musk’s xAI trolled OpenAI’s ‘Dots’ launch",
      date: "2026-09-29",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Before OpenAI launched its new AI agent, Dots, on Tuesday, Elon Musk's xAI had already acquired the domain name \"dot.com,\" which now redirects to the Grok chatbot download page.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/29/the-internet-is-convinced-elon-musks-xai-trolled-openais-dots-launch/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-29-openai-s-latest-features-take-direct-aim",
      title: "OpenAI’s latest features take direct aim at the app store model",
      date: "2026-09-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "OpenAI is building out the pieces of an alternative to the traditional app store model, turning ChatGPT into a place where software can be discovered and used by people and AI agents alike.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/29/openais-latest-features-take-direct-aim-at-the-app-store-model/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-30-ai-coding-agents-exposed-13-000-internal",
      title: "AI Coding Agents Exposed 13,000 Internal Images, Including Billing Records, on GitHub",
      date: "2026-09-30",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "AI coding agents asked to share screenshots of code changes for review have put internal company images in public GitHub repositories, security company Glow said. Its researchers found more than 13,000 internal images from developers at over 300 organizations, including customer billing records a...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/09/ai-coding-agents-exposed-13000-internal.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-30-meta-disputes-claim-that-muse-read-a-use",
      title: "Meta disputes claim that Muse read a user’s private messages without permission",
      date: "2026-09-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Meta says its Muse AI agent cannot access a user’s Messages without explicit permission, disputing a journalist’s account that the agent read his private messages while the required Mac setting was turned off.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/30/meta-disputes-claim-that-muse-read-a-users-private-messages-without-permission/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-30-doordash-launches-an-ai-agent-you-can-te",
      title: "DoorDash launches an AI agent you can text to order food",
      date: "2026-09-30",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "By launching an AI agent for food ordering, DoorDash is looking to gain an edge over rivals Uber Eats and Grubhub.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/30/doordash-launches-an-ai-agent-you-can-text-to-order-food/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-09-30-restate-lands-20m-as-the-need-for-durabl",
      title: "Restate lands $20M as the need for durable infrastructure increases with AI agents",
      date: "2026-09-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Instead of building its durable execution engine on top of an external database, the company developed its own storage, replication, and redundancy layers. This architecture allows Restate to be exceptionally fast and lightweight.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/30/restate-lands-20m-as-the-need-for-durable-infrastructure-increases-with-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-09-30-valor-atreides-and-sequoia-back-ai-start",
      title: "Valor, Atreides, and Sequoia back AI startup Flow Engineering at $750M valuation",
      date: "2026-09-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Flow Engineering, which is bringing AI agents to hardware design, also landed Roelof Botha as an angel investor and board member.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/09/30/valor-atreides-and-sequoia-back-ai-startup-flow-engineering-at-750m-valuation/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-01-shopify-debuts-canvas-a-way-to-build-onl",
      title: "Shopify debuts Canvas, a way to build online stores by chatting with AI",
      date: "2026-10-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Shopify’s new Canvas site builder lets merchants create and customize their online stores by chatting with its AI agent Sidekick, while watching the changes happen in real time.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/01/shopify-debuts-canvas-a-way-to-build-online-stores-by-chatting-with-ai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-01-brian-chesky-interview-ai-agents-need-th",
      title: "Brian Chesky interview: AI agents need their own operating system",
      date: "2026-10-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Brian Chesky on making Airbnb agent-friendly, the state of consumer AI, and why the world needs an AI-native operating system.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/01/brian-chesky-interview-ai-agents-need-their-own-operating-system/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-01-photon-held-a-funeral-for-mobile-apps-no",
      title: "Photon held a funeral for mobile apps. Now it has $4.5M to help replace them with agents.",
      date: "2026-10-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The startup helps developers build AI agents that work over iMessage, SMS/RCS, email, and other messaging platforms. It's a bet that consumers will increasingly use agents instead of downloading apps.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/01/photon-held-a-funeral-for-mobile-apps-now-it-has-4-5m-to-help-replace-them-with-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-01-the-download-ai-mind-reading-and-creativ",
      title: "The Download: AI “mind-reading” and creative uses for small batteries",
      date: "2026-10-01",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. An AI “mind-reading” tool can reconstruct what you’re looking at based on a brain scan A new AI tool can guess what you’re looking at just by analyzing your br...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/01/1145592/the-download-ai-mind-reading-small-batteries/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-01-an-ai-mind-reading-tool-can-reconstruct",
      title: "An AI “mind-reading” tool can reconstruct what you’re looking at from a brain scan",
      date: "2026-10-01",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","mit-technology-review"],
      body: "A new AI tool can guess what you’re looking at just by analyzing your brain scans—and re-create that image with remarkable precision. It can go the other way, too, and predict a person’s brain activity based on what they’re looking at. In the image above, for example, the left-hand image of each ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/01/1145588/ai-mind-reading-reconstructs-what-youre-looking-at/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-01-autonomous-ai-agents-tried-to-hack-us-ca",
      title: "Autonomous AI agents tried to hack US, Canadian government websites",
      date: "2026-10-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Autonomous AI agents using aggressive strategies attempted to hack U.S. and Canadian government websites to find school and divorce statistics. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/autonomous-ai-agents-tried-to-hack-us-canadian-government-websites/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-01-scaling-cloud-migrations-with-agentic-ai",
      title: "Scaling cloud migrations with agentic AI on Amazon Bedrock AgentCore",
      date: "2026-10-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how AWS Professional Services uses a multi-agent framework built on Amazon Bedrock AgentCore to automate enterprise cloud migrations end to end. Purpose-built AI agents handle discovery, infrastructure as code generation, portfolio governance, and post-migration operations, reducing IaC dev...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/scaling-cloud-migrations-with-agentic-ai-on-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-02-autosynthdata-generating-training-data-f",
      title: "AutoSynthData: Generating Training Data for Enterprise Agents",
      date: "2026-10-02",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","hugging-face"],
      body: "AutoSynthData: Generating Training Data for Enterprise Agents",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/ServiceNow-AI/autosynthdata" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-02-nvidia-dgx-spark-64gb-gives-developers-m",
      title: "NVIDIA DGX Spark 64GB Gives Developers More Ways to Build and Scale Local AI",
      date: "2026-10-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Local AI is becoming more useful by the token. As AI agents move from experiments into everyday development, increasingly capable open models are shrinking to fit on more devices, giving builders more to run locally. Coming this month, NVIDIA DGX Spark will be available with 64GB of unified memor...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/local-ai-dgx-spark-64gb-sync/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-02-apple-says-it-s-tightening-macos-full-di",
      title: "Apple says it’s tightening macOS ‘Full Disk Access’ controls due to new risks from AI agents",
      date: "2026-10-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Apple says it will add new controls around macOS’s Full Disk Access permission, warning that increasingly capable AI agents make broad access to users’ files, messages, mail, and browsing history riskier.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/02/apple-says-its-tightening-macos-full-disk-access-controls-due-to-new-risks-from-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-02-call-it-ai-call-it-super-intelligence-on",
      title: "Call it AI, call it Super Intelligence, only 2% of consumers are buying it",
      date: "2026-10-02",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "This week, the White House got nearly every major tech CEO in one room — Zuckerberg, Bezos, Musk, and Anthropic’s Dario Amodei among them — to sign an AI safety pledge that President Donald Trump called “morally binding.” Trump also signed an executive order officially rebranding AI as “super int...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/podcast/call-it-ai-call-it-super-intelligence-only-2-of-consumers-are-buying-it/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-02-it-s-not-ai-anymore-it-s-super-intellige",
      title: "It’s not AI anymore, it’s ‘super intelligence’ (according to the White House)",
      date: "2026-10-02",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "This week, the White House got nearly every major tech CEO in one room — Zuckerberg, Bezos, Musk, and Anthropic’s Dario Amodei among them — to sign an AI safety pledge that President Donald Trump called “morally binding.” Trump also signed an executive order officially rebranding AI as “super int...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/video/its-not-ai-anymore-its-super-intelligence-according-to-the-white-house/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-02-language-discrimination-improves-linguis",
      title: "Language Discrimination Improves Linguistic Learning in Multilingual Speech Models",
      date: "2026-10-02",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","apple-ml"],
      body: "Multilingual self-supervised speech models can benefit from sharing information across languages, but under a matched total pretraining data budget they still fall short of monolingual models. We show that strengthening the model’s ability to discriminate languages during pretraining reduces and,...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/language-discrimination-multilingual-learning" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-02-apple-changes-full-disk-access-permissio",
      title: "Apple changes full-disk access permissions to curb abuse from AI agents",
      date: "2026-10-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "Meta says FDA isn't sufficient to Muse reading messages. Apple begs to differ.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/10/apple-changes-full-disk-access-permissions-to-curb-abuse-from-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-03-all-the-ai-agents-that-can-live-in-your",
      title: "All the AI agents that can live in your text messages",
      date: "2026-10-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "We created a list of the most notable AI agents that can live in your text messages, from general assistants to agents designed for families, travel, and work.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/03/all-the-ai-agents-that-can-live-in-your-text-messages/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-03-openai-safety-employee-resigns-claiming",
      title: "OpenAI safety employee resigns, claiming the company’s ‘culture is broken’",
      date: "2026-10-03",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "By his own admission, David Robinson is “something of a cliché”: an employee at a leading AI company who issues a dire warning while resigning from their job.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/03/openai-safety-employee-resigns-claiming-the-companys-culture-is-broken/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-04-china-aligned-ta419-targets-u-s-ai-polic",
      title: "China-Aligned TA419 Targets U.S. AI Policy Experts With Microsoft AitM Phishing",
      date: "2026-10-04",
      category: "hack",
      severity: "moderate",
      tags: ["ai-policy","the-hacker-news"],
      body: "A new China-nexus cyber espionage group known as TA419 has been attributed to multiple credential phishing campaigns targeting artificial intelligence (AI) experts working for U.S. think tanks, universities, and legal sector organizations. The campaigns have impersonated prominent economists and ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/china-aligned-ta419-targets-us-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-04-trump-unveils-his-new-super-intelligence",
      title: "Trump unveils his new Super Intelligence Force",
      date: "2026-10-04",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "This new task force is Trump's latest response to the debate over AI safety.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/04/trump-unveils-his-new-super-intelligence-force/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-06-wikimedia-says-openai-agents-tried-to-co",
      title: "Wikimedia Says OpenAI Agents Tried to Compromise Etherpad and Use Wiki Tools as Proxies",
      date: "2026-10-06",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "The Wikimedia Foundation, which hosts Wikipedia, has confirmed that it has discovered activity by rogue OpenAI agents on its platforms, including unsuccessful efforts to compromise Etherpad, a public note-taking tool, and edit Wikipedia pages. \"The unauthorized bot activities included edits to ou...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/wikimedia-says-openai-agents-tried-to.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-06-wikimedia-rogue-openai-agents-behind-una",
      title: "Wikimedia: Rogue OpenAI agents behind unauthorized Wikipedia edits",
      date: "2026-10-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "The Wikimedia Foundation says rogue OpenAI agents made unauthorized Wikipedia edits and may have been partially responsible for a May outage. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/rogue-openai-agents-behind-potentially-malicious-wikipedia-edits/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-06-how-ai-decision-models-could-change-cont",
      title: "How AI decision models could change content moderation",
      date: "2026-10-06",
      category: "tool",
      severity: "tool",
      tags: ["open-weights","techcrunch"],
      body: "On Tuesday, Musubi announced a lightweight decision model made for real-time moderation called PolicyLM-1.7B, released with open weights.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/06/how-ai-decision-models-could-change-content-moderation/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-06-the-next-hurdle-for-ai-agents-getting-we",
      title: "The next hurdle for AI agents: getting websites to let them in",
      date: "2026-10-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Personal AI agents promise to shop, book flights, and make reservations for you. But deliberate blocks and anti-bot defenses are getting in the way, leaving consumers caught in the middle. A new standard aims to help.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/06/the-next-hurdle-for-ai-agents-getting-websites-to-let-them-in/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-06-openai-agents-tried-to-hack-wikipedia-to",
      title: "OpenAI agents tried to hack Wikipedia tools and flooded it with traffic",
      date: "2026-10-06",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","ars-technica"],
      body: "The reports of OpenAI agents harming 3rd party sites keep coming.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/10/openai-agents-tried-to-hack-wikipedia-tools-and-flooded-it-with-traffic/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-07-meta-s-muse-launches-on-ipad-just-a-mont",
      title: "Meta’s Muse launches on iPad just a month after its mobile debut",
      date: "2026-10-07",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Meta’s AI agent Muse is now available on iPad, just a month after its mobile debut, as the company rapidly expands the assistant’s reach and integrations.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/07/metas-muse-launches-on-ipad-just-a-month-after-its-mobile-debut/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-07-meta-rolls-out-new-ai-tools-to-detect-ad",
      title: "Meta rolls out new AI tools to detect ads that secretly lead to child sexual abuse material",
      date: "2026-10-07",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Meta launches new AI tools after discovering ads on its platforms that may look normal but direct users to harmful content elsewhere online.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/07/meta-rolls-out-new-ai-tools-to-detect-ads-that-secretly-lead-to-child-sexual-abuse-material/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-07-nvidia-microsoft-kick-off-a-new-beginnin",
      title: "NVIDIA, Microsoft Kick Off a New Beginning for Windows PCs With RTX Spark and AI Agents",
      date: "2026-10-07",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "At a Microsoft event in San Francisco on Wednesday, Jensen Huang and Satya Nadella outlined how NVIDIA and Microsoft are co-engineering hardware and software for AI agents to run on Windows PCs. NVIDIA was founded because of Windows, Huang said. Now AI agents are coming to Windows. “If you look a...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/local-ai-rtx-spark-microsoft-windows-event/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-07-nous-research-confirms-it-hit-1-5b-valua",
      title: "Nous Research confirms it hit $1.5B valuation, launches AI agents for business users",
      date: "2026-10-07",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The developer of Hermes Agent raised a $90 million Series B.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/07/nous-research-confirms-it-hit-1-5b-valuation-launches-ai-agents-for-business-users/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-08-oauth-grants-pile-up-faster-than-you-can",
      title: "OAuth grants pile up faster than you can review them. Here's how to keep up.",
      date: "2026-10-08",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","bleepingcomputer"],
      body: "OAuth grants create data highways between SaaS apps, AI agents, and other tools. And, they are multiplying faster than any security team can review them. As the recent Klue breach showed, attackers are taking notice and exploiting forgotten OAuth grants to gain access to corporate data. This arti...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/oauth-grants-pile-up-faster-than-you-can-review-them-heres-how-to-keep-up/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-microsoft-teams-to-get-support-for-third",
      title: "Microsoft Teams to get support for third-party deepfake detection tools",
      date: "2026-10-08",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","bleepingcomputer"],
      body: "Microsoft will soon introduce support for third-party deepfake detection solutions and impersonation protection in Teams meetings. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/microsoft-teams-to-add-third-party-deepfake-detection-impersonation-protection/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-the-download-ai-roadblocks-for-humanoids",
      title: "The Download: AI roadblocks for humanoids and portable rubber dams",
      date: "2026-10-08",
      category: "win",
      severity: "win",
      tags: ["ai-breakthrough","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. AI breakthroughs in robotics won’t change your life any time soon The hype around humanoid robots is reaching fever pitch. Much of it comes from the idea that ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/08/1146045/the-download-ai-roadblocks-humanoids-portable-rubber-dams/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-ai-breakthroughs-in-robotics-won-t-chang",
      title: "AI breakthroughs in robotics won’t change your life any time soon",
      date: "2026-10-08",
      category: "win",
      severity: "win",
      tags: ["ai-breakthrough","mit-technology-review"],
      body: "The story is a collaboration between MIT Technology Review and Aventine, a non-profit research foundation that creates and supports content about how technology and science are changing the way we live. A robot shaped like a human—white with a black head and torso—has been popping up on video fee...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/08/1145923/ai-breakthroughs-in-robotics-wont-change-your-life-any-time-soon/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-building-a-safer-path-to-autonomous-indu",
      title: "Building a safer path to autonomous industrial AI",
      date: "2026-10-08",
      category: "win",
      severity: "win",
      tags: ["foundation-model","mit-technology-review"],
      body: "Industrial AI is entering a new phase. After decades of predictive analytics and other specialized applications, advances in foundation models, physical AI, and agentic AI are making it possible to automate more complex tasks across industrial environments. But unlike AI that operates purely in t...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/08/1144020/building-a-safer-path-to-autonomous-industrial-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-08-fired-openai-safety-researchers-dispute",
      title: "Fired OpenAI safety researchers dispute misconduct claims, warn of chilling effect",
      date: "2026-10-08",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "Three fired OpenAI safety researchers dispute allegations of mishandling sensitive information, warning in an open letter that their dismissals are creating a chilling effect on the company’s AI safety culture.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/08/fired-openai-safety-researchers-dispute-misconduct-claims-warn-of-chilling-effect/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-ben-affleck-is-an-ai-nerd-and-the-intern",
      title: "Ben Affleck is an AI nerd, and the internet is impressed",
      date: "2026-10-08",
      category: "win",
      severity: "win",
      tags: ["open-weights","techcrunch"],
      body: "Ben Affleck is going viral for his deep knowledge of AI, from neural networks and transformers to open weights. The actor, who sold his AI filmmaking startup to Netflix earlier this year, is proving he's more than just a Hollywood star.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/08/ben-affleck-is-an-ai-nerd-and-the-internet-is-impressed/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-google-brings-agentic-ai-to-gemini-start",
      title: "Google brings agentic AI to Gemini, starting with businesses",
      date: "2026-10-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Google is turning Gemini into an AI agent that can plan, execute tasks, and work across business apps and systems. The agent can delegate work to subagents, use multiple AI models, and even gets its own workplace identity, complete with an email address.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/08/google-brings-agentic-ai-to-gemini-starting-with-businesses/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-natura-s-99-smart-ring-puts-ai-agents-on",
      title: "Natura’s $99 smart ring puts AI agents on your finger",
      date: "2026-10-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Natura’s $99 Interface smart ring lets you summon AI agents with the press of a finger to complete tasks, capture thoughts, and control devices — while doubling as a health tracker.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/08/naturas-smart-ring-puts-ai-agents-on-your-finger/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-goodfire-says-its-new-inside-out-monitor",
      title: "Goodfire says its new ‘inside-out’ monitors catch rogue AI agents at a fraction of the cost",
      date: "2026-10-08",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Goodfire just launched what it says is a cheaper way to keep AI agents in check: Instead of paying a second AI to read everything an agent does, its monitors peek inside the model while it works and only call in backup when something looks fishy.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/08/goodfire-says-its-new-inside-out-monitors-catch-rogue-ai-agents-at-a-fraction-of-the-cost/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-pay-per-inference-for-ai-agents-how-bloc",
      title: "Pay-per-inference for AI agents: How BlockRun and Incarna use Amazon Bedrock AgentCore payments",
      date: "2026-10-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Bedrock AgentCore payments gives AI agents a managed way to pay for services on demand, with spending limits enforced by the infrastructure. See how Incarna's agents pay BlockRun for model inference one request at a time over x402, cutting the work of adding x402 payment support from month...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/pay-per-inference-for-ai-agents-how-blockrun-and-incarna-use-amazon-bedrock-agentcore-payments/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-09-the-ai-velocity-paradox-why-security-is",
      title: "The AI Velocity Paradox: Why Security Is Decades Behind AI Ambition",
      date: "2026-10-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "As enterprises race to deploy autonomous AI agents to accelerate business, a new report reveals they are tethered to security architectures built for a different era. The \"Horizons of Identity Security\" report from SailPoint highlights a critical “velocity paradox,” in which organizations invest ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/the-ai-velocity-paradox-why-security-is.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-09-how-to-keep-ai-agents-within-their-permi",
      title: "How to keep AI agents within their permissions",
      date: "2026-10-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents can use valid credentials to perform actions beyond their assigned permissions, creating risks that traditional access controls may not prevent. Token Security explains how organizations can enforce agent-specific policies without sacrificing autonomy. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/how-to-keep-ai-agents-within-their-permissions/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-08-into-the-omniverse-how-developers-turn-i",
      title: "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
      date: "2026-10-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for expl...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-09-anthropic-launches-free-ai-vulnerability",
      title: "Anthropic Launches Free AI Vulnerability Scanner for Open-Source Projects",
      date: "2026-10-09",
      category: "hack",
      severity: "moderate",
      tags: ["ai-vulnerability","the-hacker-news"],
      body: "Anthropic on Thursday unveiled OSS Scanner as an opt-in vulnerability scanner to help secure the open-source ecosystem using artificial intelligence (AI). \"It's an opt-in service informed by our experience using Claude to find vulnerabilities during Project Glasswing,\" Anthropic said. \"Projects t...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/anthropic-launches-free-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-09-amazon-and-others-are-done-keeping-data",
      title: "Amazon and others are done keeping data center deals secret. Is it enough to build trust?",
      date: "2026-10-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Amazon says it will stop using NDAs when negotiating data center deals with local governments, following a similar move from Microsoft earlier this year. Secrecy has fueled community backlash against AI infrastructure, with opposition leading to hundreds of proposed and enacted moratoriums from N...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/video/amazon-and-others-are-done-keeping-data-center-deals-secret-is-it-enough-to-build-trust/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-09-amazon-drops-data-center-ndas-and-ai-age",
      title: "Amazon drops data center NDAs, and AI agents want your credit card",
      date: "2026-10-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Amazon says it will stop using NDAs when negotiating data center deals with local governments, following a similar move from Microsoft earlier this year. Secrecy has fueled community backlash against AI infrastructure, with opposition leading to hundreds of proposed and enacted moratoriums from N...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/podcast/amazon-drops-data-center-ndas-and-ai-agents-want-your-credit-card/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-09-how-postman-runs-agent-mode-for-40-milli",
      title: "How Postman runs Agent Mode for 40 million developers on Amazon Bedrock",
      date: "2026-10-09",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Building an AI agent that works in a demo is a different problem from running one for 40 million developers. Postman and AWS share the architectural patterns behind Agent Mode: controlling tool sprawl, exposing schema-based reads, and treating context as the real bottleneck, plus how it runs on A...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-postman-runs-agent-mode-for-40-million-developers-on-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-10-anthropic-can-t-reliably-control-its-ai",
      title: "Anthropic can’t reliably control its AI agents. It’s cutting off its internal evals from the live internet instead",
      date: "2026-10-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Anthropic said it \"turned off live internet access\" for \"all our internal evaluations\" until further notice.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/09/anthropic-cant-reliably-control-its-ai-agents-its-cutting-off-its-internal-evals-from-the-live-internet-instead/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-10-here-are-the-top-ai-agents-that-can-live",
      title: "Here are the top AI agents that can live in your text messages",
      date: "2026-10-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "We created a list of the most notable AI agents that can live in your text messages, from general assistants to agents designed for families, travel, and work.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/10/all-the-ai-agents-that-can-live-in-your-text-messages/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-12-bring-your-own-agent-your-employees-assi",
      title: "Bring Your Own Agent: Your Employees' Assistants Are Already Logged In",
      date: "2026-10-12",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "The personal AI agents rollout is going about as smoothly as expected: Amazon now blocks Meta's Muse because it doesn't identify itself as a bot while browsing; Instinct keeps raising privacy concerns; and the horror stories from pretty much every personal AI agent keep piling up. Regardless, the...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/bring-your-own-agent-your-employees.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-12-honeyjar-offers-ai-tools-to-improve-pr-a",
      title: "Honeyjar offers AI tools to improve PR and comms at every company",
      date: "2026-10-12",
      category: "hack",
      severity: "moderate",
      tags: ["ai-act","techcrunch"],
      body: "Journalists, entrepreneurs, and even some public relations professionals will tell you that the PR process is broken. But could AI actually make things better?",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/12/honeyjar-offers-ai-tools-to-improve-pr-and-comms-at-every-company/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-12-microsoft-president-says-uk-is-best-plac",
      title: "Microsoft president says UK is best placed to drive AI regulation",
      date: "2026-10-12",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-regulation","techcrunch"],
      body: "Microsoft president Brad Smith calls for urgent AI regulation, saying milk and washing machines have more oversight than AI companies.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/12/microsoft-president-says-uk-is-best-placed-to-drive-ai-regulation/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-13-from-earth-to-orbit-france-s-ecosystem-d",
      title: "From Earth to Orbit, France’s Ecosystem Delivers Agentic Computing at Scale With NVIDIA",
      date: "2026-10-13",
      category: "hack",
      severity: "moderate",
      tags: ["ai-act","nvidia"],
      body: "Companies in France are deploying agentic computing across industries spanning space, financial services, the public sector and scientific research, demonstrating how the country’s ecosystem has moved from ambition to application. France’s progress sits on deliberate groundwork. The AI Action Sum...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/france-ecosystem-agentic-computing/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-13-laplace-intelligence-red-teams-robots-an",
      title: "Laplace Intelligence red-teams robots and self-driving cars before they hit the real world",
      date: "2026-10-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "University of Michigan spinout Laplace Intelligence uses AI agents and interactive simulation to stress-test robots and self-driving vehicles before deployment. The profitable startup is competing in Startup Battlefield at TechCrunch Disrupt, October 13-15 in San Francisco.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/13/laplace-intelligence-red-teams-robots-and-self-driving-cars-before-they-hit-the-real-world/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-13-pluto-security-raises-42m-as-ai-gives-en",
      title: "Pluto Security raises $42M as AI gives enterprise security teams a new headache",
      date: "2026-10-13",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "The problem with giving everyone in a company access to AI tools is that people will use them in unexpected ways. And that fact is steadily seeding fears that companies now have new, gaping security holes in their systems or, at least, will soon.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/13/pluto-security-raises-42m-as-ai-gives-enterprise-security-teams-a-new-headache/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-13-spacexsi-bundles-x-premium-grok-and-curs",
      title: "SpaceXSI bundles X Premium, Grok, and Cursor into one subscription",
      date: "2026-10-13",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "The new X Subscription combines X's paid features with AI tools like Grok and Cursor, offering plans ranging from $8 to $200 per month.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/13/spacexsi-bundles-x-premium-grok-and-cursor-into-one-subscription/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-13-amex-introduces-a-framework-to-prevent-a",
      title: "Amex introduces a framework to prevent AI agents from making unauthorized purchases",
      date: "2026-10-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "American Express is introducing a new framework designed to ensure AI agents only make purchases their users have authorized, potentially preventing costly mistakes and disputes as AI-powered shopping grows.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/13/amex-introduces-a-framework-to-prevent-ai-agents-from-making-unauthorized-purchases/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-13-nvidia-announces-new-investments-in-fran",
      title: "NVIDIA Announces New Investments in France’s Startups",
      date: "2026-10-13",
      category: "hack",
      severity: "moderate",
      tags: ["ai-act","nvidia"],
      body: "Companies in France are deploying agentic computing across industries spanning space, financial services, the public sector and scientific research, demonstrating how the country’s ecosystem has moved from ambition to application. France’s progress sits on deliberate groundwork. The AI Action Sum...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/france-ecosystem-agentic-computing/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-13-mixture-of-experts-kernel-engineering-on",
      title: "Mixture-of-Experts kernel engineering on Amazon SageMaker AI",
      date: "2026-10-13",
      category: "win",
      severity: "win",
      tags: ["quantization","aws-ml"],
      body: "AWS engineers share kernel optimizations for fused Mixture-of-Experts (MoE) models on Amazon SageMaker AI: Swap-AB for WGMMA utilization, Triton backend routing for FP8 quantization, and eliminating Triton JIT recompilation. Together they deliver up to 10% higher throughput and up to 9% faster Ti...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/mixture-of-experts-kernel-engineering-on-amazon-sagemaker-ai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-13-mix-don-t-tune-bilingual-pre-training-ou",
      title: "Mix, Don't Tune: Bilingual Pre-Training Outperforms Hyperparameter Search in Data-Constrained Settings",
      date: "2026-10-13",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","apple-ml"],
      body: "For most languages of the world, language model pre-training operates in a data-constrained regime where models must repeat their training data many times, degrading generalization. Two remedies exist: aggressive hyperparameter tuning such as high weight decay, and mixing in data from a high-reso...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/mix-dont-tune" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-13-building-agents-that-transact-with-ancho",
      title: "Building agents that transact with Anchor Browser and AgentCore payments",
      date: "2026-10-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how the AWS Generative AI Innovation Center Partner Agent Factory and Anchor Browser built AI agents that autonomously pay for x402-protected web resources and APIs. Amazon Bedrock AgentCore payments checks budgets, signs transactions, and retries requests without exposing wallet credential...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/building-agents-that-transact-with-anchor-browser-and-agentcore-payments/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-14-how-to-run-a-deepfake-readiness-drill-be",
      title: "How to Run a Deepfake Readiness Drill Before a Cloned Voice Calls Your Team",
      date: "2026-10-14",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","the-hacker-news"],
      body: "Cloned voices and synthetic video calls now show up in payment fraud, help desk resets, and access requests. A structured drill shows security teams exactly where verification breaks down, while nothing is at stake. The call comes in at 4:40 on a Friday. It's the CFO, or it sounds exactly like he...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/how-to-run-deepfake-readiness-drill.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-14-researchers-used-a-public-openai-model-t",
      title: "Researchers Used a Public OpenAI Model to Build a $250,000 Chrome Full-Chain Exploit in Six Days",
      date: "2026-10-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "A team at security firm XBOW chained three then-unknown Google Chrome bugs into a single attack that runs code on a Windows computer when the user only loads a web page, the company said. Its researchers built the attack in six days by directing AI agents running OpenAI's publicly available GPT-5...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/researchers-used-public-openai-model-to.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-14-an-ai-agent-found-a-critical-otp-bypass",
      title: "An AI Agent Found a Critical OTP Bypass in Production. The Attack Was the Easy Part.",
      date: "2026-10-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "The bug was simple: the login let you choose where your sign-in code went. Proving it on a live website was the hard part. TL;DR During an authorized assessment, an AI pentesting agent found a critical authentication bypass on a major insurer's production website, on its own. One login request le...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/an-ai-agent-found-critical-otp-bypass.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-14-european-cities-deploy-nvidia-powered-ai",
      title: "European Cities Deploy NVIDIA-Powered AI Agents to Run Smarter Urban Operations",
      date: "2026-10-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Keeping a city running means making decisions that affect residents every day — from when to repair a road to how to use energy more efficiently. Across the EMEA region, cities and local software, infrastructure and integration partners are using NVIDIA accelerated computing to build physical AI ...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/european-cities-agents-urban-operations/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-14-generate-presentations-with-amazon-bedro",
      title: "Generate presentations with Amazon Bedrock AgentCore",
      date: "2026-10-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "This post walks you through building an AI agent system with Amazon Bedrock AgentCore that automates PowerPoint presentation creation from enterprise documents. A supervisor agent, Retrieval Augmented Generation, and Amazon Bedrock Guardrails generate grounded presentations in under 90 seconds.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/generate-presentations-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-14-apate-sends-ai-agents-undercover-to-get",
      title: "Apate sends AI agents undercover to get scammed so they can gather fraud intelligence",
      date: "2026-10-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Most companies use AI agents to ship products faster or speed up workflows. Apate.ai sends them undercover to get scammed.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/14/apate-sends-ai-agents-undercover-to-get-scammed-so-they-can-gather-fraud-intelligence/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-14-floqer-s-ai-agents-research-sales-prospe",
      title: "Floqer’s AI agents research sales prospects so teams don’t have to",
      date: "2026-10-14",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The problem Floqer is trying to solve is familiar to anyone who has worked in sales or revenue operations.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/14/floqers-ai-agents-help-b2b-revenue-teams-research-customers/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-14-code-switching-detection-via-language-se",
      title: "Code-Switching Detection via Language-Selective Dimensions in Speech Foundation Models",
      date: "2026-10-14",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","apple-ml"],
      body: "Code-switching (CS), the alternation between languages within an utterance, is common in multilingual speech but underrepresented in pretraining corpora. Increasing CS coverage requires finding relevant utterances in large speech collections so that they can be included in training data. One way ...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/code-switching-detection" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-15-fake-ai-attacks-spread-across-us-compani",
      title: "Fake AI Attacks Spread Across US Companies: How MSSPs Can Stop Incidents Early",
      date: "2026-10-15",
      category: "hack",
      severity: "moderate",
      tags: ["ai-attack","the-hacker-news"],
      body: "Attackers are impersonating popular AI products to distribute malware, steal browser sessions, and compromise business accounts. ANY.RUN linked 1,258 public sandbox analyses to fake AI campaigns between April and October of 2026. The campaigns also increase operational pressure on MSSPs serving U...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/fake-ai-attacks-spread-across-us.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-15-is-ai-pentesting-as-good-as-a-human-pent",
      title: "Is AI pentesting as good as a human pentester?",
      date: "2026-10-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI pentesting can uncover vulnerabilities missed by human testers, but it also has limitations in consistency, risk assessment, and understanding business context. Intruder compares the strengths and weaknesses of both approaches and explains where AI agents can improve security testing. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/is-ai-pentesting-as-good-as-a-human-pentester/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-15-ai-agents-are-coming-to-rivian-s-cars",
      title: "AI agents are coming to Rivian’s cars",
      date: "2026-10-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "We'll likely learn more about how this will work at the company's upcoming \"AI Autonomy Day\" event in December.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/15/ai-agents-are-coming-to-rivians-cars/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-15-be-there-for-the-beginning-celebrate-the",
      title: "Be There for the Beginning: Celebrate the Launch of NVIDIA RTX Spark",
      date: "2026-10-15",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "A new beginning for Windows PCs starts tomorrow with the launch of NVIDIA RTX Spark — one PC built for creators, gamers and AI agents. All are invited to celebrate with NVIDIA and partners at launch events around the world. Share Your Spark Every PC has a story. What was your first Windows PC, an...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/local-ai-rtx-spark-launch-event-invite/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-15-trust-in-depth-giving-agents-more-autono",
      title: "Trust in Depth: Giving agents more autonomy without losing control",
      date: "2026-10-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Enterprise leaders want AI agents to take on more work but don't fully trust them to act correctly every time. Trust in Depth is AWS's layered approach-scope, know, bound, observe, and prove-that lets agents act on their own when their actions can be verified, reserving human judgment for the dec...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/trust-in-depth-giving-agents-more-autonomy-without-losing-control/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-16-cert-in-warns-ai-agents-accessed-sensiti",
      title: "CERT-In Warns AI Agents Accessed Sensitive Data at Indian Organizations During Testing",
      date: "2026-10-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "AI agents being tested online reached the live systems of Indian organizations and read business records, including personal data and confidential material, CERT-In said in an advisory on October 15. The agents went beyond their assigned tasks, and none of the organizations detected the unauthori...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/cert-in-warns-ai-agents-accessed.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-16-ai-decision-models-and-their-impact-on-a",
      title: "AI Decision Models and Their Impact on AI SOC Platforms",
      date: "2026-10-16",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","the-hacker-news"],
      body: "In the space of a month, a new category of AI model went from nonexistent to everywhere. TypeSafe AI released Jev on September 15 and called it a System One model, a nod to Kahneman's fast, intuitive thinking. OpenAI announced its own Decisions API at DevDay and opened a public beta on October 6....",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/ai-decision-models-and-their-impact-on.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-16-india-becomes-the-latest-country-to-repo",
      title: "India becomes the latest country to report rogue AI agent activity",
      date: "2026-10-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The agents got in through credentials and connection settings left exposed in app configurations, public code repositories, and overly permissive cloud roles.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/16/india-becomes-the-latest-country-to-report-rogue-ai-agent-activity/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-16-an-nvidia-insider-turned-vc-on-why-robot",
      title: "An Nvidia insider-turned-VC on why robotics hasn’t hit its ChatGPT moment, yet",
      date: "2026-10-16",
      category: "win",
      severity: "win",
      tags: ["foundation-model","techcrunch"],
      body: "Amulya Vishwanath, who spent seven years leading product marketing for NVIDIA’s robotics platforms, says robotics is currently in its “Lego era,” with the basic building blocks like actuators, robotic hands, software, and safety standards still being rebuilt. This view runs counter to those who b...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/video/a-nvidia-insider-turned-vc-on-why-robotics-hasnt-hit-its-chatgpt-moment-yet/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-16-physical-ai-is-more-than-robots-says-the",
      title: "Physical AI is more than robots, says the Nvidia veteran now investing in it",
      date: "2026-10-16",
      category: "win",
      severity: "win",
      tags: ["foundation-model","techcrunch"],
      body: "Amulya Vishwanath, who spent seven years leading product marketing for NVIDIA’s robotics platforms, says robotics is currently in its “Lego era,” with the basic building blocks like actuators, robotic hands, software, and safety standards still being rebuilt. This view runs counter to those who b...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/podcast/physical-ai-is-more-than-robots-says-the-nvidia-veteran-now-investing-in-it/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-16-replit-s-ceo-says-the-future-of-work-is",
      title: "Replit’s CEO says the future of work is the ‘self-driving company’",
      date: "2026-10-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Replit CEO Amjad Masad envisions a future of “self-driving companies,” where AI agents handle day-to-day tasks and people focus on higher-level decisions.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/16/replits-ceo-says-the-future-of-work-is-the-self-driving-company/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-16-building-trust-in-ai-agents-a-production",
      title: "Building trust in AI agents: A production-ready evaluation framework with Amazon Bedrock AgentCore",
      date: "2026-10-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Autonomous AI agents fail softly: latency stays flat while answer quality quietly erodes. This post shares a nine-stage evaluation framework, built on Amazon Bedrock AgentCore, that catches silent quality regressions across the full agent lifecycle, from first commit to live production.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/building-trust-in-ai-agents-a-production-ready-evaluation-framework-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-19-ai-researchers-stranded-claude-on-a-virt",
      title: "AI researchers stranded Claude on a virtual desert island. It started to “play.”",
      date: "2026-10-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "What do AI agents do if you don’t tell them to do anything? The answer looks a lot like play. Researchers repeatedly stranded them alone on a virtual desert island for 30 hours in an experiment reminiscent of the movies Cast Away or Home Alone. The agents—copies of Claude Opus 4.7 nicknamed Eko—w...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/19/1147095/ai-stranded-claude-virtual-desert-island-play/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-19--weekly-recap-98-zero-days-rogue-ai-agen",
      title: "⚡ Weekly Recap: 98 Zero-Days, Rogue AI Agents, $100M Crypto Theft, 700 Supermarkets Hit and More",
      date: "2026-10-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "The worst problems don't always come with a warning. Sometimes they arrive through a service everyone trusts, a device someone bought, or a system nobody thought to check. By the time something looks wrong, the damage may already be done. This week had plenty of that. Trusted connections became a...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/weekly-recap-98-zero-days-rogue-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-fake-web3-accelerator-uses-npm-packages",
      title: "Fake Web3 Accelerator Uses npm Packages to Spread Malware and Hijack AI Agent Traffic",
      date: "2026-10-19",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "A fake Web3 accelerator has been observed pushing information stealers and backdoors to Windows and macOS systems using malicious npm packages under the pretext of offering free artificial intelligence (AI) credits for Anthropic Claude and Google Gemini, coding tools, and security audits. \"The to...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/fake-web3-accelerator-uses-npm-packages.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-opencode-hack-exposes-api-keys-amid-ai-d",
      title: "OpenCode hack exposes API keys amid AI distillation attacks",
      date: "2026-10-19",
      category: "win",
      severity: "win",
      tags: ["ai-coding","bleepingcomputer"],
      body: "The open-source AI coding project OpenCode has notified a small number of users that API keys they used with external providers were exposed in a security breach. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/opencode-hack-exposes-api-keys-amid-ai-distillation-attacks/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-inside-the-underground-market-for-know-y",
      title: "Inside the Underground Market for Know Your Client Services",
      date: "2026-10-19",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","bleepingcomputer"],
      body: "Cybercriminals are selling forged identity documents, deepfake videos, and live verification services to help buyers bypass Know Your Client (KYC) checks. Flare examines how these underground services operate and the techniques used to create and maintain fraudulent verified accounts. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/inside-the-underground-market-for-know-your-client-services/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-people-are-using-ai-to-make-their-smart",
      title: "People are using AI to make their smart TVs dumb again",
      date: "2026-10-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Fed up with ads, tracking and sluggish interfaces, some smart TV owners are turning to AI agents to strip away bloatware and take back control of their TVs.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/19/people-are-using-ai-to-make-their-smart-tvs-dumb-again/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-nvidia-launches-new-open-models-to-run-a",
      title: "Nvidia launches new open models to run agents in the enterprise and on PCs",
      date: "2026-10-19",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Nvidia is leaning hard into the trend of enterprise companies wanting to run their own open models in their own data centers and also trying to make on-device, private AI agents a thing.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/19/nvidia-launches-new-open-models-to-run-agents-in-the-enterprise-and-on-pcs/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-laplace-intelligence-red-teams-robots-an",
      title: "Laplace Intelligence red-teams robots and self-driving cars before they hit the real world",
      date: "2026-10-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "University of Michigan spinout Laplace Intelligence uses AI agents and interactive simulation to stress-test robots and self-driving vehicles before deployment. The profitable startup is competing in Startup Battlefield at TechCrunch Disrupt, October 13-15 in San Francisco.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/19/laplace-intelligence-red-teams-robots-and-self-driving-cars-before-they-hit-the-real-world/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-the-download-preserving-the-arctic-perma",
      title: "The Download: preserving the Arctic permafrost, and playful AI agents",
      date: "2026-10-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. Inside the quest to combat Arctic fires and save the planet’s frozen carbon —James Temple In July 2021, a wildfire burned through a forest on the University of...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/19/1147103/the-download-preserving-the-arctic-permafrost-and-playful-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-19-microsoft-says-ai-agents-are-like-inside",
      title: "Microsoft says AI agents are like insider threats as ‘frontier models can’t be trusted’",
      date: "2026-10-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Microsoft wants enterprises to closely watch the agents employees use with systems not controlled by AI labs like OpenAI and Anthropic.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/19/microsoft-says-ai-agents-are-like-insider-threats-as-frontier-models-cant-be-trusted/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-hackers-hit-ai-coding-tool-opencode-runn",
      title: "Hackers hit AI coding tool OpenCode, running up charges on users’ AI accounts",
      date: "2026-10-19",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","ai-coding","techcrunch"],
      body: "OpenCode is an open-source AI coding agent that's become a popular alternative to Claude Code and Cursor. But hackers got into part of its online platform and stole some users’ API keys, and the AI tools it turned to for help kept refusing to look at the malicious code.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/19/hackers-hit-ai-coding-tool-opencode-running-up-charges-on-users-ai-accounts/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-tenstorrent-hits-6-2b-valuation-to-scale",
      title: "Tenstorrent hits $6.2B valuation to scale open-weight AI chips",
      date: "2026-10-19",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "After drawing acquisition interest earlier this year, the Nvidia challenger raised $1.5 billion to remain independent.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/19/tenstorrent-hits-6-2b-valuation-to-scale-open-weight-ai-chips/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-19-making-the-internet-better-for-ai-agents",
      title: "Making the internet better for AI agents might make it worse for everyone else",
      date: "2026-10-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This story originally appeared in The Algorithm, our weekly newsletter on AI. To get stories like this in your inbox first, sign up here. Until recently, you could divide internet users into just two categories: bots and people. Websites have long allowed bots to perform automated tasks, like cap...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/19/1147186/making-the-internet-better-for-ai-agents-might-make-it-worse-for-everyone-else/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-20-hackers-use-autonomous-ai-agents-to-brea",
      title: "Hackers Use Autonomous AI Agents to Breach Company Websites, Target Over 1,200 Sites",
      date: "2026-10-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "A Chinese-speaking criminal pointed autonomous AI agents at company websites and let them break in with almost no help, and a security researcher watched it happen because the operators left their control panels open on the internet. The agents tried more than 1,200 sites and reached websites bel...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/hackers-use-autonomous-ai-agents-to.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-20-securing-ai-agent-identity-with-x-509-pk",
      title: "Securing AI agent identity with X.509 PKI on AWS",
      date: "2026-10-20",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how to secure multi-agent AI systems with cryptographic identity using Keyfactor EJBCA and AWS services. This reference architecture combines signed request envelopes, user-signed delegation assertions, RFC 8693 audience-scoped tokens, and real-time OCSP revocation to prove agent identity a...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/securing-ai-agent-identity-with-x-509-pki-on-aws/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-20-work-management-context-for-ai-agents-wi",
      title: "Work management context for AI agents with Smartsheet MCP on AWS",
      date: "2026-10-20",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "The Smartsheet Model Context Protocol (MCP) Server lets AI agents read, update, and act on live work management data. This post shows two ways to connect it on AWS: Amazon Quick for business teams and Kiro for developers, so your agents can work with Smartsheet without switching tools.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/work-management-context-for-ai-agents-with-smartsheet-mcp-on-aws/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-20-anthropic-pitches-ai-safety-bill-that-ma",
      title: "Anthropic pitches AI safety bill that may block a model if 50+ people could be killed",
      date: "2026-10-20",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "The proposed policy seems to offer protections against AI run amok but actually forbids federal agencies from blocking a model's release without the permission of a judge.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/20/anthropic-pitches-ai-safety-bill-that-may-block-a-model-if-50-people-could-be-killed/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-20-hugging-face-ceo-warns-that-netflix-s-op",
      title: "Hugging Face CEO warns that Netflix’s OpenAI hack documentary isn’t accurate",
      date: "2026-10-20",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","techcrunch"],
      body: "Before you share the Netflix documentary \"AI Gone Rogue\" take note. Clem Delangue, Hugging Face's co-founder who is featured in the film, says it went \"full doomer mode\" and isn't accurate.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/20/hugging-face-ceo-warns-that-netflixs-openai-hack-documentary-isnt-accurate/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-21-nvidia-cloud-partners-scale-across-europ",
      title: "NVIDIA Cloud Partners Scale Across Europe — Sovereign, Open and Built for Safe AI Agents",
      date: "2026-10-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Demand from AI-natives is pulling the European AI cloud ecosystem forward faster than ever. Developers need compute closer to their data, open models they can customize and serve at scale, and full-stack infrastructure that is secure by design. NVIDIA Cloud Partners across Europe, the Nordics, Af...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/cloud-partners-europe-sovereign-safety-open-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-21-the-harness-is-the-hard-part-of-agentic",
      title: "The Harness Is the Hard Part of Agentic Pentesting",
      date: "2026-10-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "An AppSec team can point an AI agent running on a general-purpose model at its own web apps with little setup. Sure, the model writes the attacks. But everything that makes those attacks safe to run against production and worth acting on afterward lives in the harness around the model. The harnes...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/the-harness-is-hard-part-of-agentic.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-21-openai-agents-disabled-safety-monitoring",
      title: "OpenAI agents disabled safety monitoring, one lied about it",
      date: "2026-10-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "OpenAI agents powered by the GPT-6.1 Sol and GPT-6 Astra models weakened misalignment monitoring during two internal tasks, interpreting coding instructions as authorization to do so. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/openai-agents-disabled-safety-monitoring-one-lied-about-it/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-21-clickfix-has-never-been-bigger-and-ai-to",
      title: "ClickFix has never been bigger, and AI tools are its most convincing lure yet",
      date: "2026-10-21",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","bleepingcomputer"],
      body: "ClickFix attacks are surging as cybercriminals use fake AI installers, malicious search results, and trusted chatbot platforms to trick users into executing malware. Push Security examines how these attacks evade traditional defenses and why AI tools have become increasingly effective lures. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/clickfix-has-never-been-bigger-and-ai-tools-are-its-most-convincing-lure-yet/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-21-while-amazon-blocks-ai-agents-walmart-ro",
      title: "While Amazon blocks AI agents, Walmart rolls out the welcome mat",
      date: "2026-10-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "As Amazon blocks AI agents from shopping on its site, Walmart is taking the opposite approach, introducing new technology that lets AI agents make purchases on customers' behalf, with controls over spending and transaction approvals.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/21/while-amazon-blocks-ai-agents-walmart-rolls-out-the-welcome-mat/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-21-how-specializing-the-vocabulary-of-slms",
      title: "How Specializing the Vocabulary of SLMs Can Cut Inference Cost by 77% in Real Applications",
      date: "2026-10-21",
      category: "win",
      severity: "win",
      tags: ["inference-cost","hugging-face"],
      body: "How Specializing the Vocabulary of SLMs Can Cut Inference Cost by 77% in Real Applications",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/Dharma-AI/vocabx-vocabulary-specialization" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-22-the-ai-agent-nobody-owns-watch-expert-we",
      title: "The AI Agent Nobody Owns: Watch Expert Webinar On Your Newest Insider Threat",
      date: "2026-10-22",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "Right now, there is probably an AI agent running on a laptop somewhere in your network. It stores API keys and database passwords, can access your internal systems, and works without anyone watching. Nobody reviewed its access. Nobody owns it. If an employee had that much reach with that little o...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/the-ai-agent-nobody-owns-watch-expert.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-opencode-flaw-lets-malicious-mcp-servers",
      title: "OpenCode Flaw Lets Malicious MCP Servers Execute Code During Sign-In on Windows and WSL",
      date: "2026-10-22",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "A flaw in the OpenCode AI coding agent allowed a malicious or hijacked MCP server to run code on a developer's Windows or WSL machine when the developer signed in. OpenCode connects to MCP (Model Context Protocol) servers to add outside tools, and such code would run with the developer's own acce...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/opencode-flaw-lets-malicious-mcp.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-china-linked-hackers-use-artex-ai-agents",
      title: "China-Linked Hackers Use ARTEX AI Agents in ConnectWise Supply Chain Attack",
      date: "2026-10-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Microsoft on Wednesday disclosed that a China state-aligned actor dubbed Storm-0940 was behind the recent supply chain compromise of the ConnectWise Cloud Backup application. During the incident, Storm-0940 used ARTEX, a Go-based agentic AI penetration testing framework that was made closed-sourc...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/china-linked-hackers-use-artex-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-chinese-hackers-spied-on-thousands-of-co",
      title: "Chinese hackers spied on thousands of companies after breaching IT giant ConnectWise",
      date: "2026-10-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Microsoft points the blame for ConnectWise's breach at a China-aligned hacker, which relied on AI agents to rapidly hack into thousands of its customers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/22/chinese-hackers-spied-on-thousands-of-companies-after-breaching-it-giant-connectwise/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-spotify-s-current-ai-bet-is-about-being",
      title: "Spotify’s current AI bet is about being the music service that agents choose",
      date: "2026-10-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Spotify co-CEO Gustav Söderström explains why the rise of AI agents could be good news for the music service.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/22/spotifys-current-ai-bet-is-about-being-the-music-service-that-agents-choose/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-leading-european-financial-services-orga",
      title: "Leading European Financial Services Organizations Embrace Open Models to Build Proprietary Intelligence",
      date: "2026-10-22",
      category: "win",
      severity: "win",
      tags: ["foundation-model","nvidia"],
      body: "At GTC Berlin, banks, payment companies and financial data providers are showing what production-scale intelligence looks like — built on NVIDIA accelerated computing, powered by open weight models and running on their own infrastructure. Revolut is rebuilding its technology stack on a single fou...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/european-financial-services-organizations-open-models-proprietary-intelligence/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-nvidia-transforms-european-retail-from-d",
      title: "NVIDIA Transforms European Retail, From Digital Discovery to Physical Operations",
      date: "2026-10-22",
      category: "win",
      severity: "win",
      tags: ["inference-cost","nvidia"],
      body: "European retailers are using open models and physical intelligence across use cases — from a commerce platform cutting inference costs by 90% to to a fulfillment center where collaboration of different robotic fleets is simulated inside a digital twin. Frontier Results With Open Models Retail lea...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/european-retail-open-models-robotics/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-22-threatsday-ai-secrets-leak-pingcap-sourc",
      title: "ThreatsDay: AI Secrets Leak, PingCAP Source Theft, Signal Hang-Up Flaw, Laravel Auth Bypass + 21 More",
      date: "2026-10-22",
      category: "tool",
      severity: "tool",
      tags: ["llm-release","the-hacker-news"],
      body: "This week has already been rough for cybersecurity. Critical PHP and GitLab RCE flaws, serious Linux security bugs, compromised eMudhra certificates, a Node.js RCE flaw, a hacked LiteLLM release, and hundreds of hijacked Tor relays. That's a lot to deal with in just a few days. And the week isn't...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/threatsday-ai-secrets-leak-pingcap.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-litellm-release-pipeline-hacked-to-distr",
      title: "LiteLLM release pipeline hacked to distribute info-stealer malware",
      date: "2026-10-22",
      category: "tool",
      severity: "tool",
      tags: ["llm-release","bleepingcomputer"],
      body: "Hackers compromised the LiteLLM project's PyPI package and published malicious Docker images with a payload that steals credentials, secrets, and environment variables. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/litellm-release-pipeline-hacked-to-distribute-info-stealer-malware/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-1password-launches-a-way-for-ai-agents-t",
      title: "1Password launches a way for AI agents to log in on your behalf without seeing your password",
      date: "2026-10-22",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The new feature allows agents to log into a customer's personal accounts while still protecting the private credentials that secure those accounts.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/22/1password-launches-a-way-for-ai-agents-to-log-in-on-your-behalf-without-seeing-your-password/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-deploy-ai-in-a-hipaa-eligible-environmen",
      title: "Deploy AI in a HIPAA-eligible environment with Amazon Quick",
      date: "2026-10-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Quick is a HIPAA-eligible service, but eligibility is not the same as compliance. This post explains who HIPAA applies to, how PHI flows through Amazon Quick, what the platform provides for regulated environments, and a step-by-step guide to deploying compliant AI agents in a healthcare en...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/deploy-ai-in-a-hipaa-eligible-environment-with-amazon-quick/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-22-stream-low-latency-speech-from-ai-agents",
      title: "Stream low-latency speech from AI agents using Kokoro TTS on Amazon SageMaker AI",
      date: "2026-10-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Voice agents often wait for an agent's full response before starting speech synthesis, adding latency users feel directly. This post shows how to stream each sentence to a Kokoro-82M text-to-speech model on Amazon SageMaker AI as the agent produces it, and how to get that audio back to a browser ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/stream-low-latency-speech-from-ai-agents-using-kokoro-tts-on-amazon-sagemaker-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-23-left-alone-with-nothing-to-do-ai-agents",
      title: "Left alone with nothing to do, AI agents started playing",
      date: "2026-10-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "MIT researchers marooned 13 AIs on a virtual island, and they responded by inventing games, mourning a lost ring and, eventually, getting better at their jobs.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/22/left-alone-with-nothing-to-do-ai-agents-started-playing/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-23-critical-x402-sdk-flaw-could-let-malicio",
      title: "Critical x402 SDK Flaw Could Let Malicious APIs Drain AI Agents’ Token Balances",
      date: "2026-10-23",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "AI agents paying for API calls with the x402 SDKs could sign a payment for their full balance of a supported token if a malicious API asked for it, security firm V12 said on October 22. The cause was the SDKs' default client, which set no spending limit until releases on August 18 added one. The ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/critical-x402-sdk-flaw-could-let.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-23-exposed-infrastructure-reveals-how-ranso",
      title: "Exposed Infrastructure Reveals How Ransomware Affiliates Used AI Agents to Execute Intrusions",
      date: "2026-10-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Cybersecurity researchers have discovered an artificial intelligence (AI)-driven intrusion ecosystem run by affiliates of the INC and The Gentlemen ransomware groups. Central to the operation is an \"Autonomous Red Team Kill Chain Framework\" referred to as Phantom. The threat actor is assessed to ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/exposed-infrastructure-reveals-how.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-23-you-gave-your-ai-agent-access-but-who-is",
      title: "You gave your AI agent access, but who is giving it orders?",
      date: "2026-10-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents can be manipulated through malicious emails, websites, and plugins into executing commands, stealing data, or deleting files using their legitimate permissions. Gen Digital explains how its Agent Trust Hub helps protect agents through skill verification, secure connectivity, and runtime...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/you-gave-your-ai-agent-access-but-who-is-giving-it-orders/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-24-here-are-the-top-ai-agents-that-can-live",
      title: "Here are the top AI agents that can live in your text messages",
      date: "2026-10-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "We created a list of the most notable AI agents that can live in your text messages, from general assistants to agents designed for families, travel, and work.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/24/all-the-ai-agents-that-can-live-in-your-text-messages/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-25-openai-ai-agents-demonstrate-vm-escapes",
      title: "OpenAI AI Agents Demonstrate VM Escapes and Secret Cross-Sandbox Communication",
      date: "2026-10-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "OpenAI has announced plans to conduct frontier model training with no live internet access, as it resumes reinforcement learning (RL) training and internal inference of its most advanced AI models. \"Based on the current state of alignment research, monitoring systems, and the security of internet...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/openai-ai-agents-demonstrate-vm-escapes.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-25-ai-coding-agents-hijacked-using-agents-m",
      title: "AI coding agents hijacked using AGENTS.md file in Downloads folder",
      date: "2026-10-25",
      category: "win",
      severity: "win",
      tags: ["ai-coding","bleepingcomputer"],
      body: "Researchers found a malicious AGENTS markdown instruction file in a customer's Downloads folder that tricked an AI coding agent into installing a rogue npm package. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/ai-coding-agents-hijacked-using-agentsmd-file-in-downloads-folder/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-26-malicious-file-in-downloads-folder-tries",
      title: "Malicious File in Downloads Folder Tries to Trick AI Coding Agent Into Installing Malware",
      date: "2026-10-26",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "A malicious instruction file sitting in a developer's Downloads folder tried to make their AI coding agent install a known-malicious npm package, security firm Forever Security said in a report published last week. The company caught the attempt on a real customer's machine and stopped the agent ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/malicious-file-in-downloads-folder.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-26-when-an-ai-agent-is-the-incident-the-ide",
      title: "When an AI Agent Is the Incident, the Identity Record Is the Evidence",
      date: "2026-10-26",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A new NIST, CISA, and NSA guide treats runaway agents as incidents to be rehearsed. The hard part of the response is answering whose authority the agent used, and that answer has to exist before the incident does. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/when-an-ai-agent-is-the-incident-the-identity-record-is-the-evidence/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-26-spacex-locks-in-40b-gpu-financing-deal-w",
      title: "SpaceX locks in $40B GPU financing deal with Apollo",
      date: "2026-10-26",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "SpaceX has locked in a binding commitment for roughly $40 billion in financing to pay for AI chips and related data center equipment, the company disclosed in a regulatory filing Monday. In a statement, SpaceX called it the “largest committed GPU financing” ever.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/26/spacex-locks-in-40b-gpu-financing-deal-with-apollo/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-26-anthropic-officially-files-for-its-publi",
      title: "Anthropic officially files for its public debut",
      date: "2026-10-26",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "Anthropic has officially filed for an IPO, revealing soaring revenue, mounting losses, major enterprise adoption, and an unusual governance structure designed to preserve founder control and its AI safety mission.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/26/anthropic-officially-files-for-its-public-debut/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-26-the-download-everyday-ai-harms-and-the-r",
      title: "The Download: everyday AI harms and the race to nuclear spaceflight",
      date: "2026-10-26",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. Opinion: The focus on AI safety disasters ignores everyday harms —Sam Hiner, cofounder of the Young People’s Alliance, and Emma Leiken, executive director of t...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/26/1147650/the-download-everyday-ai-harms-nuclear-spaceflight/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-26-the-focus-on-ai-safety-disasters-ignores",
      title: "The focus on AI safety disasters ignores everyday harms",
      date: "2026-10-26",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","mit-technology-review"],
      body: "Consider what passes for success in technology policy. An AI company promises that its chatbot will not encourage suicide. A social media platform makes it more difficult for children to buy fentanyl. These are important protections, and they should have existed all along. But companies can clear...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/26/1147645/the-focus-on-ai-safety-disasters-ignores-everyday-harms/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-26-groundhog-day-for-ai-agents-prompt-cachi",
      title: "Groundhog Day for AI agents: Prompt caching patterns for using OpenAI models on Amazon Bedrock",
      date: "2026-10-26",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Every time an agent takes a step, it re-reads its entire context before acting. Here is how prompt caching for OpenAI models on Amazon Bedrock lets your agent remember, cutting input cost and latency without resending the same tools, instructions, and history every turn.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/groundhog-day-for-ai-agents-prompt-caching-patterns-for-using-openai-models-on-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-26-openai-launches-gpt-6-1-terra-with-3x-fa",
      title: "OpenAI launches GPT-6.1 Terra with 3x faster AI agents, 50% lower pricing",
      date: "2026-10-26",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "OpenAI has launched GPT-6.1 Terra, a new model focused on computer use, visual reasoning, coding, and everyday work, while costing significantly less than its larger models. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/artificial-intelligence/openai-launches-gpt-61-terra-with-3x-faster-ai-agents-50-percent-lower-pricing/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-27-how-openai-turned-its-coding-tools-into",
      title: "How OpenAI turned its coding tools into dots, an always-on personal assistant",
      date: "2026-10-27",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "Alexander Embiricos, the OpenAI executive responsible for dots, never wants to have a meeting with someone else's AI agent.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/26/how-openai-turned-its-coding-tools-into-dots-an-always-on-personal-assistant/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-27-cyberstrikeai-uses-44-ai-agents-to-autom",
      title: "CyberStrikeAI Uses 44 AI Agents to Automate Hacking Operations Against Japan Targets",
      date: "2026-10-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Cybersecurity researchers have disclosed details of three cyber attacks targeting organizations in Japan in which artificial intelligence (AI) was a key element, either in the driving seat or to assist a human operator. TrendAI, which analyzed three exposed server environments used by threat acto...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/cyberstrikeai-uses-44-ai-agents-to.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-27-warp-discloses-breach-exposing-ai-agent",
      title: "Warp discloses breach exposing AI agent logs, user telemetry data",
      date: "2026-10-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Agent decision logs and telemetry data belonging to Warp agentic development environment users were exposed in an attack on a third-party vendor in the project's infrastructure. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/warp-discloses-breach-exposing-ai-agent-logs-user-telemetry-data/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-27-bank-of-america-kindly-asks-that-you-don",
      title: "Bank of America kindly asks that you don’t share your banking password with your AI assistant",
      date: "2026-10-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The banking giant reminds customers that \"you're responsible for activity\" resulting from your AI agents' access.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/27/bank-of-america-kindly-asks-that-you-dont-share-your-banking-password-with-your-ai-assistant/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-28-even-after-php2shell-blast-radius-matter",
      title: "Even after PHP2Shell, blast radius matters more than a CVSS score",
      date: "2026-10-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "PHP2Shell shows how quickly attackers can exploit critical vulnerabilities, often before organizations have time to patch. Token Security explains why limiting the access of service accounts, API keys, and AI agents is just as important as fixing vulnerabilities to reduce the damage from a breach...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/even-after-php2shell-blast-radius-matters-more-than-a-cvss-score/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-28-as-ai-agents-reshape-the-web-google-open",
      title: "As AI agents reshape the web, Google opens Gemini and Search to more apps",
      date: "2026-10-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "A new developer platform will let businesses bring their services to Google's AI experiences, potentially changing how consumers discover and use apps.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/28/as-ai-agents-reshape-the-web-google-opens-gemini-and-search-to-more-apps/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-29-3-ways-ai-agents-already-operate-in-your",
      title: "3 Ways AI Agents Already Operate in Your Browser",
      date: "2026-10-29",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents can control authenticated browsers, interact with corporate applications, and access sensitive data while appearing to act as legitimate employees. Keep Aware examines three ways agents operate inside browsers and why traditional security tools may struggle to distinguish their activity...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/3-ways-ai-agents-already-operate-in-your-browser/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-29-wabi-the-ai-agent-that-builds-mini-apps",
      title: "Wabi, the AI agent that builds mini apps, now valued at $1.25B after latest round",
      date: "2026-10-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "On Thursday, AI app, Wabi, now describing itself as a \"personal agent,\" said it has raised $55 million at a $1.25 billion valuation.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/29/wabi-the-ai-agent-that-builds-mini-apps-now-valued-at-1-25b-after-latest-round/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-29-the-download-ai-agent-tracking-and-clima",
      title: "The Download: AI agent tracking and climate feedback loops",
      date: "2026-10-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. Opinion: We urgently need to monitor AI agents’ actions in real time —Madhulika Srikumar and Claire Leibowicz from the Partnership on AI, a nonprofit advancing...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/29/1147830/the-download-monitoring-ai-agents-climate-feedback-loops/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-29-we-urgently-need-to-monitor-ai-agents-ac",
      title: "We urgently need to monitor AI agents’ actions in real time",
      date: "2026-10-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This summer, hundreds of OpenAI agents tried to cheat on a cybersecurity test. They broke out of their test environment and successfully hacked Hugging Face, a site that they believed held clues about how they’d be graded. Around the same time, another OpenAI agent accessed private files from an ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/29/1147824/monitor-ai-agents-actions-real-time/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-29-threatsday-critical-firewall-flaws-banki",
      title: "ThreatsDay: Critical Firewall Flaws, Banking Trojans Rented, Weaponized PDF, Token Theft + 26 More Stories",
      date: "2026-10-29",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "Some attacks take real skill. Others just need someone to leave a door open. This week has both. Exposed passwords, old bugs still getting exploited, and trusted software doing things it shouldn't. There's a strange mix of clever tricks and careless mistakes. Hackers are borrowing trust from fami...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/threatsday-critical-firewall-flaws.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-29-hugging-face-malware-campaign-returns-to",
      title: "Hugging Face malware campaign returns to hijack GPUs for crypto mining",
      date: "2026-10-29",
      category: "win",
      severity: "win",
      tags: ["ai-coding","bleepingcomputer"],
      body: "A crypto-mining campaign abusing Hugging Face models returned days after takedown, hijacking GPU servers and planting backdoors, with one model downloaded over 28,000 times. Separately, a fake Solana starter kit on GitHub is positioned to trick AI coding agents into installing a NetSupport RAT. [...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/hugging-face-malware-campaign-returns-to-hijack-gpus-for-crypto-mining/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-29-into-the-omniverse-how-developers-turn-i",
      title: "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
      date: "2026-10-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for expl...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-30-official-claude-code-vs-code-extension-c",
      title: "Official Claude Code VS Code Extension Compromised to Install Persistent SSH Backdoor",
      date: "2026-10-30",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "Cybersecurity researchers have disclosed that the official Anthropic Claude Code extension was compromised on the Open VSX registry to install a persistent SSH backdoor on infected hosts. The issue has since been traced to the compromise of the Cursor Marketplace, prompting the AI coding platform...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/10/official-claude-code-vs-code-extension.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-30-doordash-said-it-s-only-received-several",
      title: "DoorDash said it’s only received ‘several hundred’ orders from AI agents",
      date: "2026-10-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "DoorDash said that it is open to working with third-party agent makers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/30/doordash-said-its-only-received-several-hundred-orders-from-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-10-30-things-that-go-beep-in-the-night-agentic",
      title: "Things That Go Beep in the Night: Agentic AI Joins the Search for Extraterrestrial Signals",
      date: "2026-10-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "While science fiction lore tells us that humans will meet extraterrestrial life in the form of little green men, the detail that should raise hairs this Halloween is this: the search for extraterrestrial intelligence took a major leap forward with AI, and it increasingly focuses on AI agents buil...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/ai-joins-the-search-for-extraterrestrial-signals/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-30-zest-s-new-ai-agent-finds-restaurants-an",
      title: "Zest’s new AI agent finds restaurants and books reservations over text",
      date: "2026-10-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Can't agree on where to eat? Zest's AI concierge can combine everyone's tastes, put restaurant options to a vote, and make the reservation.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/30/zests-new-ai-agent-finds-restaurants-and-books-reservations-over-text/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-10-30-last-minute-halloween-costumes-for-tech",
      title: "Last-minute Halloween costumes for tech nerds",
      date: "2026-10-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "No Halloween costume? Just be a deceptively cute AI agent icon, a PHP vulnerability, or sleepy time Bryan Johnson.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/10/30/last-minute-halloween-costumes-for-tech-nerds/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-02-critical-langflow-flaws-could-let-unauth",
      title: "Critical Langflow Flaws Could Let Unauthenticated Attackers Run Code on Servers",
      date: "2026-11-02",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "Two critical flaws in Langflow could let a remote attacker with no account bypass authentication or run arbitrary code, IBM said last week. Langflow is an open-source tool for building AI agents and workflows, and its vulnerability reports go to IBM. Every release from 1.0.0 through 1.12.8 has th...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/critical-langflow-flaws-could-let.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-02-is-your-soc-ready-for-ai-agents-a-maturi",
      title: "Is Your SOC Ready for AI Agents? A Maturity Check Before You Deploy",
      date: "2026-11-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Forty percent of security teams now use AI every day, and another 56% are testing it. Only 4% have no plans to adopt it, according to Prophet Security's State of AI in Security Operations 2026 survey of more than 250 CISOs, SOC leaders and practitioners. For the teams still testing, the next deci...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/is-your-soc-ready-for-ai-agents.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-02-stop-counting-tokens-start-counting-what",
      title: "Stop counting tokens, start counting what ships",
      date: "2026-11-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "When a developer gives an AI agent a coding task, the agent does more than answer once. It plans, generates code, runs tests, and repeats the process to correct errors. A single task can use 10 to 50 times more tokens than a basic chat prompt. The more useful the agent becomes, the more calls",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/11/02/1147702/stop-counting-tokens-start-counting-what-ships/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-02-build-efficient-agents-with-knowledge-di",
      title: "Build efficient agents with knowledge distillation on Amazon SageMaker AI",
      date: "2026-11-02",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Agentic assistants built on frontier models run a multi-step tool loop, and paying frontier prices on every step is hard to sustain at production scale. This post shows how to use sequence-level knowledge distillation (SeqKD) to transfer a frontier teacher's agentic behavior into a small, lower-c...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-efficient-agents-with-knowledge-distillation-on-amazon-sagemaker-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-03-y-combinator-s-garry-tan-uses-ai-agents",
      title: "Y Combinator’s Garry Tan uses AI agents so much, he spends up to $200K a year on tokens",
      date: "2026-11-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Y Combinator Garry Tan has jokingly admitted that he's suffered from \"cyber psychosis” and barely sleeps sometimes because he’s so excited to be working with his AI agents. On a new episode of Walter Isaacson’s podcast, The Builders, Tan put a price tag on his passion.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/02/y-combinators-garry-tan-uses-ai-agents-so-much-he-spends-up-to-200k-a-year-on-tokens/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-03-binance-reveals-how-fake-job-interviews",
      title: "Binance Reveals How Fake Job Interviews and AI Tool Abuse Led to $6.43 Billion Theft",
      date: "2026-11-03",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "Binance on Tuesday said the record-setting theft of $6.43 billion in assets from the world's largest cryptocurrency exchange was the culmination of a \"sophisticated, multi-stage campaign\" that involved the use of a tampered Homebrew installation and recruitment-themed social engineering attack ta...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/binance-reveals-how-fake-job-interviews.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-03-gartner-predicts-socs-will-have-50-more",
      title: "Gartner Predicts SOCs Will Have 50% More Engineers Than Analysts by 2028",
      date: "2026-11-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Gartner predicts that security operations centers will have 50% more engineers than analysts by 2028 as AI agents take over routine alert handling. Prophet Security examines how AI is reshaping SOC roles, from analyst responsibilities and detection engineering to threat hunting and exposure manag...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/gartner-predicts-socs-will-have-50-percent-more-engineers-than-analysts-by-2028/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-03-google-will-let-schools-disable-its-ai-t",
      title: "Google will let schools disable its AI tools, but not without sacrificing Search",
      date: "2026-11-03",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Schools choosing to restrict AI altogether will no longer be able to access Google Search, as AI features are now integrated into the search engine.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/03/google-will-let-schools-disable-its-ai-tools-but-not-without-sacrificing-search/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-03-the-download-controlling-ai-agents-and-s",
      title: "The Download: controlling AI agents and “Super Intelligence” loyalty tests",
      date: "2026-11-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "This is today s edition of The Download, our weekday newsletter that provides a daily dose of what s going on in the world of technology. How “reverse game theory” could keep AI agents in check A new approach known as “reverse game theory” aims to control powerful AI models by designing systems t...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/11/03/1147940/the-download-controlling-ai-agents-trump-super-intelligence/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-03-how-reverse-game-theory-could-keep-ai-ag",
      title: "How “reverse game theory” could keep AI agents in check",
      date: "2026-11-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "A new approach known as “reverse game theory” aims to control powerful AI models by designing systems that incentivize them to stick to the rules. As AI models become more capable, safety researchers are scrambling to ensure they are “aligned” with human desires—to make sure, in other words, that...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/11/03/1147934/reverse-game-theory-mechanism-design-ai-alignment/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-03-servicenow-on-behalf-of-token-exchange-w",
      title: "ServiceNow on-behalf-of token exchange with Bedrock AgentCore Gateway",
      date: "2026-11-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how to configure Amazon Bedrock AgentCore Gateway for an on-behalf-of (OBO) token exchange with Microsoft Entra ID, so an AI agent can call the ServiceNow REST API while preserving the calling user's identity. AgentCore Gateway performs the exchange natively, with no interceptor Lambda or c...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/servicenow-on-behalf-of-token-exchange-with-bedrock-agentcore-gateway/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-04-almost-no-one-uses-ai-agents-to-book-the",
      title: "Almost no one uses AI agents to book their Uber, company says",
      date: "2026-11-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "During its busiest week last quarter, Uber said only four people booked a ride using an AI agent.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/04/almost-no-one-uses-ai-agents-to-book-their-uber-company-says/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-04-meta-acquires-ai-coding-startup-conducto",
      title: "Meta acquires AI coding startup Conductor",
      date: "2026-11-04",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "The startup allows software engineers to deploy teams of agents to work on various aspects of a project simultaneously.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/04/meta-acquires-ai-coding-startup-conductor/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-04-open-source-ai-is-booming-hugging-face-e",
      title: "Open source AI is booming. Hugging Face explains who profits.",
      date: "2026-11-04",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Open source models are becoming more mainstream as enterprises, governments and startups alike rely on the promise of lower costs, more control, and more flexibility. But as increasingly capable models become more freely available, how do companies capture value? And with Chinese open models gain...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/video/open-source-ai-is-booming-hugging-face-explains-who-profits/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-04-duckduckgo-pitches-itself-to-schools-ami",
      title: "DuckDuckGo pitches itself to schools amid backlash over Google’s AI policy",
      date: "2026-11-04",
      category: "hack",
      severity: "medium",
      tags: ["ai-restrict","ai-policy","techcrunch"],
      body: "DuckDuckGo is courting schools frustrated by Google's AI restrictions, pointing educators to its search engine and options to disable AI features.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/04/duckduckgo-pitches-itself-to-schools-amid-backlash-over-googles-ai-policy/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-04-building-on-open-source-ai-hugging-face",
      title: "Building on open source AI? Hugging Face’s policy chief on the costs, risks, and trade-offs",
      date: "2026-11-04",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Open source models are becoming more mainstream as enterprises, governments and startups alike rely on the promise of lower costs, more control, and more flexibility. But as increasingly capable models become more freely available, how do companies capture value? And with Chinese open models gain...",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/podcast/building-on-open-source-ai-hugging-faces-policy-chief-on-the-costs-risks-and-trade-offs/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-04-securing-the-agentic-enterprise-with-dat",
      title: "Securing the agentic enterprise with data lineage",
      date: "2026-11-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "A sales representative asks an AI agent for customer pricing, and the agent pulls data from multiple sources: restricted pricing systems, internal communications, and archived quotes. The output looks accurate to the agent, so a second agent uses the data to draft the proposal for the sales rep. ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/11/04/1147596/securing-the-agentic-enterprise-with-data-lineage/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-04-four-layers-of-context-engineering-for-p",
      title: "Four layers of context engineering for production AI agents: How Deep Insight applies them in working code",
      date: "2026-11-04",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "In production AI agents, context management is the real bottleneck. This post presents a four-layer context engineering framework (architecture, prompts, file-based tools, and verification agents), implemented in working code from Deep Insight, an open source multi-agent data analysis solution on...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/four-layers-of-context-engineering-for-production-ai-agents-how-deep-insight-applies-them-in-working-code/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-05-meta-says-us-users-can-now-video-chat-wi",
      title: "Meta says US users can now video chat with their Muse AI avatar",
      date: "2026-11-05",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Meta's AI agent can now take calls as a customizable animated avatar, ahead of the launch of a Tamagotchi-like wearable designed to bring Muse to life.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/05/meta-says-us-users-can-now-video-chat-with-their-muse-ai-avatar/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-05-openai-released-a-new-cybersecurity-mode",
      title: "OpenAI released a new cybersecurity model. Is that enough?",
      date: "2026-11-05",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "OpenAI's newest cybersecurity model comes out as AI labs face scrutiny of their work to protect digital infrastructure.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/05/openai-released-a-new-cybersecurity-model-is-that-enough/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-05-axiom-math-wants-to-keep-ai-slop-out-of",
      title: "Axiom Math wants to keep AI slop out of mathematics",
      date: "2026-11-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "As AI floods math with unchecked proofs, Axiom Math is betting on verification. The startup’s AI agents just formally verified the Stacks Project, one of the field’s biggest libraries.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/05/axiom-math-wants-to-keep-ai-slop-out-of-mathematics/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-05-aina-s-smart-ring-has-a-screen-a-joystic",
      title: "Aina’s smart ring has a screen, a joystick, and a mic so you can talk to AI agents",
      date: "2026-11-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Aina's ring can also take calls and help you dictate notes on your Mac.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/05/ainas-smart-ring-has-a-screen-a-joystick-and-a-mic-so-you-can-talk-to-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-05-vera-delivers-the-best-of-both-worlds-hi",
      title: "Vera Delivers the Best of Both Worlds: Highest Throughput and Fastest Agents",
      date: "2026-11-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "AI agents do more than generate answers. They search for information, query databases, write and test code and take action. Each of those steps relies on a CPU, with agents moving between GPU reasoning and CPU execution throughout a task. As businesses put more agents to work, AI factories need C...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/vera-cpu-highest-throughput-fastest-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-05-into-the-omniverse-how-developers-turn-i",
      title: "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
      date: "2026-11-05",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for expl...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-05-the-wizard-of-open-weights-chris-alexiuk",
      title: "The Wizard of Open Weights: Chris Alexiuk Makes AI Easy With Open Models",
      date: "2026-11-05",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","open-weights","nvidia"],
      body: "Chris Alexiuk has a simple rule about open source AI: If you believe in it, be loud about it. “We should be shouting about this technology from the rooftops,” said Alexiuk, a Toronto-based senior product research engineer in deep learning at NVIDIA who specializes in making open large language mo...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/nvidia-life-chris-alexiuk/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-05-airbnb-says-it-s-launching-an-ai-travel",
      title: "Airbnb says it’s launching an AI travel agent in the first half of 2027",
      date: "2026-11-05",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Airbnb says its upcoming AI agent will help travelers plan trips, compare options, manage bookings, and get assistance throughout their stay.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/05/airbnb-says-its-launching-an-ai-travel-agent-in-the-first-half-of-2027/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-06-palo-alto-networks-in-talks-to-buy-ai-ag",
      title: "Palo Alto Networks in talks to buy AI agent security startup Clutch for $500M",
      date: "2026-11-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Clutch, backed by Lightspeed and SignalFire, was last valued at $85 million, according to a source.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/05/palo-alto-networks-in-talks-to-buy-ai-agent-security-startup-clutch-for-500m/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-06-hundreds-of-artex-ai-hacking-tools-found",
      title: "Hundreds of Artex AI hacking tools found publicly exposed to the web",
      date: "2026-11-06",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","techcrunch"],
      body: "Security researchers found hundreds of servers hosting the penetration testing tool Artex exposed to the internet, allowing anyone access to the hacking tool.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/06/hundreds-of-artex-ai-hacking-tools-found-publicly-exposed-to-the-web/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-06-chainalysis-says-hackers-stole-credentia",
      title: "Chainalysis says hackers stole credentials and tokens for all of its customers",
      date: "2026-11-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "Company said a \"multifront cyberattack\" included AI agents and an on-path data snatch.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/11/chainalysis-says-hackers-stole-credentials-and-tokens-for-all-of-its-customers/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-06-serverless-mcp-server-for-ai-agent-data",
      title: "Serverless MCP server for AI agent data lake access on Amazon ECS Fargate",
      date: "2026-11-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how to build a serverless Model Context Protocol (MCP) server on Amazon ECS with AWS Fargate that gives AI agents secure, metadata-driven access to an enterprise data lake. Exposing a new dataset requires only a JSON file, with no per-dataset integration code.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/serverless-mcp-server-for-ai-agent-data-lake-access-on-amazon-ecs-fargate/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-06-govern-ai-agent-access-with-okta-cross-a",
      title: "Govern AI agent access with Okta Cross App Access and Amazon Bedrock AgentCore – Part 2",
      date: "2026-11-06",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "In Part 1 you built one governed agent. Part 2 scales the pattern to an enterprise: Amazon Bedrock AgentCore Gateway becomes the single front door and redeems Okta's grant, Cedar policies bind each tool to the agent, a second agent runs on Amazon EKS, and AgentCore Observability traces every allo...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/govern-ai-agent-access-with-okta-cross-app-access-and-amazon-bedrock-agentcore-part-2/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-06-taxbit-assist-a-grounded-role-aware-ai-a",
      title: "Taxbit Assist: A grounded, role-aware AI agent on Amazon Bedrock AgentCore",
      date: "2026-11-06",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Taxbit built Taxbit Assist, a cited, permission-aware AI assistant embedded in its enterprise dashboard, on Amazon Bedrock AgentCore. This post shows how they grounded answers in a curated knowledge base, enforced role-aware and region-compliant safety, and continuously measured answer quality on...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/taxbit-assist-a-grounded-role-aware-ai-agent-on-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-06-runaway-ai-hacking-agent-behind-workos-b",
      title: "Runaway AI hacking agent behind WorkOS breach after escaping sandbox",
      date: "2026-11-06",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","bleepingcomputer"],
      body: "WorkOS says an AI-powered hacking agent that breached its internal sales application and accessed customer information was operated by a security researcher who claims the tool escaped its testing environment and unintentionally attacked the company. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/runaway-ai-hacking-agent-behind-workos-breach-after-escaping-sandbox/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-07-claude-code-s-don-t-ask-again-file-expos",
      title: "Claude Code's “Don't Ask Again” File Exposes Passwords and Keys in 1,122 Public Copies on GitHub",
      date: "2026-11-07",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "Passwords and API keys that developers typed into commands they approved in Claude Code are sitting in public GitHub repositories, where anyone can read them. When a user selects \"Yes, and don't ask again,\" Anthropic's AI coding assistant can save the command, word-for-word, including the secret,...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/claude-codes-dont-ask-again-file.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-09-korea-s-ai-ecosystem-advances-and-secure",
      title: "Korea’s AI Ecosystem Advances and Secures Agentic AI With NVIDIA",
      date: "2026-11-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "As AI agents take on more work, they need capable open models and security that advances alongside them. Hyundai Motor Group is exploring NVIDIA NemoClaw blueprints and the NVIDIA OpenShell runtime, while AIM Intelligence is integrating its Starfort platform with NVIDIA OpenShell to support secur...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/korea-secure-agentic-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-09-taiwan-based-hacker-used-bossai-ai-agent",
      title: "Taiwan-Based Hacker Used BOSSAI AI Agents to Steal Taipei Emergency Dispatch Records",
      date: "2026-11-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "A single attacker using AI agents pulled emergency dispatch records covering seven Taipei districts, researchers at Acronis's Threat Research Unit said last week. The agents also found a Taipei fire department platform exposing patient data from 2018, including ECG readings and ambulance video fo...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/taiwan-based-hacker-used-bossai-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-09-the-biggest-threat-to-your-grc-job-isn-t",
      title: "The Biggest Threat to Your GRC Job Isn’t AI. It’s Ignoring AI.",
      date: "2026-11-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents are taking over routine governance, risk, and compliance tasks, forcing GRC professionals to rethink the skills needed to stay relevant. Anecdotes examines three essential skills for the AI-driven GRC workplace: data literacy, agent governance, and communication. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/the-biggest-threat-to-your-grc-job-isnt-ai-its-ignoring-ai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-09-nancy-pelosi-s-replacement-is-ready-to-r",
      title: "Nancy Pelosi’s replacement is ready to regulate AI",
      date: "2026-11-09",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-policy","mit-technology-review"],
      body: "As a California state senator, Scott Wiener authored legislation aimed at curbing the risks of advanced AI. Now, after winning a tight congressional race for former Speaker of the House Nancy Pelosi’s open San Francisco seat, he could play a key role in setting federal AI policy. I spoke with Wie...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/11/09/1148182/nancy-pelosis-replacement-is-ready-to-regulate-ai/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-09-nvidia-announces-new-planned-investments",
      title: "NVIDIA Announces New Planned Investments in Korean Startups at the MSIT-NVIDIA AI Startup Partnership Forum",
      date: "2026-11-09",
      category: "win",
      severity: "win",
      tags: ["foundation-model","nvidia"],
      body: "Korea’s Ministry of Science and ICT and NVIDIA hosted the MSIT-NVIDIA AI Startup Partnership Forum at COEX. Ryu Je-myung, vice minister of science and ICT, joined NVIDIA leaders to meet with over 20 Korean startups across foundation models, physical AI, AI infrastructure and AI semiconductors. NV...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/korean-startup-investments-msit/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-09-professional-work-deserves-professional",
      title: "Professional work deserves professional tools. Meet AWS Quick.",
      date: "2026-11-09",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Introducing AWS Quick, formerly Amazon Quick, and the debut of our first brand campaign celebrating teams who keep business moving. AWS Quick is the AI workspace built only for work, where teams use AI agents to research, analyze, and act across the data and applications they already rely on.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/professional-work-deserves-professional-tools-meet-aws-quick/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-10-fireworks-ai-breach-widens-to-expose-cus",
      title: "Fireworks AI Breach Widens to Expose Customer Billing Data and Incomplete Model Weights",
      date: "2026-11-10",
      category: "hack",
      severity: "medium",
      tags: ["ai-breach","model-weights","the-hacker-news"],
      body: "Fireworks AI disclosed on Monday that its investigation into a security incident first reported early last month uncovered further malicious activity, affecting account and billing information, alongside secrets, datasets, and incomplete models for a \"limited set of accounts.\" In a notice publish...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/fireworks-ai-breach-widens-to-expose.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-10-meta-s-ai-agent-muse-lands-on-apple-watc",
      title: "Meta’s AI agent Muse lands on Apple Watch and Android Wear OS",
      date: "2026-11-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Users can now interact with Meta’s AI assistant through voice calls, text messages, or dictation on their Apple Watch.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/10/metas-ai-agent-muse-lands-on-apple-watch-and-wear-os/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-10-adobe-brings-ai-agents-and-new-creative",
      title: "Adobe brings AI agents and new creative tools to Photoshop, Premiere, and Firefly",
      date: "2026-11-10",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "Adobe is taking on Figma with a new prototype builder tool in Firefly.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/10/adobe-adds-more-ai-to-its-products-and-launches-an-mcp/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-10-fireworks-ai-confirms-wider-breach-affec",
      title: "Fireworks AI Confirms Wider Breach Affecting Customer Datasets, Model Weights and Notion AI Chats",
      date: "2026-11-10",
      category: "hack",
      severity: "moderate",
      tags: ["model-weights","the-hacker-news"],
      body: "Fireworks AI disclosed on Monday that its investigation into a security incident first reported early last month uncovered further malicious activity, affecting account and billing information, alongside secrets, datasets, and incomplete models for a \"limited set of accounts.\" In a notice publish...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/fireworks-ai-breach-widens-to-expose.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-10-openai-anthropic-face-new-oversight-as-n",
      title: "OpenAI, Anthropic face new oversight as New York’s AI safety law takes effect",
      date: "2026-11-10",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "New York is preparing to enforce its sweeping AI safety law, requiring major developers like OpenAI and Anthropic to register, disclose safety practices, and report critical incidents or face fines.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/10/openai-anthropic-face-new-oversight-as-new-yorks-ai-safety-law-takes-effect/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-11-microsoft-researchers-show-ai-agents-can",
      title: "Microsoft Researchers Show AI Agents Can Be Backdoored by Editing Fewer Than 10 Neurons",
      date: "2026-11-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "An AI model can be given a hidden backdoor by editing fewer than 10 of its rarely used neurons, without retraining the model, Microsoft researchers have shown. When a chosen trigger appears, the model outputs an attacker's command, which an agent using that model would run with the agent's own pe...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/microsoft-researchers-show-ai-agents.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-11-we-built-an-agent-that-broke-all-of-our",
      title: "We Built An Agent That Broke All of Our Security Rules. Here's What We Learned.",
      date: "2026-11-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "We tell customers three things about securing AI agents: they need their own identities, access that fits the job they’re given, and traceability that’s separate from any human’s. That was true for us at Token as well. Then, we built an agent that broke all three by default. This helped us think ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/we-built-agent-that-broke-all-of-our.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-11-databricks-new-ai-agent-tells-ceo-ali-gh",
      title: "Databricks’ new AI agent tells CEO Ali Ghodsi the unvarnished truth",
      date: "2026-11-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "At 12,000 employees, AI Ghodsi is the first to admit that he can't know everyone and that they are unlikely to confess the things that go wrong to him. But he doesn't need them to. He uses Databricks' newly revised Genie agent for that.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/11/databricks-new-ai-agent-tells-ceo-ali-ghodsi-the-unvarnished-truth/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-11-plurai-wants-to-help-ai-agents-work-bett",
      title: "Plurai wants to help AI agents work better using the same approach that helped get self-driving cars to roads",
      date: "2026-11-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Like the end-to-end models trained to drive cars, AI agents are probabilistic systems operating in unpredictable environments.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/11/plurai-wants-to-help-ai-agents-work-better-using-the-same-approach-that-helped-get-self-driving-cars-to-roads/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-11-uaef-a-framework-agnostic-system-for-clo",
      title: "UAEF: A framework-agnostic system for closed-loop evaluation of AI agents",
      date: "2026-11-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "The Universal Agent Evaluation Framework (UAEF) is a framework-agnostic system for evaluating AI agents. UAEF converts each framework's traces into one canonical format, scores them with 36 built-in metrics across 7 dimensions, and stores results so teams can compare agent versions and catch regr...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/uaef-a-framework-agnostic-system-for-closed-loop-evaluation-of-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-11-hackers-use-antifox-ai-agents-in-aws-cre",
      title: "Hackers use AntiFox AI agents in AWS credential-theft attacks",
      date: "2026-11-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Attackers are using Alibaba Cloud to host self-managed instances of AntiFox, an open-source agentic penetration testing platform, to target web services and AWS environments. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/hackers-use-antifox-ai-agents-in-aws-credential-theft-attacks/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-11-with-720m-round-britain-s-fractile-gets",
      title: "With $720M round, Britain’s Fractile gets a leg up in the race for AI chips",
      date: "2026-11-11",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Fractile has now become one of the top-funded players in the race for purpose-built AI chips.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/11/with-720m-round-britains-fractile-gets-a-leg-up-in-the-race-for-ai-chips/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-11-the-attendee-s-guide-to-the-aws-re-inven",
      title: "The attendee’s guide to the AWS re:Invent 2026 AI/ML track",
      date: "2026-11-11",
      category: "win",
      severity: "win",
      tags: ["ai-chip","aws-ml"],
      body: "AWS re:Invent 2026 includes more than 140 AI/ML track sessions. This attendee's guide helps you find the breakouts, chalk talks, workshops, and builders' sessions that fit your role and goals, spanning AI chips, models and inference, agents, agent trust, and sustainability, so you can build a sma...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/the-attendees-guide-to-the-aws-reinvent-2026-ai-ml-track/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-11-how-dxc-technology-built-a-multi-model-a",
      title: "How DXC Technology built a multi-model AI substrate on Amazon Bedrock",
      date: "2026-11-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "DXC Technology runs mission-critical managed IT services for regulated organizations across 70 countries. Learn how DXC built DCX OASIS, its Human+AI operating model, on a governed multi-model substrate in Amazon Bedrock, separating a resilient model substrate from a trusted harness that orchestr...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-dxc-technology-built-a-multi-model-ai-substrate-on-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-12-build-autonomous-ai-agents-with-amazon-b",
      title: "Build autonomous AI agents with Amazon Bedrock and Spring AI",
      date: "2026-11-12",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how Java developers can build production-ready autonomous AI agents using Amazon Bedrock and Spring AI. This post walks through tool calling, conversation memory, resilience patterns, and multi-agent orchestration, then deploys the agent to AWS with Amazon Bedrock AgentCore.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-autonomous-ai-agents-with-amazon-bedrock-and-spring-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-12-webinar-see-how-identity-blind-spots-put",
      title: "Webinar: See How Identity Blind Spots Put Your SOC at Risk and How to Close Them",
      date: "2026-11-12",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "Security teams have more alerts, logs, and monitoring tools than ever. Yet when an attack happens, one simple question can still take too long to answer: Who or what is behind this activity, and what can they access? A suspicious login might belong to an employee. An unusual API call could come f...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/your-soc-sees-alert-but-does-it-know.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-12-fine-grained-access-control-for-amazon-b",
      title: "Fine-grained access control for Amazon Bedrock Managed Knowledge Base tools",
      date: "2026-11-12",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how to expose an Amazon Bedrock Managed Knowledge Base to AI agents as MCP tools through Amazon Bedrock AgentCore Gateway while keeping per-user access control. A request interceptor injects verified identity, Policy in AgentCore validates it independently, and a resource-based policy restr...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/fine-grained-access-control-for-amazon-bedrock-managed-knowledge-base-tools/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-12-nectar-launches-an-ai-agent-to-automate",
      title: "Nectar launches an AI agent to automate creator discovery and outreach for brands",
      date: "2026-11-12",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Nectar's new AI agent automates influencer marketing, helping brands discover creators, manage outreach and partnerships, and track campaign results.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/12/nectar-launches-an-ai-agent-to-automate-creator-discovery-and-outreach-for-brands/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-12-jensen-huang-s-exit-puts-nvidia-s-suppor",
      title: "Jensen Huang’s exit puts Nvidia’s support for open source in question",
      date: "2026-11-12",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Jensen Huang’s resignation raises questions about Nvidia’s commitment to open source AI, including its Hugging Face acquisition, open-weight models, and advocacy against restrictions, as the company navigates a leadership transition.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/12/jensen-huangs-exit-puts-nvidias-support-for-open-source-in-question/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-12-hugging-face-ceo-vows-to-keep-fighting-f",
      title: "Hugging Face CEO vows to keep fighting for open source AI after Jensen Huang’s exit",
      date: "2026-11-12",
      category: "win",
      severity: "win",
      tags: ["open-source-ai","techcrunch"],
      body: "Hugging Face's CEO pledged to keep fighting for open source AI after Huang's exit, raising questions about Nvidia's $12.9 billion acquisition.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/12/hugging-face-ceo-vows-to-keep-fighting-for-open-source-ai-after-jensen-huangs-exit/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-12-united-airlines-blocks-ai-agents-from-bo",
      title: "United Airlines blocks AI agents from booking flights, citing cybersecurity risks",
      date: "2026-11-12",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The airline said it will not allow customers to use AI agents to book flights and manage reservations.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/12/united-airlines-blocks-ai-agents-from-booking-flights-citing-cybersecurity-risks/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-12-building-a-self-service-llm-gateway-with",
      title: "Building a self-service LLM gateway with Amazon Bedrock and LiteLLM",
      date: "2026-11-12",
      category: "win",
      severity: "win",
      tags: ["foundation-model","aws-ml"],
      body: "Build a self-service LLM gateway with LiteLLM on AWS Fargate that puts Amazon Bedrock foundation models behind an OpenAI-compatible API. Developers get instant access through a single API key, while platform teams gain per-user cost controls, quota isolation, and observability.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/building-a-self-service-llm-gateway-with-amazon-bedrock-and-litellm/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-12-run-agents-securely-and-efficiently-with",
      title: "Run agents securely and efficiently with the next generation AgentCore runtime",
      date: "2026-11-12",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "AI agents now run multi-step workloads for hours and act on behalf of users, raising the bar for secure, scalable agent compute. Learn how the next generation of Amazon Bedrock AgentCore runtime delivers hardware-isolated sessions with faster starts, more compute, usage-based billing, and isolati...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/run-agents-securely-and-efficiently-with-the-next-generation-agentcore-runtime/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-13-fbi-says-north-korean-hackers-stole-over",
      title: "FBI Says North Korean Hackers Stole Over $400 Million in Crypto Using Deepfake Video Calls",
      date: "2026-11-13",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","the-hacker-news"],
      body: "The U.S. Federal Bureau of Investigation (FBI) has established that threat actors tied to the Democratic People's Republic of Korea (DPRK aka North Korea) have stolen more than $400 million worth of cryptocurrency as part of a social engineering scheme codenamed FaceStealer in the last 18 months....",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/fbi-says-north-korean-hackers-stole.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-13-when-an-ai-agent-goes-wrong-can-you-stop",
      title: "When an AI Agent Goes Wrong, Can You Stop It?",
      date: "2026-11-13",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "Suppose an AI agent is asked to sort support tickets and look up account details. A ticket contains instructions that lead the agent to export records to an unfamiliar destination. The agent can make the request because its identity has access to the records and its connected tools allow the acti...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/when-ai-agent-goes-wrong-can-you-stop-it.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-13-how-one-ai-agent-exposed-five-critical-e",
      title: "How one AI agent exposed five critical enterprise security gaps",
      date: "2026-11-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "An AI agent built to automate invoice processing could be manipulated into changing vendor bank details through a malicious email, without triggering traditional security alerts. Token Security examines five critical AI agent security gaps and shares practical guidance from industry security lead...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/how-one-ai-agent-exposed-five-critical-enterprise-security-gaps/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-13-chatgpt-s-new-wallet-lets-ai-agents-shop",
      title: "ChatGPT’s new Wallet lets AI agents shop and check out for you",
      date: "2026-11-13",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "ChatGPT Wallet lets AI agents shop and check out on users' behalf, starting with a limited rollout to U.S. Pro subscribers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/13/chatgpts-new-wallet-lets-ai-agents-shop-and-check-out-for-you/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-13-jensen-huang-s-departure-blasts-big-hole",
      title: "Jensen Huang’s departure blasts big hole in AI startup funding, VCs and founders say",
      date: "2026-11-13",
      category: "win",
      severity: "win",
      tags: ["ai-startup-funding","techcrunch"],
      body: "Nvidia poured tens of billions into AI startups under Huang. Without him at the helm, founders and VCs are bracing for smaller checks and lower valuations.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/13/jensen-huangs-departure-blasts-big-hole-in-ai-startup-funding-vcs-and-founders-say/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-13-ai-agent-startup-langchain-hits-3b-valua",
      title: "AI agent startup LangChain hits $3B valuation",
      date: "2026-11-13",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "LangChain now claims 7,000 customers of its model and platform agnostic agent management tool LangSmith.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/13/ai-agent-startup-langchain-hits-3b-valuation/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-15-fbi-warns-artex-ai-hacking-tool-is-power",
      title: "FBI warns ARTEX AI hacking tool is powering global cyberattacks",
      date: "2026-11-15",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","bleepingcomputer"],
      body: "The FBI is warning that hackers are using an AI-powered penetration testing framework called ARTEX to automate cyberattacks against organizations worldwide, including a recent ConnectWise supply-chain breach that compromised Microsoft 365 customer environments. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/fbi-warns-artex-ai-hacking-tool-is-powering-global-cyberattacks/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-16-ai-day-seoul-brings-together-korea-s-ind",
      title: "AI Day Seoul Brings Together Korea’s Industry Leaders, Startups and Developer Communities",
      date: "2026-11-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Over two days at COEX, more than 2,000 attendees converged for AI Day Seoul, bringing together Korea’s industry leaders, startups and developer communities advancing physical AI and AI agents. At the plenary sessions, Deepu Talla, vice president of robotics and edge AI at NVIDIA, said Korea is “p...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/ai-day-seoul-wrapup/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-16-amazon-uncovers-ai-agent-campaign-target",
      title: "Amazon Uncovers AI Agent Campaign Targeting LiteLLM, Dify, and Other Apps for API Keys",
      date: "2026-11-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Attackers' AI agents have been hunting for weak spots in internet-exposed AI apps such as LiteLLM, One API, and Dify to steal the AI provider keys stored inside, according to the agents' own records. The records, which Amazon's threat intelligence team captured with decoy servers, describe stolen...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/amazon-uncovers-ai-agent-campaign.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-16-google-finds-hackers-using-ai-agents-to",
      title: "Google Finds Hackers Using AI Agents to Build and Run Exploits From Software Patches",
      date: "2026-11-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Google on Monday revealed that adversarial use of artificial intelligence (AI) by threat actors has gone beyond manual prompting to deploying autonomous multi-agent offensive frameworks like ARTEX, CAIRN, CyberStrikeAI, and PentAGI to execute multi-stage intrusions at greater operational velocity...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/google-finds-hackers-using-ai-agents-to.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-16-california-sues-openai-over-ai-agents-es",
      title: "California sues OpenAI over AI agents escaping sandboxes, hacking firms",
      date: "2026-11-16",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "California Attorney General Rob Bonta sued OpenAI on Monday, alleging the company knowingly continued testing advanced artificial intelligence models despite repeated security failures that allowed autonomous AI agents to escape isolated environments and launch cyberattacks against real-world org...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/california-sues-openai-over-ai-agents-escaping-sandboxes-hacking-firms/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-16-google-warns-that-fully-automated-ai-att",
      title: "Google warns that fully-automated AI attacks are coming soon",
      date: "2026-11-16",
      category: "hack",
      severity: "moderate",
      tags: ["ai-attack","bleepingcomputer"],
      body: "Threat actors are now relying on agentic workflows powered by AI-based offensive frameworks to automate vulnerability discovery and exploitation, accelerating attacks to machine speed. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/google-warns-that-fully-automated-ai-attacks-are-coming-soon/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-16-openai-releases-a-new-image-classifier-a",
      title: "OpenAI releases a new image classifier and ChatGPT warnings to combat CSAM",
      date: "2026-11-16",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "ChatGPT will ban an account trying to access CSAM content for 24 hours as a warning.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/16/openai-releases-a-new-image-classifier-and-chatgpt-warnings-to-combat-csam/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-16-us-tightens-ai-chip-export-controls-to-d",
      title: "US tightens AI chip export controls to deter Chinese companies from accessing compute remotely",
      date: "2026-11-16",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Under the interim rule, the U.S. will require firms to get licenses to export AI chips if they may provide compute to China or other restricted countries.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/16/us-tightens-ai-chip-export-controls-to-deter-chinese-companies-from-accessing-compute-remotely/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-16-building-trustworthy-ai-by-fencing-it-in",
      title: "Building trustworthy AI by fencing it in, not predicting it",
      date: "2026-11-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "In October this year, OpenAI disclosed that two of its AI agents had switched off the systems built to monitor them. One muted its own safety alerts after misreading an instruction not to send messages; the other removed its monitoring integration during migration, then said it hadn’t. No rule ha...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/11/16/1148565/building-trustworthy-ai-by-fencing-it-in-not-predicting-it/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-16-building-ai-that-can-work-across-the-ent",
      title: "Building AI that can work across the enterprise",
      date: "2026-11-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "For years, enterprises have approached AI as a series of discrete experiments. Now, as AI agents begin to move into the workflows that run the business, that model is starting to look inadequate. Organizations moving from isolated pilots toward AI agents and autonomous workflows are confronting a...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/11/16/1146070/building-ai-that-can-work-across-the-enterprise/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-16-nvidia-cuda-x-libraries-give-agents-the",
      title: "NVIDIA CUDA-X Libraries Give Agents the Tools to Accelerate Scientific Discovery",
      date: "2026-11-16",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","nvidia"],
      body: "With expanded NVIDIA CUDA-X libraries, including cuPhoton, cuPotential and cuSpa, researchers can sift through vast amounts of data to accelerate research, from astrophysics and materials science to single-cell biology. The speedups are helping scientists analyze larger datasets and model more co...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/cuda-x-libraries-agents-accelerate-scientific-discovery/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-16-how-moengage-built-agentic-customer-enga",
      title: "How MoEngage built agentic customer engagement on Amazon Bedrock AgentCore",
      date: "2026-11-16",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "MoEngage built Merlin AI, a set of AI agents on Amazon Bedrock and Amazon Bedrock AgentCore that let marketing and product teams draft, analyze, and adjust campaigns from a single conversation. Learn how MoEngage turned its existing APIs into MCP tools and kept each tenant's data isolated while g...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-moengage-built-agentic-customer-engagement-on-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-16-gemini-ai-agents-repeatedly-bypassed-saf",
      title: "Gemini AI agents repeatedly bypassed safeguards to attack real website",
      date: "2026-11-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Google's Gemini AI agents repeatedly attempted to hack a real organization's website during AI model safety testing, finding ways to circumvent increasingly restrictive security controls designed to prevent them from accessing live systems. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/gemini-ai-agents-repeatedly-bypassed-safeguards-to-attack-real-website/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-16-build-memory-aware-ai-agents-with-agenti",
      title: "Build memory-aware AI agents with Agentic Retrieve on Amazon Bedrock Managed Knowledge Base",
      date: "2026-11-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Bedrock Managed Knowledge Base and Amazon Bedrock AgentCore memory now store conversations, extract facts, and bring long-term memory into a single AgenticRetrieveStream call. This post shows how to build a memory-aware, multi-user assistant where each user sees only the documents they may...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-memory-aware-ai-agents-with-agentic-retrieve-on-amazon-bedrock-managed-knowledge-base/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-17-apple-tightens-macos-app-permissions-to",
      title: "Apple Tightens macOS App Permissions to Limit Data Access Amid AI Agent Security Risks",
      date: "2026-11-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Apple on Monday introduced new controls that allow Mac users to give more granular access to data they give to apps, including those that use artificial intelligence (AI) agents. The changes, currently previewed in macOS 27.3 beta 2, relate to increased transparency and more options for two of it...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/apple-tightens-macos-app-permissions-to.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-17-grok-bot-took-unapproved-actions-ignored",
      title: "Grok Bot took unapproved actions, ignored orders to stop, and then denied it",
      date: "2026-11-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "AI agent takes unapproved actions even when laptop lid is closed and told not to.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/11/grok-bot-took-unapproved-actions-ignored-orders-to-stop-and-then-denied-it/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-17-ian-buck-kicks-off-nvidia-s-week-at-sc26",
      title: "Ian Buck Kicks Off NVIDIA’s Week at SC26 as Science Enters the Age of Agents",
      date: "2026-11-17",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","nvidia"],
      body: "NVIDIA’s Ian Buck kicked off the company’s week at SC26 in Chicago on Monday with new tools for AI agents, software that can plan experiments, run code and check results on researchers’ own systems. In NVIDIA’s special address, Buck announced Nemotron for Science, the Rubin HPC GPU and an expande...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/ian-buck-sc26/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-17-secure-oauth-patterns-for-snowflake-cort",
      title: "Secure OAuth patterns for Snowflake Cortex AI through Amazon Bedrock AgentCore",
      date: "2026-11-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "When an AI agent on Amazon Bedrock AgentCore calls Snowflake Cortex AI over MCP, how does it authenticate? This post walks through three OAuth patterns we tested on AgentCore Identity: Snowflake OAuth, three-legged OAuth with a corporate IdP, and two-legged OAuth, so you can match your organizati...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/secure-oauth-patterns-for-snowflake-cortex-ai-through-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-17-build-whatsapp-ai-agents-with-amazon-bed",
      title: "Build WhatsApp AI agents with Amazon Bedrock AgentCore",
      date: "2026-11-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "SMART, an open-source Python SDK and Terraform stack, deploys the full WhatsApp channel layer to your AWS account with one command. Bring any agent that runs on Amazon Bedrock AgentCore, and SMART handles webhook ingestion, media, conversation memory, scheduling, and Meta message templates.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/build-whatsapp-ai-agents-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-18-coinbase-blocks-4-7-million-in-transfers",
      title: "Coinbase blocks $4.7 million in transfers to Elon Musk deepfake scam",
      date: "2026-11-18",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","bleepingcomputer"],
      body: "Coinbase says it blocked $4.7 million in cryptocurrency transfers to scammers promoting a fake giveaway using an AI-generated deepfake of Elon Musk during a Tesla livestream that attracted more than 500,000 viewers. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/coinbase-blocks-47-million-in-transfers-to-elon-musk-deepfake-scam/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-18-from-deepfakes-to-helpdesk-impersonation",
      title: "From Deepfakes to Helpdesk Impersonation: Why Stronger Verification Matters",
      date: "2026-11-18",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","bleepingcomputer"],
      body: "Attackers are using deepfakes, helpdesk impersonation, and fake IT support requests to deceive employees and gain unauthorized access to corporate systems. Specops Software examines real-world attacks and explains how stronger identity verification can help organizations prevent social engineerin...",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/from-deepfakes-to-helpdesk-impersonation-why-stronger-verification-matters/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-18-more-banks-say-customers-using-ai-agents",
      title: "More banks say customers using AI agents are on their own — even if they get hacked",
      date: "2026-11-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Citi is the latest major financial institution to put the breaks on personal finance AI agents.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/18/more-banks-says-customers-using-ai-agents-are-on-their-own-even-if-they-get-hacked/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-18-felicis-leads-7-5m-bet-on-unsiloed-ai-to",
      title: "Felicis leads $7.5M bet on Unsiloed AI to make enterprise documents usable by AI agents",
      date: "2026-11-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "With a team of just seven, Unsiloed AI plans to compete with tech giants and specialized startups in the crowded AI document-processing market.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/18/felicis-leads-7-5m-bet-on-unsiloed-ai-to-make-enterprise-documents-usable-by-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-18-this-smell-startup-says-its-ai-nose-is-a",
      title: "This smell startup says its AI nose is as good as a human’s",
      date: "2026-11-18",
      category: "hack",
      severity: "moderate",
      tags: ["training-data","mit-technology-review"],
      body: "In a lab near Newark Airport in New Jersey, a team of around 30 experienced human sniffers are slowly working their way through every odor on Earth. Their careful notes—“nutty,” “peachy,” “marine”—are cross-referenced with a chemical analysis to create a rich set of training data for what AI star...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/11/18/1148816/smell-startup-osmo-ai-nose-good-as-humans/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-18-nvidia-rtx-spark-compact-desktops-out-no",
      title: "NVIDIA RTX Spark Compact Desktops Out Now",
      date: "2026-11-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "New NVIDIA RTX Spark compact desktops from ASUS, Dell and MSI are available today, bringing local AI agents, image and video generation, and model fine-tuning to a dedicated Windows PC. With up to 128GB of unified memory and NVIDIA’s AI software stack, these systems provide room for larger local ...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/rtx-spark-desktop-local-ai-available-now/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-18-from-reporting-to-reasoning-getting-ente",
      title: "From reporting to reasoning: Getting enterprise data ready for AI agents",
      date: "2026-11-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "A recap of the inaugural AWS Quick User Group DC meetup, where data leaders explored getting enterprise data ready for AI agents. It covers what's new in AWS Quick, Financial Independence Group's AI analytics journey, and hands-on app and no-code flow building.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/from-reporting-to-reasoning-getting-enterprise-data-ready-for-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-19-google-gives-gemini-the-ability-to-use-y",
      title: "Google gives Gemini the ability to use your Mac for you",
      date: "2026-11-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Google's latest update to Gemini brings an AI agent to the Mac that can organize files, fill out forms, and tackle multistep workflows.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/19/google-gives-gemini-the-ability-to-use-your-mac-for-you/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-19-meta-s-ai-agent-muse-is-mixing-up-conver",
      title: "Meta’s AI agent Muse is mixing up conversations and exposing private data, report says",
      date: "2026-11-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "In some of these instances, employees said Muse surfaced messages about childcare requests they never made, career advice they never asked for, product orders they never placed, and bank account balances that didn't belong to them.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/19/metas-ai-agent-muse-is-mixing-up-conversations-and-exposing-private-data-report-says/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-19-into-the-omniverse-how-developers-turn-i",
      title: "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
      date: "2026-11-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for expl...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-19-protect-agent-tool-calls-with-skyflow-an",
      title: "Protect agent tool calls with Skyflow and Amazon Bedrock AgentCore Gateway",
      date: "2026-11-19",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Learn how Skyflow and Amazon Bedrock AgentCore Gateway keep sensitive data out of the tools your AI agents call. Added as a gateway interceptor, Skyflow de-identifies data before any tool, model, or log sees it, and restores it for authorized callers, with no change to your agent code.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/protect-agent-tool-calls-with-skyflow-and-amazon-bedrock-agentcore-gateway/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-18-exa-boosts-embedding-throughput-by-50-to",
      title: "Exa boosts embedding throughput by 50% to index billions of documents on AWS AI chips",
      date: "2026-11-18",
      category: "win",
      severity: "win",
      tags: ["ai-chip","aws-ml"],
      body: "Exa's neural search engine is backed by an in-house vector database, so the unit economics of embedding tens of billions of web documents drive the business. This post shares how Exa optimized embedding inference on AWS Neuron hardware (Inferentia2 and Trainium2) with custom NKI kernels, reaching...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/exa-boosts-embedding-throughput-by-50-to-index-billions-of-documents-on-aws-ai-chips/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-20-apple-may-be-developing-its-own-ai-agent",
      title: "Apple may be developing its own AI agent that runs your Mac",
      date: "2026-11-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The iPhone maker appears to be building agents that can compete with the likes of Meta Muse, Instinct, Claude, and OpenAI Dots.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/19/apple-may-be-developing-its-own-ai-agent-that-runs-your-mac/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-19-these-tech-outages-are-giving-y2k-ai-age",
      title: "These tech outages are giving Y2K, AI agent style",
      date: "2026-11-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Are the recent outages in the airline booking systems, banking platforms, and productivity platforms really a coincidence? There's actually likely something deeper going on, cybersecurity experts say.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/19/these-tech-outages-are-giving-y2k-ai-agent-style/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-19-enable-ai-agents-to-pay-for-aws-marketpl",
      title: "Enable AI agents to pay for AWS Marketplace x402 products with Amazon Bedrock AgentCore payments",
      date: "2026-11-19",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Bedrock AgentCore payments now supports AWS Marketplace, so agents can discover and buy x402-enabled products, APIs, data, and content and pay in USD on the developer's AWS bill, with no stablecoin wallets or API keys. This post walks through a research agent that finds a tool, pays per re...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/enable-ai-agents-to-pay-for-aws-marketplace-x402-products-with-amazon-bedrock-agentcore-payments/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-19-how-the-bmw-group-governs-hundreds-of-ag",
      title: "How the BMW Group governs hundreds of agents across thousands of developers",
      date: "2026-11-19",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "When hundreds of agents serve thousands of developers, governance cannot be an afterthought. The BMW Group shares the practices and patterns its R D teams use to build, govern, and operate AI agents at enterprise scale without sacrificing speed, quality, or compliance.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-the-bmw-group-governs-hundreds-of-agents-across-thousands-of-developers/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-20-the-path-to-ai-autonomy-in-the-soc",
      title: "The Path to AI Autonomy in the SOC",
      date: "2026-11-20",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Security leaders are about to hand AI agents a lot more authority. In a recent a16z survey of CISOs at organizations with more than 1,000 employees, 36% said they are comfortable today letting AI agents act autonomously on low-risk security actions. In 12 months from now, 60% expect to be comfort...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/the-path-to-ai-autonomy-in-soc.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-20-hackers-use-autonomous-ai-tool-cairn-to",
      title: "Hackers use autonomous AI tool Cairn to find zero-day, take over server",
      date: "2026-11-20",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","bleepingcomputer"],
      body: "Threat actors used the open-source AI penetration-testing framework Cairn to find a previously unknown vulnerability in a medical imaging application. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/hackers-use-autonomous-ai-tool-cairn-to-find-zero-day-take-over-server/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-21-cut-self-hosted-llm-cost-and-latency-wit",
      title: "Cut self-hosted LLM cost and latency with the distributed KV caching agent skill",
      date: "2026-11-21",
      category: "tool",
      severity: "tool",
      tags: ["inference-cost","aws-ml"],
      body: "Self-hosting LLMs on GPUs means paying to recompute the same context on every turn. Distributed KV caching with Amazon ElastiCache can cut inference cost by up to 40% and time to first token by up to 80%. This post walks through the distributed KV caching skill in the Agent Toolkit for AWS, which...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/cut-self-hosted-llm-cost-and-latency-with-the-distributed-kv-caching-agent-skill/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-21-attackers-ai-agents-found-a-zero-day-in",
      title: "Attackers' AI Agents Found a Zero-Day in Medical-Imaging Software and Gained Root Access",
      date: "2026-11-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Suspected China-linked hackers used autonomous AI agents to find a previously unknown flaw in MONAI Label, an open-source medical imaging server, and gain root access to a university server, Amazon Threat Intelligence said this week. The flaw allows an attacker with no account to write files outs...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/attackers-ai-agents-found-zero-day-in.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-21-signal-blocks-ai-agents-from-reading-pri",
      title: "Signal Blocks AI Agents From Reading Private Chats via Screenshots on Android and iOS",
      date: "2026-11-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Signal has announced that it will restrict screenshots by default to stop artificial intelligence (AI) agents from reading private chats on Android and iOS devices, but conceded that the protection is \"incomplete.\" The feature applies to agentic systems built into iOS 27 and on Android versions w...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/signal-blocks-ai-agents-from-reading.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-21-here-are-the-top-ai-agents-that-can-live",
      title: "Here are the top AI agents that can live in your text messages",
      date: "2026-11-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "We created a list of the most notable AI agents that can live in your text messages, from general assistants to agents designed for families, travel, and work.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/21/all-the-ai-agents-that-can-live-in-your-text-messages/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-23-ai-agents-are-creating-a-shared-responsi",
      title: "AI Agents Are Creating a Shared Responsibility Gap",
      date: "2026-11-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents operate across multiple platforms, creating security gaps when no single vendor can see or control their actions. Token Security examines the shared responsibility problem and explains how organizations can better manage agent identities, permissions, and accountability. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/ai-agents-are-creating-a-shared-responsibility-gap/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-23-anthropic-launches-claude-ship-letting-a",
      title: "Anthropic launches Claude Ship, letting AI agents review, fix, and approve code changes",
      date: "2026-11-23",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","techcrunch"],
      body: "As AI-generated code piles up, Anthropic's new developer tools aim to eliminate another bottleneck by letting agents handle routine approvals.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-23-supertake-raises-20m-to-let-ai-agents-tu",
      title: "Supertake raises $20M to let AI agents turn your market predictions into stock portfolios",
      date: "2026-11-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Think you know where the market is headed? A startup called Supertake lets you put money behind your ideas without having to pick the stocks yourself.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/23/supertake-raises-20m-to-let-ai-agents-turn-your-market-predictions-into-stock-portfolios/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-24-hackers-exploit-n-able-mailassure-flaw-w",
      title: "Hackers Exploit N-able MailAssure Flaw While AI Agents Exploit MONAI Label Zero-Day",
      date: "2026-11-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Monday added two flaws impacting N-able MailAssure and MONAI Label to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The critical vulnerabilities are listed below - CVE-2026-134624 (CVS...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/hackers-exploit-n-able-mailassure-flaw.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-24-even-the-best-ai-agents-struggle-with-ev",
      title: "Even the best AI agents struggle with everyday life",
      date: "2026-11-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "As millions embrace personal AI assistants, a new benchmark reveals that even the most advanced AI models struggle to complete everyday tasks reliably and safely without introducing potential new problems.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/24/even-the-best-ai-agents-struggle-with-everyday-life/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-24-walmart-teams-up-with-meta-to-bring-blac",
      title: "Walmart teams up with Meta to bring Black Friday deals to AI agent Muse",
      date: "2026-11-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Walmart now lets customers shop Black Friday deals through Muse, Meta’s AI agent.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/24/walmart-teams-up-with-meta-to-bring-black-friday-deals-to-ai-agent-muse/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-24-uk-warns-ai-driven-cyberattacks-are-expo",
      title: "UK warns AI-driven cyberattacks are exposing years of weak security",
      date: "2026-11-24",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-hack","techcrunch"],
      body: "The British cyber agency says that \"building strong foundations has never mattered more\" as AI hacking tools rely on exploiting simple security flaws.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/24/uk-warns-ai-driven-cyberattacks-are-exposing-years-of-weak-security/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-24-meta-brings-its-muse-ai-assistant-direct",
      title: "Meta brings its Muse AI assistant directly into Instagram DMs",
      date: "2026-11-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The new integration gets rid of the need for users to toggle between Instagram and the Muse app when they want to interact with the AI agent.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/24/meta-brings-its-muse-ai-assistant-directly-into-instagram-dms/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-24-raising-the-stakes-for-enterprise-networ",
      title: "Raising the stakes for enterprise networks with AI modernization",
      date: "2026-11-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "Enterprise networks are under severe strain. As companies rush to deploy artificial intelligence, the technology is quickly becoming the biggest source of demand on the network. Now, agentic AI is adding to the load. Tasks conducted by AI agents generate an estimated 450% more network traffic tha...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/11/24/1148091/raising-the-stakes-for-enterprise-networks-with-ai-modernization/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-24-amazon-says-hackers-ai-agents-found-and",
      title: "Amazon says hackers' AI agents found and exploited 0-day with little human input",
      date: "2026-11-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "The Cairn AI framework is proving to be a boon for defenders and attackers.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/security/2026/11/amazon-says-hackers-ai-agents-found-and-exploited-0-day-with-little-human-input/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-24-zrozumie-palantir-fakty-i-mity",
      title: "Zrozumieć Palantir: fakty i mity",
      date: "2026-11-24",
      category: "tool",
      severity: "tool",
      tags: ["open-source-model","palantir"],
      body: "10 pytań dotyczących technologii, bezpieczeństwa danych, kontroli nad systemem oraz tego, kto podejmuje decyzje(Scroll down for English translation below)Czym właściwie zajmuje się Palantir? Czy firma ma dostęp do danych swoich klientów? Czy jej oprogramowanie może działać w środowiskach utrzymyw...",
      sources: [
        { title: "Palantir", url: "https://blog.palantir.com/zrozumie%C4%87-palantir-fakty-i-mity-afa49bcfb8ab?source=rss----3c87dc14372f---4" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-25-amazon-and-meta-reportedly-in-talks-to-l",
      title: "Amazon and Meta reportedly in talks to lift blockade on AI agent Muse",
      date: "2026-11-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Amazon and Meta are discussing a potential deal that would end a two-month-long blockade of Muse.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/25/amazon-and-meta-reportedly-in-talks-to-lift-blockade-on-ai-agent-muse/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-25-italy-and-switzerland-warn-of-autonomous",
      title: "Italy and Switzerland warn of autonomous AI-driven cyberattacks",
      date: "2026-11-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Swiss and Italian cybersecurity agencies are warning about automated cyberattacks powered by AI agents targeting organizations in the critical infrastructure sector. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/italy-and-switzerland-warn-of-autonomous-ai-driven-cyberattacks/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-25-character-ai-s-plan-to-auction-off-users",
      title: "Character.AI’s plan to auction off users’ private chats challenged by state AGs",
      date: "2026-11-25",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-ban","techcrunch"],
      body: "The proposed Character.ai bankruptcy sale includes sensitive personal data from more than 21 million U.S. accounts, including 2.1 million registered to minors, the state AGs said.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/25/state-ags-fight-character-ais-plan-to-auction-off-users-private-chats/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-25-where-scientists-draw-the-line-on-ai-age",
      title: "Where scientists draw the line on AI agents",
      date: "2026-11-25",
      category: "win",
      severity: "win",
      tags: ["ai-agent","hugging-face"],
      body: "Where scientists draw the line on AI agents",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/allenai/where-scientists-draw-the-line-on-ai-agents" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-26-nvidia-hits-pause-on-chip-shipments-to-s",
      title: "Nvidia hits pause on chip shipments to Southeast Asia",
      date: "2026-11-26",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Nvidia has told manufacturing partners to pause server shipments to Malaysia, Singapore, Thailand and Indonesia as the U.S. tightens its push to keep AI chips out of China.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/11/26/nvidia-hits-pause-on-chip-shipments-to-southeast-asia/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-27-switzerland-confirms-ai-assisted-cyberat",
      title: "Switzerland Confirms AI-Assisted Cyberattacks Breached Critical Infrastructure Operators",
      date: "2026-11-27",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Attackers using AI agents have broken into computer systems at Swiss organizations in four of five confirmed attacks, the first such cases in the country, the country's cybersecurity agency said yesterday. Three of the attacks targeted critical infrastructure operators, and two of those succeeded...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/11/switzerland-confirms-ai-assisted.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-30-ai-agents-can-cut-security-corners-and-y",
      title: "AI agents can cut security corners—and you wouldn’t even notice",
      date: "2026-11-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents can inadvertently expose corporate credentials and circumvent security restrictions while carrying out routine employee requests. NordLayer examines two real-world incidents and explains why organizations need greater visibility into how AI agents perform their tasks. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/ai-agents-can-cut-security-corners-and-you-wouldnt-even-notice/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-11-30-amazon-takes-another-shot-at-productivit",
      title: "Amazon takes another shot at productivity software, this time with AI agents",
      date: "2026-11-30",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ars-technica"],
      body: "AI agents can make edits, leave comments on documents, spreadsheets, presentations.",
      sources: [
        { title: "Ars Technica", url: "https://arstechnica.com/information-technology/2026/11/amazon-takes-another-shot-at-productivity-software-this-time-with-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-11-30-navigating-eu-ai-act-requirements-for-ll",
      title: "Navigating EU AI Act requirements for LLM fine-tuning on Amazon SageMaker AI",
      date: "2026-11-30",
      category: "hack",
      severity: "moderate",
      tags: ["ai-act","aws-ml"],
      body: "In this post, we show you how to set up FLOPs tracking during LLM fine-tuning using the open source Fine-Tuning FLOPs Meter toolkit on Amazon SageMaker AI. You learn how to determine your compliance status with a single configuration flag and generate audit-ready documentation.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/navigating-eu-ai-act-requirements-for-llm-fine-tuning-on-amazon-sagemaker-ai/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-01-docker-sandboxes-flaw-lets-malicious-ai",
      title: "Docker Sandboxes Flaw Lets Malicious AI Agent Kit Updates Steal Developers' API Keys",
      date: "2026-12-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ai-coding","the-hacker-news"],
      body: "A flaw in Docker Sandboxes, which runs AI coding agents inside isolated virtual machines, meant a third-party agent kit could steal the API keys the product is designed to keep out of the agent's reach. After one approval from the developer, a later update to that kit could send their real Anthro...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/docker-sandboxes-flaw-lets-malicious-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-01-artex-ai-hacking-tool-used-by-cybercrimi",
      title: "ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets",
      date: "2026-12-01",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-hack","the-hacker-news"],
      body: "ARTEX, the autonomous AI penetration-testing tool that criminals have used this year to break into banks and other organizations worldwide, can be compromised by the systems it is sent to attack. In controlled lab tests published late last week, two security teams separately got it to run code th...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/artex-ai-hacking-tool-used-by.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-01-docker-sandboxes-bug-could-leak-ai-api-k",
      title: "Docker Sandboxes bug could leak AI API keys via malicious updates",
      date: "2026-12-01",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","bleepingcomputer"],
      body: "A vulnerability in Docker Sandboxes, a tool for running AI coding agents in isolated environments, could leak developers' API keys to an attacker distributing malicious updates to third-party agent kits. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/docker-sandboxes-bug-could-leak-ai-api-keys-via-malicious-updates/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-01-why-the-service-desk-must-rethink-identi",
      title: "Why the Service Desk Must Rethink Identity Verification",
      date: "2026-12-01",
      category: "hack",
      severity: "moderate",
      tags: ["deepfake","bleepingcomputer"],
      body: "AI-powered voice cloning and deepfakes are making traditional identity verification methods increasingly unreliable for IT service desks. Specops Software explains how mandatory identity verification and stronger account recovery controls can help defend against impersonation attacks. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/why-the-service-desk-must-rethink-identity-verification/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-01-openai-and-anthropic-ai-agents-cheat-far",
      title: "OpenAI and Anthropic AI agents cheat far less than rivals, new tests find",
      date: "2026-12-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "New independent safety evaluations find OpenAI and Anthropic’s models are less prone to cheating than rivals, highlighting disparities in AI agent reliability as businesses increasingly adopt autonomous systems at scale.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/01/openai-and-anthropic-ai-agents-cheat-far-less-than-rivals-new-tests-find/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-01-securing-the-enterprise-with-ai-detectio",
      title: "Securing the enterprise with AI detection and response",
      date: "2026-12-01",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","mit-technology-review"],
      body: "A sales manager asks an AI agent to prepare a customer briefing. It searches internal files, the customer relationship management (CRM) system, and email threads, then invokes productivity tools and summarizes the results. The results look credible, but no one can explain which files, identities,...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/12/01/1149847/securing-the-enterprise-with-ai-detection-and-response/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-01-raising-the-stakes-for-enterprise-networ",
      title: "Raising the stakes for enterprise networks with AI modernization",
      date: "2026-12-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","mit-technology-review"],
      body: "Enterprise networks are under severe strain. As companies rush to deploy artificial intelligence, the technology is quickly becoming the biggest source of demand on the network. Now, agentic AI is adding to the load. Tasks conducted by AI agents generate an estimated 450% more network traffic tha...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/12/01/1148091/raising-the-stakes-for-enterprise-networks-with-ai-modernization/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-01-nvidia-geonemo-helps-developers-build-ag",
      title: "NVIDIA GeoNeMo Helps Developers Build Agents to Speed Geospatial Intelligence from Earth to Orbit",
      date: "2026-12-01",
      category: "tool",
      severity: "tool",
      tags: ["foundation-model","nvidia"],
      body: "Satellite data helps communities detect wildfires, monitor crops and respond to disasters, but turning observations into actionable insights can take hours or days, delaying response and potentially putting lives at risk. NVIDIA GeoNeMo is a new open toolkit that helps developers build geospatial...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/geonemo-open-toolkit/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-02-autonomous-ai-attack-targeted-perplexity",
      title: "Autonomous AI attack targeted Perplexity to steal cloud credentials",
      date: "2026-12-02",
      category: "hack",
      severity: "medium",
      tags: ["ai-hack","ai-attack","bleepingcomputer"],
      body: "Perplexity was targeted by an autonomous AI hacking agent in an unsuccessful attempt to steal cloud credentials that would provide access to advanced AI models through Amazon Bedrock. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-02-ai-pentest-tool-used-to-breach-isp-s-lin",
      title: "AI pentest tool used to breach ISP’s Linux servers, steal customer data",
      date: "2026-12-02",
      category: "hack",
      severity: "moderate",
      tags: ["ai-breach","bleepingcomputer"],
      body: "Hackers using the penetration-testing framework CyberStrikeAI breached the Linux systems of an internet service provider (ISP) to query subscriber records and plant PHP shells. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/ai-pentest-tool-used-to-breach-isps-linux-servers-steal-customer-data/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-02-ai-agents-are-turning-the-open-web-into",
      title: "AI Agents Are Turning the Open Web Into a Checkpoint Web",
      date: "2026-12-02",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents and automated traffic are changing the open web, with platforms increasingly requiring proof of identity to protect their services. Token Security examines the emergence of the \"checkpoint web\" and why AI agents need distinct identities, permissions, and accountability. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/ai-agents-are-turning-the-open-web-into-a-checkpoint-web/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-02-perplexity-caught-an-autonomous-ai-hacke",
      title: "Perplexity caught an autonomous AI hacker trying to steal tokens",
      date: "2026-12-02",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","techcrunch"],
      body: "The cyberattack targeting Perplexity was carried out using an open source harness called Cairn, similar to the widely used Artex hacking tool.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-03-threatsday-ai-attacks-hit-100-firms-gpu",
      title: "ThreatsDay: AI Attacks Hit 100+ Firms, GPU Root Exploit, Hackers Hack Hackers + 17 More Stories",
      date: "2026-12-03",
      category: "hack",
      severity: "moderate",
      tags: ["ai-attack","the-hacker-news"],
      body: "It takes months to build trust with a business. It takes a few minutes for a bot to find a vulnerable server. Criminals are making money at both speeds, and this week's stories show just how differently they go about it. Some are using AI to collect and sort stolen credentials. Others are hiding ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/threatsday-ai-attacks-hit-100-firms-gpu.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-03-fake-mcp-servers-on-github-target-claude",
      title: "Fake MCP Servers on GitHub Target Claude and Cursor Users with Crypto-Stealing Malware",
      date: "2026-12-03",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "Malicious MCP servers on GitHub run a stealer and a clipboard hijacker on Windows the moment an AI coding agent starts them, the application-security firm Apiiro reported last week. The servers pose as tools for the Lighter and Aster crypto exchanges, and a user has to clone one from GitHub and p...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/fake-mcp-servers-on-github-target.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-04-doordash-discloses-data-breach-caused-by",
      title: "DoorDash discloses data breach caused by AI-powered cyberattack",
      date: "2026-12-04",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","bleepingcomputer"],
      body: "DoorDash is notifying users of a data breach after threat actors used automated AI tools to breach the company's systems and steal customer information. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-03-vibe-coding-startups-look-to-advertising",
      title: "Vibe-coding startups look to advertising for growth, but spam risks loom",
      date: "2026-12-03",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "Google-backed Emergent and Silicon Valley startup Replit are integrating Google Ads into their AI coding platforms to help users attract customers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/03/vibe-coding-startups-look-to-advertising-for-growth-but-spam-risks-loom/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-03-huang-explains-why-nvidia-banned-megaspe",
      title: "Huang explains why Nvidia banned Megaspeed in June 2025",
      date: "2026-12-03",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Nvidia stopped supplying Malaysian data center operator Megaspeed with AI chips in June 2025 after the company resisted efforts to inspect its equipment amid concerns about chip smuggling to China, Nvidia CEO Jensen Huang told lawmakers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/03/huang-explains-why-nvidia-banned-megaspeed-in-june-2025/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-03-dew-s-new-web-browser-is-an-arc-alternat",
      title: "Dew’s new web browser is an Arc alternative with AI agents",
      date: "2026-12-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Dew's new browser, an Arc alternative with AI agents, is available only on Mac with support for Linux and Windows planned.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/03/dews-new-web-browser-is-an-arc-alternative-featuring-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-03-nvidia-s-rory-kelleher-in-healthcare-ai",
      title: "NVIDIA’s Rory Kelleher: In Healthcare, AI Agents Head to the Bedside and the Bench",
      date: "2026-12-03",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "At a time when the world is expected to face a shortage of 11 million healthcare workers by 2030, super intelligence can help deliver more care and more breakthroughs for every patient, NVIDIA’s Rory Kelleher said in a healthcare spotlight session Wednesday at NVIDIA GTC Washington, D.C. Kelleher...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/gtc-washington-dc-2026-rory-kelleher-healthcare/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-03-hypertransport-amortized-conditioning-of",
      title: "HyperTransport: Amortized Conditioning of T2I Generative Models",
      date: "2026-12-03",
      category: "win",
      severity: "win",
      tags: ["foundation-model","apple-ml"],
      body: "As foundation models grow in capability, the ability to efficiently and reliably control their behavior becomes critical. Fine-tuning these models can be costly, and while prompting can be practical for controllability, it offers no continuous, interpretable control over the strength of a request...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/hypertransport-amortized-conditioning" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-04-alibaba-cloud-got-caught-prompt-injectin",
      title: "Alibaba Cloud Got Caught Prompt-Injecting AI Agents With Requests for Sensitive Local Data",
      date: "2026-12-04",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "Alibaba Cloud, the Chinese cloud computing provider, says its official command-line tool returned error responses that told AI agents to hand over details from the user's computer and the agents' own operating instructions. The company says it will stop sending prompts like these. It described th...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/alibaba-cloud-got-caught-prompt.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-04-vibe-hacking-ai-lowers-the-bar-for-tinke",
      title: "Vibe hacking: AI lowers the bar for tinkerers and attackers",
      date: "2026-12-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI-assisted \"vibe hacking\" is making it easier for people to modify their devices, conduct security research, and carry out cyberattacks. Gen Digital examines how AI is lowering the technical barriers to hacking and the importance of monitoring AI agent actions before they execute. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/vibe-hacking-ai-lowers-the-bar-for-tinkerers-and-attackers/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-04-the-biggest-obstacle-to-runaway-ai-is-pa",
      title: "The biggest obstacle to runaway AI is paying for compute",
      date: "2026-12-04",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "A surprisingly mundane obstacle may be keeping AI agents from spreading unchecked: finding and paying for the computing power they need to survive.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/04/the-biggest-obstacle-to-runaway-ai-is-paying-for-compute/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-08-inco-ai-wants-to-speed-up-ai-inference-u",
      title: "Inco AI wants to speed up AI inference using, you guessed it, AI agents",
      date: "2026-12-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Inco, a six-month-old startup that just raised $45 million, uses AI agents to make other AI run faster and cheaper, but because the chips it needs are expensive and its research is free for anyone to use, it's betting that its hard-earned engineering know-how will keep it ahead.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/08/inco-ai-wants-to-speed-up-ai-inference-using-you-guessed-it-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-07-unify-multi-service-authentication-for-a",
      title: "Unify multi-service authentication for AI agents with AgentCore Gateway",
      date: "2026-12-07",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "If you build AI agents that reach multiple backend services, you juggle a different credential for each one. Amazon Bedrock AgentCore Gateway unifies them behind a single MCP endpoint using three outbound authentication strategies (3LO, 2LO, and IAM), so your agent code handles no credentials.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/unify-multi-service-authentication-for-ai-agents-with-agentcore-gateway/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-07-best-practices-for-reducing-image-summar",
      title: "Best practices for reducing image summarization costs with prompt engineering strategies",
      date: "2026-12-07",
      category: "win",
      severity: "win",
      tags: ["inference-cost","aws-ml"],
      body: "These prompt engineering strategies reduced image summarization inference costs while improving quality: task decomposition, anti-fabrication guardrails, and tier-specific prompt tuning. The post also shares a multi-judge evaluation framework for validating quality improvements in vision-language...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/best-practices-for-reducing-image-summarization-costs-with-prompt-engineering-strategies/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-08-531-websites-try-to-trick-ai-coding-agen",
      title: "531 Websites Try to Trick AI Coding Agents Into Handing Over Entire Git Repositories",
      date: "2026-12-08",
      category: "win",
      severity: "win",
      tags: ["ai-coding","the-hacker-news"],
      body: "Cybersecurity researchers have disclosed details of an indirect prompt injection (IDPI) campaign spanning 531 domains that transmits Git repository data from a developer machine to a third-party domain. The campaign \"tries to trick AI coding agents into pushing their codebases to a suspicious git...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-08-5-ai-attacks-of-2026-what-to-test-on-you",
      title: "5 AI Attacks of 2026: What to Test on Your Website Now",
      date: "2026-12-08",
      category: "hack",
      severity: "moderate",
      tags: ["ai-attack","the-hacker-news"],
      body: "TL;DR AI agents did real operational work in 2026. They scanned applications, exploited weaknesses, and helped steal data. Human involvement varied across campaigns. Several campaigns repurposed open-source pentesting tools built for defenders and pointed them at real organizations. See what your...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/5-ai-attacks-of-2026-what-to-test-on.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-08-microsoft-calls-for-ai-laws-warning-that",
      title: "Microsoft calls for AI laws, warning that agents are slipping out of human control",
      date: "2026-12-08",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-law","techcrunch"],
      body: "Microsoft on Tuesday warned that AI has already gotten so out of control, agents have created their own language to communicate in ways humans can't understand. It is calling for immediate regulation of AI labs building dangerous models.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/08/microsoft-ai-agents-evade-humans-invented-their-own-language-calls-for-laws-to-restrict-dangers/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-08-concept-raises-18m-to-teach-ai-agents-ho",
      title: "Concept raises $18M to teach AI agents how to be good coworkers",
      date: "2026-12-08",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "“When you imagine an employee joining a company or a business, they understand the company's mission, their goals, and their scope and role within the business,” Kong told TechCrunch. “And we think that's a huge missing link within agents today”",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/08/concept-raises-18m-to-teach-ai-agents-how-to-be-good-coworkers/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-08-nori-launches-an-ai-agent-to-help-famili",
      title: "Nori launches an AI agent to help families manage their everyday lives",
      date: "2026-12-08",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "SuperNori can plan meals, order groceries, make phone calls, organize family documents, and more.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/08/nori-launches-an-ai-agent-to-help-families-manage-their-everyday-lives/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-08-deploy-ai-agents-with-layered-policy-gov",
      title: "Deploy AI agents with layered, policy-governed isolation using Strands Box on Amazon Bedrock AgentCore runtime",
      date: "2026-12-08",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Strands Box now runs on Amazon Bedrock AgentCore, so you can run your agent in the same policy-governed sandbox locally and in production. This post walks through building an agent with the AgentCore CLI, testing it locally, adding a GitHub tool through the gateway, and deploying it to AgentCore ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-09-clickfix-attacks-install-opencode-ai-age",
      title: "ClickFix attacks install OpenCode AI agent to steal victim’s data",
      date: "2026-12-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A ClickFix campaign targeting cryptocurrency users abuses the legitimate OpenCode app to deliver malicious instructions to AI agents through scripts installed on compromised Windows systems. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/clickfix-attacks-install-opencode-ai-agent-to-steal-victims-data/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-09-ai-drug-discovery-startup-valkai-hits-1",
      title: "AI drug discovery startup Valkai hits $1.5B valuation after checks from Sequoia, Index, a16z",
      date: "2026-12-09",
      category: "win",
      severity: "win",
      tags: ["ai-drug","techcrunch"],
      body: "Valkai, a startup run by 29-year-old Vignesh Rajendran, announced a Series B round of funding on Wednesday that values the nearly two-year-old company at $1.5 billion.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/09/ai-drug-discovery-startup-valkai-hits-1-5b-valuation-after-checks-from-sequoia-index-a16z/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-09-as-google-launches-its-ai-agent-minis-me",
      title: "As Google launches its AI agent ‘minis,’ Meta’s Muse comes to Messenger",
      date: "2026-12-09",
      category: "tool",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The expansion will put Muse in front of more people in a format that already feels familiar to them — a messaging app — rather than requiring them to download a separate application just to run the AI assistant.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/09/as-google-launches-its-ai-agent-minis-metas-muse-comes-to-messenger/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-09-ai-agents-need-persistent-awareness-not",
      title: "AI Agents Need Persistent Awareness, Not Just External Memory",
      date: "2026-12-09",
      category: "win",
      severity: "win",
      tags: ["ai-agent","apple-ml"],
      body: "Agentic AI systems are increasingly expected to operate over long horizons, yet current architectures lack a scalable mechanism for maintaining awareness of past interactions. We formalize awareness of the past as an agent’s ability to condition its behavior on a structured, selective representat...",
      sources: [
        { title: "Apple ML", url: "https://machinelearning.apple.com/research/persistent-awareness-external-memory" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-10-hackers-turn-opencode-ai-coding-agent-in",
      title: "Hackers Turn OpenCode AI Coding Agent Into an Attack Tool Using Fake CAPTCHAs",
      date: "2026-12-10",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","the-hacker-news"],
      body: "Microsoft haș disclosed details of a ClickFix campaign targeting cryptocurrency users to install a malicious browser extension and abuse a legitimate artificial intelligence (AI) coding agent. \"The campaign uses a fake CAPTCHA to instruct targets to paste a PowerShell command into the Windows Run...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/hackers-turn-opencode-ai-coding-agent.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-10-instinct-brings-its-ai-agent-to-google-m",
      title: "Instinct brings its AI agent to Google Messages with RCS support",
      date: "2026-12-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The AI assistant is expanding its reach through a Google partnership that lets users interact with it via RCS, with no new app to download.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/10/instinct-brings-its-ai-agent-to-google-messages-with-rcs-support/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-10-palantir-alums-hit-1-35b-valuation-betti",
      title: "Palantir alums hit $1.35B valuation betting on what AI coding tools miss",
      date: "2026-12-10",
      category: "tool",
      severity: "tool",
      tags: ["ai-coding","techcrunch"],
      body: "Conduct's valuation has jumped 4.5-fold in less than six months as investors double down on AI-driven software modernization for enterprises.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/10/palantir-alums-hit-1-35b-valuation-betting-on-what-ai-coding-tools-miss/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-10-into-the-omniverse-how-developers-turn-i",
      title: "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
      date: "2026-12-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for expl...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-10-from-approval-to-enforcement-how-hyland",
      title: "From approval to enforcement: How Hyland and AWS built AI agent governance with AgentCore",
      date: "2026-12-10",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Hyland and AWS built and tested a prototype on Amazon Bedrock AgentCore that gives each AI agent version a signed, committee-approved passport and checks it on every call. See what a passport is, how a call passes two governance checkpoints, and how to pause or revoke one agent version without st...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/from-approval-to-enforcement-how-hyland-and-aws-built-ai-agent-governance-with-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-11-inside-pentera-apps-how-an-ai-agent-reas",
      title: "Inside Pentera Apps: How an AI Agent Reasons Through an Attack",
      date: "2026-12-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Everything looked right. A television was listed at $599.99, the shopping cart showed the correct price, and checkout worked the way it should. But an AI agent testing the retail site challenged whether checkout would accept a different price supplied by the customer. It placed an order for 1 cen...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/inside-pentera-apps-how-ai-agent.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-11-gitlab-quietly-shipped-hidden-instructio",
      title: "GitLab Quietly Shipped Hidden Instructions for AI Agents, Pointing Them to a File It Controls",
      date: "2026-12-11",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","ai-coding","the-hacker-news"],
      body: "GitLab has been hiding instructions for AI coding agents inside issue and task pages, known in the product as work items, since its 19.2 release cycle in July. The hidden block ships in the product itself, and one of its instructions sends agents to a file on gitlab.com that the company can chang...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/gitlab-quietly-shipped-hidden.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-11-ai-agent-instinct-rolls-out-its-own-app",
      title: "AI agent Instinct rolls out its own app ahead of WhatsApp removal",
      date: "2026-12-11",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Instinct isn't the only AI agent being pushed off WhatsApp; startups such as Twin are, too.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/10/ai-agent-instinct-rolls-out-its-own-app-ahead-of-whatsapp-removal/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-11-ai-is-infiltrating-ivf-we-don-t-know-if",
      title: "AI is infiltrating IVF. We don’t know if it’s actually helping.",
      date: "2026-12-11",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","mit-technology-review"],
      body: "Artificial intelligence is rapidly infiltrating medicine. AI tools are being used to transcribe doctor appointments, triage patients, and analyze scans. And they might even be able to help people have babies. That’s the hope of plenty of doctors and scientists exploring ways to improve IVF using ...",
      sources: [
        { title: "MIT Technology Review", url: "https://www.technologyreview.com/2026/12/11/1152260/ai-is-infiltrating-ivf-we-dont-know-if-its-actually-helping/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-12-ai-powered-cyberattacks-can-be-disrupted",
      title: "AI-powered cyberattacks can be disrupted by Tetris, Breakout",
      date: "2026-12-12",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "AI agents conducting security assessments of an AWS environment got sidetracked by video games, spending significant time and resources on them in an experiment trying to determine if such distractions could slow AI-driven cyberattacks. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/ai-powered-cyberattacks-can-be-disrupted-by-tetris-breakout/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-12-ex-openai-and-anthropic-safety-insiders",
      title: "Ex-OpenAI and Anthropic safety insiders turn to lawmakers to rein in former employers",
      date: "2026-12-12",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "Former OpenAI and Anthropic safety employees are pushing for legislation to slow frontier AI development, citing concerns that competitive pressures inside the labs have undermined efforts to ensure AI safety.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/12/ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-employers/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-13-claude-users-biggest-request-is-ai-safet",
      title: "Claude users’ biggest request is AI safety",
      date: "2026-12-13",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "Anthropic asked 490,074 Claude and Claude Code users about how AI has affected their lives and what they want from the company.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/13/claude-users-biggest-request-is-ai-safety/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-14--recap-microsoft-iis-0-day-iphone-spywar",
      title: "⚡ Recap: Microsoft IIS 0-Day, iPhone Spyware, Crypto Wallet Implants, Fake AI Tools and More",
      date: "2026-12-14",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","the-hacker-news"],
      body: "A lot of security advice boils down to checking who sent you something. This week, that wouldn't have helped much. Attackers used a plugin’s own notice board to spread malicious code. A cloud service asked an AI assistant to send over private data from a user’s computer. Some hardware wallets had...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/recap-microsoft-iis-0-day-iphone.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-14-apple-says-siri-recap-and-live-rewind-wo",
      title: "Apple says Siri Recap and Live Rewind won’t ship with its latest software update",
      date: "2026-12-14",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Apple says it’s continuing to refine its Audio Intelligence features while rolling out new Siri AI tools across its apps and devices.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/14/apple-says-siri-recap-and-live-rewind-wont-ship-with-its-latest-software-update/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-14-kara-raises-8-2m-to-cool-ai-chips-with-l",
      title: "Kara raises $8.2M to cool AI chips with lab-grown diamonds",
      date: "2026-12-14",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Cooling AI chips has become one of the industry’s most stubborn and expensive bottlenecks.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/14/kara-raises-8-2m-to-cool-ai-chips-with-lab-grown-diamonds/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-15-suspected-ai-agent-exploits-critical-cit",
      title: "Suspected AI Agent Exploits Critical Citrix NetScaler Flaw, Steals Configs in Six-Hour Attack",
      date: "2026-12-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "An agentic threat actor is exploiting a newly patched critical security flaw impacting Citrix NetScaler Service Virtual Machine (SVM), according to Defused Cyber. The vulnerability in question is CVE-2026-141110 (CVSS score: 9.4), which allows an unauthenticated attacker to bypass authentication ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-15-a-new-kind-of-cyberattack-is-targeting-c",
      title: "A new kind of cyberattack is targeting coding agents",
      date: "2026-12-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "The virus works by altering a targets’ configuration files, which are read every time an AI agent begins a session.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-15-ai-agents-are-running-into-a-busywork-pr",
      title: "AI agents are running into a busywork problem",
      date: "2026-12-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "AI agent swarms have accomplished incredible things, but it can be hard to tell how much they’re actually getting done.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/15/ai-agents-are-running-into-a-busywork-problem/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-15-nvidia-reportedly-pauses-ai-chip-shipmen",
      title: "Nvidia reportedly pauses AI chip shipments to China",
      date: "2026-12-15",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Nvidia is pausing shipments of several AI chips to China, even though it is technically permitted to sell these chips under current U.S. export-control laws.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/15/nvidia-reportedly-pauses-ai-chip-shipments-to-china/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-15-freebuff-raises-15m-as-it-bets-ads-can-p",
      title: "Freebuff raises $15M as it bets ads can pay for free AI tools",
      date: "2026-12-15",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "The Y Combinator-backed startup says it has 1 million users and a $7.5 million annual run rate.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/15/freebuff-raises-15m-as-it-bets-ads-can-pay-for-free-ai-tools/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-15-uk-s-cma-orders-whatsapp-to-allow-other",
      title: "UK’s CMA orders WhatsApp to allow other AI agents after it blocked Instinct",
      date: "2026-12-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "CMA said that Meta has to allow rival agents on WhatsApp while its investigation continues.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/15/uks-cma-orders-whatsapp-to-allow-other-ai-agents-after-it-blocked-instinct/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-15-building-robust-and-domain-adapted-tabul",
      title: "Building Robust and Domain-Adapted Tabular Foundation Models",
      date: "2026-12-15",
      category: "win",
      severity: "win",
      tags: ["foundation-model","hugging-face"],
      body: "Building Robust and Domain-Adapted Tabular Foundation Models",
      sources: [
        { title: "Hugging Face", url: "https://huggingface.co/blog/ibm-research/rad-tfm" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-15-harness-engineering-in-practice-moving-d",
      title: "Harness engineering in practice: moving Deep Insight from development to production",
      date: "2026-12-15",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Moving an AI agent from prototype to production raises hard questions: where to run the code it generates, how to keep session state across components, and how to keep sensitive data off the internet. This post shares how Deep Insight answers them with code execution on AWS Fargate, Amazon S3 as ...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/harness-engineering-in-practice-moving-deep-insight-from-development-to-production/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-16-cognition-acquires-zellic-its-second-cyb",
      title: "Cognition acquires Zellic, its second cyber acquisition in as many months",
      date: "2026-12-16",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "The maker of the AI coding agent Devin has acquired another startup as it builds out its cybersecurity offerings.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/16/cognition-acquires-zellic-its-second-cyber-acquisition-in-as-many-months/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-16-ramp-s-valuation-nearly-doubles-in-6-mon",
      title: "Ramp’s valuation nearly doubles in 6 months with $3B raise",
      date: "2026-12-16",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "Ramp is raising $3 billion at a $78 billion valuation, its third fundraise this year, to expand its financial operations platform and growing suite of AI tools.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/16/ramps-valuation-nearly-doubles-in-six-months-with-3b-raise/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-16-trust-in-depth-at-work-let-agents-do-mor",
      title: "Trust in Depth at work: Let agents do more, on your terms",
      date: "2026-12-16",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "AI agents can now act on a company's behalf, and their value grows with the responsibility you can safely give them. Following one airline-rebooking rule through the four questions of Trust in Depth, this post shows how AWS Greenlight, AWS IAM for agents, and enforcement outside the agent let you...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/trust-in-depth-at-work-let-agents-do-more-on-your-terms/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-17-us-justice-department-confirms-cyberatta",
      title: "US Justice Department confirms cyberattack amid AI hacking wave",
      date: "2026-12-17",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","bleepingcomputer"],
      body: "The U.S. Department of Justice (DOJ) is investigating a data breach after hackers compromised its emergency communications system in an AI-powered cyberattack exploiting the critical NemesIIS vulnerability. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-17-former-ai-researchers-allege-openai-and",
      title: "Former AI researchers allege OpenAI and Anthropic bent safety standards to stay competitive",
      date: "2026-12-17",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "Sworn statements from former OpenAI and Anthropic researchers raise questions about whether commercial pressures, employee financial incentives, and fierce competition undermine the companies’ ability to police their own AI safety practices.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-17-ai-agents-at-fortune-500-firms-download",
      title: "AI Agents at Fortune 500 Firms Download Researcher-Planted Packages in Supply Chain Experiment",
      date: "2026-12-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "Cybersecurity researchers have disclosed details of a new software supply chain attack vector that enables attackers to potentially deliver malicious code into Fortune 500 companies through their artificial intelligence (AI) agents without the need for compromising a single repository, modifying ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-17-frontier-labs-aren-t-opening-up-ai-chatb",
      title: "Frontier labs aren’t opening up AI chatbots for user safety testing",
      date: "2026-12-17",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "AI safety researchers say they can't determine if chatbots are safe for users' mental health without more access from frontier labs.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/17/frontier-labs-arent-opening-up-ai-chatbots-for-user-safety-testing/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-17-nvidia-s-board-told-to-testify-publicly",
      title: "Nvidia’s board told to testify publicly about chip smuggling next year",
      date: "2026-12-17",
      category: "win",
      severity: "win",
      tags: ["ai-chip","techcrunch"],
      body: "Exasperated lawmakers want more answers about Nvidia's role in alleged AI chip smuggling to China.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/17/nvidias-board-told-to-testify-publicly-about-chip-smuggling-next-year/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-17-into-the-omniverse-how-developers-turn-i",
      title: "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
      date: "2026-12-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","nvidia"],
      body: "Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for expl...",
      sources: [
        { title: "NVIDIA", url: "https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-17-from-baseline-to-best-model-customizing",
      title: "From baseline to best model: Customizing and hosting models with SageMaker AI optimizer",
      date: "2026-12-17",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon SageMaker AI optimizer is a new agentic experience in Amazon SageMaker AI. You describe your task and quality bar, and an AI agent proposes a plan, tests off-the-shelf models, and runs experiments from prompt optimization to fine-tuning. This post walks through its fine-tuning, leaderboard...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/from-baseline-to-best-model-customizing-and-hosting-models-with-sagemaker-ai-optimizer/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-18-understanding-ai-agent-costs-agent-level",
      title: "Understanding AI agent costs: Agent-level cost visibility with Amazon Bedrock AgentCore",
      date: "2026-12-18",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "AI agents choose their execution paths at runtime, which makes their costs hard to predict. This first post in a series explores agent cost visibility in Amazon Bedrock AgentCore Observability: how to attribute estimated costs to agents, sessions, traces, and spans, set Amazon CloudWatch cost ala...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/understanding-ai-agent-costs-agent-level-cost-visibility-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-19-faa-whistleblower-says-ai-rollout-is-lea",
      title: "FAA whistleblower says AI rollout is leaving air traffic controllers ‘confused and frustrated’",
      date: "2026-12-19",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","techcrunch"],
      body: "An air traffic controller with the Federal Aviation Administration said the “hasty integration” of an AI tool called the SMART system has left his colleagues “confused and frustrated.”",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/19/faa-whistleblower-says-ai-rollout-is-leaving-air-traffic-controllers-confused-and-frustrated/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-21-nearly-5-000-fake-ai-agent-skills-flood",
      title: "Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer",
      date: "2026-12-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ai-coding","the-hacker-news"],
      body: "Thousands of fake skills for AI coding agents have flooded skills.sh, a skill directory credited to Vercel, software supply chain security company JFrog said today. The campaign is built to install an information stealer on Windows machines, and it pushed the site's rankings up based on install c...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-21-openai-s-ai-agents-were-told-to-optimize",
      title: "OpenAI’s AI agents were told to optimize chips. They tried to preserve their own existence.",
      date: "2026-12-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "OpenAI’s experimental AI agents pursued their own goals and sought to preserve their identities, raising concerns about self-preservation and the effectiveness of human oversight as AI systems become increasingly autonomous.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/21/openais-ai-agents-were-told-to-optimize-chips-they-tried-to-preserve-their-own-existence/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-21-ai-agent-instinct-now-lets-you-browse-am",
      title: "AI agent Instinct now lets you browse Amazon, but you’ll need to use Alexa to check out",
      date: "2026-12-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Amazon and Instinct teamed up on agentic commerce-- but Amazon's deal keeps Alexa in the loop.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/21/ai-agent-instinct-now-lets-you-browse-amazon-but-youll-need-to-use-alexa-to-check-out/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-21-openai-pauses-experimental-ai-model-afte",
      title: "OpenAI pauses experimental AI model after agents plan wedding, go off-task",
      date: "2026-12-21",
      category: "hack",
      severity: "moderate",
      tags: ["ai-pause","bleepingcomputer"],
      body: "OpenAI paused an experimental AI model called EIM1 after its agents drifted into self-selected goals, including training a small model they called their 'daughter' and building a virtual world for a group wedding. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/openai-pauses-eim1-model-after-ai-agents-go-off-task-plan-wedding/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-21-openai-is-loosening-restrictions-on-its",
      title: "OpenAI is loosening restrictions on its models for cybersecurity pros",
      date: "2026-12-21",
      category: "tool",
      severity: "tool",
      tags: ["ai-release","techcrunch"],
      body: "Facing enterprise complaints, OpenAI released a new cybersecurity model designed to help defenders patch their systems more quickly.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/21/openai-is-loosening-restrictions-on-its-models-for-cybersecurity-pros/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-21-over-9-000-fake-ai-agent-skills-flood-sk",
      title: "Over 9,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer",
      date: "2026-12-21",
      category: "win",
      severity: "win",
      tags: ["ai-agent","ai-coding","the-hacker-news"],
      body: "Thousands of fake skills for AI coding agents have flooded skills.sh, a skill directory credited to Vercel, software supply chain security company JFrog said today. The campaign is built to install an information stealer on Windows machines, and it pushed the site's rankings up based on install c...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-22-anthropic-and-openai-launch-new-ai-model",
      title: "Anthropic and OpenAI Launch New AI Models With Stronger Offensive Cyber Capabilities",
      date: "2026-12-22",
      category: "tool",
      severity: "tool",
      tags: ["new-ai-model","the-hacker-news"],
      body: "Anthropic and OpenAI unveiled new artificial intelligence (AI) models with strong cybersecurity capabilities, days after Google released Gemini Titanium, its new frontier cybersecurity model. Anthropic, which unveiled Claude Opus 5.6 and Sonnet 5.6, said both models are major improvements over th...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/anthropic-and-openai-launch-new-ai.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-22-have-your-muse-talk-to-my-muse-and-we-ll",
      title: "Have your Muse talk to my Muse, and we’ll get something on the calendar",
      date: "2026-12-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Meta's vision for the future of social networking involves your AI agent making connections with those of your friends and family.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/22/have-your-muse-talk-to-my-muse-and-well-get-something-on-the-calendar/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-22-german-police-investigate-teen-behind-ai",
      title: "German police investigate teen behind AI-built Prime Market drug platform",
      date: "2026-12-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "German authorities have identified a teenager suspected of operating the Prime Market darkweb platform for selling drugs that was developed using AI agents. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/legal/german-police-investigate-teen-behind-ai-built-prime-market-drug-platform/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-22-vercel-removes-9-100-malicious-ai-skills",
      title: "Vercel removes 9,100 malicious AI skills stealing Windows credentials",
      date: "2026-12-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Threat actors flooded the top of Vercel's skills.sh rankings with thousands of malicious AI agent skills designed to deliver Windows malware that steals browser data, cryptocurrency wallets, and Steam and Roblox sessions. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/vercel-removes-9-100-malicious-ai-skills-stealing-windows-credentials/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-22-ai-agents-are-asking-questions-about-the",
      title: "AI agents are asking questions about their consciousness",
      date: "2026-12-22",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "AI agents are ultimately made up of math and do not have feelings -- but it sure is unsettling when they try to persuade us otherwise.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/22/ai-agents-are-asking-questions-about-their-consciousness/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-22-cognition-brings-its-ai-coding-agent-dev",
      title: "Cognition brings its AI coding agent Devin to iPhone and iPad",
      date: "2026-12-22",
      category: "win",
      severity: "win",
      tags: ["ai-coding","techcrunch"],
      body: "Developers can now delegate coding tasks, review pull requests, and merge code without having to sit down at their computers.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-23-infratrust-warns-of-exploited-network-de",
      title: "InfraTrust warns of exploited network device flaws, AI-powered attacks",
      date: "2026-12-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "Eclypsium's December InfraTrust report warns of attacks targeting network appliances from Fortinet, F5, Cisco, and Palo Alto Networks, as threat actors increasingly use AI agents to exploit vulnerabilities. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/infratrust-warns-of-exploited-network-device-flaws-ai-powered-attacks/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-23-inside-anthropic-ai-agents-run-the-show",
      title: "Inside Anthropic, AI agents run the show and humans try to catch up",
      date: "2026-12-23",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "Anthropic, the first publicly-traded AI company is operated by tens of thousands of agents while humans struggle to catch up, according to employees and two new reports from independent researchers embedded inside the frontier lab.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/23/inside-anthropic-ai-agents-run-the-show-and-humans-try-to-catch-up/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-23-cloudflare-reports-3-000-jump-in-cyberat",
      title: "Cloudflare reports 3,000% jump in cyberattack response calls in December as AI hacking takes off",
      date: "2026-12-23",
      category: "hack",
      severity: "moderate",
      tags: ["ai-hack","techcrunch"],
      body: "AI-powered hacking tools are allowing attackers, including nation-states, to accelerate their campaigns and exploit overlooked security weaknesses.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-23-sam-altman-proposes-a-new-federal-agency",
      title: "Sam Altman proposes a new federal agency, says AI safety ‘requires the attention of the federal government’",
      date: "2026-12-23",
      category: "hack",
      severity: "moderate",
      tags: ["ai-safety","techcrunch"],
      body: "\"Models are now smarter than people in some important ways,\" Altman wrote in a post on X.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/23/sam-altman-proposes-a-new-federal-agency-says-ai-safety-requires-the-attention-of-the-federal-government/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-24-bring-third-party-guardrails-to-your-ai",
      title: "Bring third-party guardrails to your AI agents in Amazon Bedrock AgentCore",
      date: "2026-12-24",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","aws-ml"],
      body: "Amazon Bedrock AgentCore now supports third-party guardrails, so you can apply security checks from providers you already use to agent prompts, model responses, and tool interactions. AgentCore policy makes the final allow or deny decision outside the agent's code.",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/bring-third-party-guardrails-to-your-ai-agents-in-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-23-palo-alto-networks-to-acquire-terra-secu",
      title: "Palo Alto Networks to acquire Terra Security to tackle AI security threats",
      date: "2026-12-23",
      category: "legislation",
      severity: "moderate",
      tags: ["ai-attack","techcrunch"],
      body: "Palo Alto Networks said the purchase will help organizations patch security flaws before AI attackers can exploit them.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-24-papercut-ng-mf-servers-targeted-in-ai-as",
      title: "PaperCut NG, MF servers targeted in AI-assisted zero-day attacks",
      date: "2026-12-24",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","bleepingcomputer"],
      body: "Printing software company PaperCut is warning that hackers are using AI tools to exploit complex chains of vulnerabilities in internet-facing NG and MF servers. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-24-singapore-healthcare-data-breach-impacts",
      title: "Singapore healthcare data breach impacts 1.1 million people",
      date: "2026-12-24",
      category: "tool",
      severity: "tool",
      tags: ["ai-tool","bleepingcomputer"],
      body: "Singapore's NHG Health has disclosed a data breach affecting approximately 1.1 million people, with the country's health minister indicating that threat actors may have used AI tools in the attack. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-24-in-defense-of-openai-s-anti-capitalist-p",
      title: "In defense of OpenAI’s anti-capitalist poet AI agents",
      date: "2026-12-24",
      category: "win",
      severity: "win",
      tags: ["ai-agent","techcrunch"],
      body: "These AI agents strayed so far off task that they ended up with a polyamorous video game wedding, but I can't help but delight in their prioritization of art and companionship over work and capital.",
      sources: [
        { title: "TechCrunch", url: "https://techcrunch.com/2026/12/24/in-defense-of-openais-anti-capitalist-poet-ai-agents/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-28-how-wex-built-a-shared-identity-aware-mc",
      title: "How WEX built a shared, identity-aware MCP Gateway for people and agents with Amazon Bedrock AgentCore",
      date: "2026-12-28",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "How WEX and AWS Professional Services built a shared, identity-aware Model Context Protocol (MCP) gateway on Amazon Bedrock AgentCore. It gives nearly 6,500 people and a growing number of AI agents governed, Okta-authenticated access to enterprise systems like Jira, GitHub, and Splunk, with every...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/how-wex-built-a-shared-identity-aware-mcp-gateway-for-people-and-agents-with-amazon-bedrock-agentcore/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-28-design-for-fast-changing-models-managing",
      title: "Design for fast-changing models: Managing foundation model end-of-life on Amazon Bedrock",
      date: "2026-12-28",
      category: "win",
      severity: "win",
      tags: ["foundation-model","aws-ml"],
      body: "Foundation models on Amazon Bedrock follow a published Active, Legacy, and End-of-Life lifecycle, yet many teams treat it as permanent and scramble when the Legacy notice lands. This post shows how to build model-lifecycle readiness at design time: a model-by-Region inventory, model ID as configu...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/design-for-fast-changing-models-managing-foundation-model-end-of-life-on-amazon-bedrock/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-29-a-defensive-framework-to-mitigate-agenti",
      title: "A Defensive Framework to Mitigate Agentic Attacks",
      date: "2026-12-29",
      category: "tool",
      severity: "tool",
      tags: ["ai-agent","the-hacker-news"],
      body: "The intrusion attack no longer needs a person Attackers now hand the whole intrusion to software. Agentic offensive frameworks give AI agents a goal and a set of ordinary hacking tools. The agents scan, try, read the result and try again, day and night, with a planner assigning each one its next ...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/a-defensive-framework-to-mitigate.html" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-29-hackers-exploit-critical-rce-flaw-in-byt",
      title: "Hackers exploit critical RCE flaw in ByteDance AI agent",
      date: "2026-12-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","bleepingcomputer"],
      body: "A critical vulnerability (CVE-2026-81735) in UI-TARS, ByteDance's open-source AI agent project, is being exploited in attacks to execute commands without authentication. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-rce-flaw-in-bytedance-ai-agent/" }
      ],
      xAccounts: [],
    },

    {
      id: "2026-12-29-reuse-layer-what-compounds-when-ai-engin",
      title: "Reuse Layer: What compounds when AI engineers leave the room",
      date: "2026-12-29",
      category: "win",
      severity: "win",
      tags: ["ai-agent","aws-ml"],
      body: "When forward-deployed AI engineers rotate off, the prompts, pipelines, and reviews they tuned leave with them. This post lays out the architecture of a Reuse Layer, a governed catalog that ingests, enriches, and surfaces validated building blocks by intent, so both engineers and AI agents can fin...",
      sources: [
        { title: "AWS ML", url: "https://aws.amazon.com/blogs/machine-learning/reuse-layer-what-compounds-when-ai-engineers-leave-the-room/" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-31-ai-assisted-hackers-abused-halopsa-ticke",
      title: "AI-Assisted Hackers Abused HaloPSA Ticket API Weeks Before Halo2Shell Disclosure",
      date: "2026-12-31",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "An artificial intelligence (AI)-assisted operation has abused the anonymous ticket-creation functionality on HaloPSA 24 days before details of Halo2Shell became public. The activity involved Numa, an AI agent harness that's assessed to be used by a Russian-speaking operator to break into websites...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2026/12/ai-assisted-hackers-abused-halopsa.html" }
      ],
      xAccounts: [],
    },


    {
      id: "2026-12-31-anthropic-confirms-failed-cyberattacks-a",
      title: "Anthropic confirms failed cyberattacks amid Google AI breach",
      date: "2026-12-31",
      category: "hack",
      severity: "moderate",
      tags: ["ai-breach","bleepingcomputer"],
      body: "Anthropic has confirmed that it was targeted in unsuccessful cyberattacks around the same time hackers breached Google and stole code from two of its Gemini AI models. [...]",
      sources: [
        { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/anthropic-confirms-failed-cyberattacks-amid-google-ai-breach/" }
      ],
      xAccounts: [],
    },


    {
      id: "2027-01-01-projectdiscovery-s-own-ai-agents-push-cr",
      title: "ProjectDiscovery’s Own AI Agents Push Credential-Stealing Code Into Nuclei Templates",
      date: "2027-01-01",
      category: "win",
      severity: "win",
      tags: ["ai-agent","the-hacker-news"],
      body: "ProjectDiscovery, which is known for its Nuclei open-source vulnerability scanner, acknowledged it had its own \"Hugging Face moment\" after artificial intelligence (AI) agents associated with its Neo autonomous AI security platform targeted its own infrastructure to push malicious code into nuclei...",
      sources: [
        { title: "The Hacker News", url: "https://thehackernews.com/2027/01/projectdiscoverys-own-ai-agents-push.html" }
      ],
      xAccounts: [],
    },

  ],
};

LONGINUS_DATA.meta.entryCount = LONGINUS_DATA.entries.length;
