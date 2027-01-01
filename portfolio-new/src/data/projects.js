import assetflow from "../assets/assetflow.jpg";
import handwriting from "../assets/handwriting.jpg";
import annapurti from "../assets/annapurti.jpg";
import evindra from "../assets/evindra.jpg";
import relaychat from "../assets/relaychat.jpg";
import linkedin from "../assets/linkedin.jpg";
import nexa from "../assets/nexa.jpg";
import phishradar from "../assets/phishradar.jpg";
import plugcli from "../assets/plugcli.jpg";

// Projects appear two per row. "image" is optional.
// "status" shows a small label beside the name, and "note" a line of text beside the links. "tall" lets two short cards stack beside this one.
export const projects = [
  {
    title: "Handwriting-AI",
    status: "In progress",
    type: "Generative AI",
    image: handwriting,
    imageAlt: "Handwriting-AI home page",
    summary: "Learns your handwriting from a photo and turns any notes into a PDF written in it.",
    highlight: "Sped up the handwriting model with batching and caching, and runs it on cloud GPUs.",
    tech: ["Python", "PyTorch", "FastAPI", "Modal"],
    links: [
      { label: "Live demo", href: "https://handwriting-ai-xi.vercel.app/" },
      { label: "GitHub", href: "https://github.com/AKSHITA142/handwriting-ai" },
    ],
  },
  {
    title: "Evindra",
    type: "AI/ML",
    image: evindra,
    imageAlt: "Evindra home page",
    summary: "Cleans a raw CSV for machine learning, explains every change and ranks the best models.",
    highlight: "Built the accounts, uploads and results API, with live logs while the pipeline runs.",
    tech: ["Python", "FastAPI", "scikit-learn", "PostgreSQL"],
    links: [
      { label: "Live demo", href: "https://evindra.vercel.app/" },
      { label: "GitHub", href: "https://github.com/AKSHITA142/Evindra" },
    ],
  },
  {
    title: "LinkedIn Content Automation",
    type: "AI agents",
    image: linkedin,
    imageAlt: "Steps of the pipeline: trends, research, write, image, approve, schedule",
    summary: "AI agents that find trends, research them and create LinkedIn posts with images.",
    highlight: "Supports multiple profiles, with human approval, automated scheduling and saved progress.",
    tech: ["Python", "LangGraph", "LangChain", "Gemini"],
    note: "Internship project",
    links: [],
  },
  {
    title: "AnnaPurti",
    type: "AI and backend",
    image: annapurti,
    imageAlt: "AnnaPurti home page",
    summary: "Food rescue platform that gets surplus food to NGOs before it spoils.",
    highlight: "Wrote the allocation and routing engine in pure Python, covered by 57 automated tests.",
    tech: ["Python", "FastAPI", "PostgreSQL", "React"],
    links: [
      { label: "Live demo", href: "https://annapurti.vercel.app/" },
      { label: "GitHub", href: "https://github.com/AKSHITA142/Annapurti" },
    ],
  },
  {
    title: "RelayChat",
    type: "Full stack",
    image: relaychat,
    imageAlt: "RelayChat sign-in screen",
    summary: "Real-time chat app with end-to-end encryption, groups and video calls.",
    highlight: "Messages are encrypted in the browser, so the server never sees plain text.",
    tech: ["React", "Node.js", "MongoDB", "WebRTC"],
    links: [
      { label: "Live demo", href: "https://relay-chat-am.vercel.app/" },
      { label: "GitHub", href: "https://github.com/AKSHITA142/RelayChat" },
    ],
  },
  {
    title: "PlugCLI",
    type: "CLI framework",
    image: plugcli,
    imageAlt: "PlugCLI documentation home page",
    summary: "Java framework for building command-line tools from plugins.",
    highlight: "Published on Maven Central. New commands load at runtime without changing the core.",
    tech: ["Java 21", "Maven", "Reflection API"],
    links: [
      { label: "Live demo", href: "https://plug-cli.vercel.app/" },
      { label: "GitHub", href: "https://github.com/AKSHITA142/plugCLI" },
    ],
  },
  {
    title: "AssetFlow",
    type: "Hackathon, team of four",
    image: assetflow,
    imageAlt: "AssetFlow home page",
    summary: "Asset management system built at the Odoo Hackathon 2026.",
    highlight: "I built the booking, maintenance, audit and reports modules.",
    tech: ["TypeScript", "React", "PostgreSQL"],
    links: [
      { label: "Live demo", href: "https://assetflow-erp.vercel.app/" },
      { label: "GitHub", href: "https://github.com/MANANPATEL7310/AssetFlow" },
    ],
  },
  {
    title: "Nexa",
    type: "AI agent",
    image: nexa,
    imageAlt: "Nexa home page",
    summary: "AI assistant that manages Calendar, Gmail, Sheets, Docs and Tasks.",
    highlight: "One agent picks the right tool from a typed or spoken request.",
    tech: ["n8n", "LangChain", "Gemini", "React"],
    links: [{ label: "GitHub", href: "https://github.com/AKSHITA142/Nexa" }],
  },
  {
    title: "PhishRadar",
    tall: true,
    type: "Machine learning",
    image: phishradar,
    imageAlt: "PhishRadar home page",
    summary: "Checks a link, email or SMS for phishing and gives a risk score from 0 to 100.",
    highlight: "Uses separate models for links, emails and SMS, and shows the reasons behind each score.",
    tech: ["Python", "FastAPI", "Machine learning"],
    links: [
      { label: "Live demo", href: "https://phishradar-e3cx.onrender.com/" },
      { label: "GitHub", href: "https://github.com/AKSHITA142/PhishRadar" },
    ],
  },
  {
    title: "LaceLens-AI",
    type: "Computer vision",
    summary: "Image search that finds similar lace designs from a photo.",
    highlight: "Turns each photo into a CLIP embedding and finds the closest matches with pgvector.",
    tech: ["Python", "FastAPI", "PyTorch", "pgvector"],
    links: [{ label: "GitHub", href: "https://github.com/AKSHITA142/LaceLens-AI" }],
  },
  {
    title: "TrackIt VCS",
    type: "Java",
    summary: "A small version control system that works like Git.",
    highlight: "Supports init, add, commit, branching and merging from the command line.",
    tech: ["Java"],
    links: [{ label: "GitHub", href: "https://github.com/AKSHITA142/trackit-vcs" }],
  },
];
