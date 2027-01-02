const projects = [
  {
    id: 'cortexos',
    index: '01',
    title: 'CortexOS',
    version: 'v1.1.0',
    short: 'A lightweight, local-first execution kernel for autonomous AI agents that orchestrates sandboxed tool execution and native local LLM inference.',
    description: 'CortexOS is a local-first execution kernel designed for autonomous AI agents. It provides a sandboxed tool registry that isolates agent actions, a native Ollama LLM adapter for offline inference without external API lock-in, and a real-time terminal telemetry monitor (cortex top) for observing agent runtime state and execution loops.',
    role: 'Solo architect and developer. Designed the sandboxed tool registry, built the native Ollama LLM adapter, and engineered the live terminal telemetry monitor (cortex top).',
    tech: ['TypeScript', 'Node.js', 'Ollama', 'CLI / Terminal UI', 'Git'],
    year: 'November 2026',
    status: 'Released',
    link: 'https://github.com/shashwajenakinapelly/CortexOS',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'omnidoc',
    index: '02',
    title: 'OmniDoc AI',
    version: null,
    short: 'A multimodal AI document processing agent that ingests, understands, and extracts structured insights from complex documents using Google Cloud AI services.',
    description: 'OmniDoc AI was built as an end-to-end multimodal document processing agent for Startup Buildathon India 2026. It goes beyond simple OCR by combining multimodal ingestion, prompt/agent workflow orchestration, and structured insight extraction powered by Google Cloud AI services.',
    role: 'Solo creator and full-stack AI developer. Architected the multimodal ingestion pipeline, agent workflow orchestration, and deployment on Google Cloud.',
    tech: ['Google Cloud', 'Multimodal AI / LLMs', 'RAG', 'Python', 'JavaScript'],
    year: 'November 2026',
    status: 'Submitted — Startup Buildathon India 2026',
    link: null,
    linkLabel: null
  },
  {
    id: 'medicaplain',
    index: '03',
    title: 'MedicaPlain',
    version: null,
    short: 'A web application that translates dense, jargon-heavy medical documents and terminology into clear, plain-English explanations.',
    description: 'MedicaPlain helps everyday users understand their health information by converting complex medical language into clear, readable plain English. Built as a production web app with a focused text-simplification workflow and deployed on Vercel.',
    role: 'Solo designer and full-stack developer. Built the frontend interface, text-simplification workflow, and production deployment pipeline.',
    tech: ['TypeScript', 'React / Next.js', 'AI / LLM pipeline', 'Vercel'],
    year: 'March 2026',
    status: 'Live',
    link: 'https://medicalplain.vercel.app',
    linkLabel: 'Visit Live Site'
  },
  {
    id: 'gitpulse',
    index: '04',
    title: 'GitPulse',
    version: null,
    short: 'A developer utility that visualizes GitHub activity, repository metrics, and contribution momentum via authenticated GitHub API integration.',
    description: 'GitPulse turns GitHub data into clear analytics. It uses personal access token authentication to fetch repository telemetry and presents activity graphs, contribution momentum, and key metrics in a focused developer interface.',
    role: 'Solo developer. Integrated GitHub API authentication, built data-fetching logic for repository telemetry, and designed the analytics interface.',
    tech: ['TypeScript', 'GitHub API', 'Data Visualization', 'Web UI'],
    year: '2026',
    status: 'Built',
    link: null,
    linkLabel: null
  }
];
