import {
  SiC, SiCplusplus, SiDocker, SiDuckduckgo, SiExpress,
  SiFastapi, SiFirebase, SiFlask, SiGit, SiGithub, SiGithubactions,
  SiGooglecloud, SiGooglegemini, SiGraphql, SiHuggingface, SiJavascript, SiJsonwebtokens,
  SiLangchain, SiLanggraph, SiLinux, SiModal, SiMongodb, SiMysql,
  SiN8N, SiNodedotjs, SiNumpy, SiOllama, SiOpencv, SiPandas,
  SiPostgresql, SiPostman, SiPrisma, SiPytest, SiPython, SiPytorch,
  SiRailway, SiRedis, SiRender, SiScikitlearn, SiSocketdotio, SiSqlalchemy,
  SiSqlite, SiStreamlit, SiSupabase, SiTypescript, SiVercel,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa6";
import { FiBarChart2, FiCpu, FiDatabase, FiLink, FiSearch, FiTrendingUp, FiZap } from "react-icons/fi";

// Each skill: [name, logo, logo color]. Leave the color out to use the text color.
// Cards sit two per row, so pair groups of a similar size. An odd last card fills the row.
export const skills = [
  {
    group: "AI",
    items: [
      ["LangChain", SiLangchain, "#2f9e82"],
      ["LangGraph", SiLanggraph, "#2f9e82"],
      ["AI Agents", FiCpu],
      ["RAG", FiSearch],
      ["Gemini", SiGooglegemini, "#5b8def"],
      ["n8n", SiN8N, "#ea4b71"],
      ["Hugging Face", SiHuggingface, "#f5c211"],
      ["Groq", FiZap, "#f55036"],
      ["Ollama", SiOllama],
      ["DuckDuckGo", SiDuckduckgo, "#de5833"],
      ["Modal", SiModal, "#6fcf7f"],
    ],
  },
  {
    group: "Backend",
    items: [
      ["FastAPI", SiFastapi, "#0fa294"],
      ["Flask", SiFlask],
      ["Node.js", SiNodedotjs, "#5fa04e"],
      ["Express.js", SiExpress],
      ["REST APIs", FiLink],
      ["Socket.io", SiSocketdotio],
      ["JWT", SiJsonwebtokens, "#d63aff"],
      ["Pytest", SiPytest, "#0a9edc"],
      ["GraphQL", SiGraphql, "#e10098"],
    ],
  },
  {
    group: "Machine learning",
    items: [
      ["PyTorch", SiPytorch, "#ee4c2c"],
      ["scikit-learn", SiScikitlearn, "#f7931e"],
      ["Pandas", SiPandas, "#8a6fd1"],
      ["NumPy", SiNumpy, "#4d9fd6"],
      ["XGBoost", FiTrendingUp, "#3f9fd8"],
      ["Seaborn", FiBarChart2, "#5b9fc0"],
      ["OpenCV", SiOpencv, "#e0506a"],
      ["Streamlit", SiStreamlit, "#ff4b4b"],
    ],
  },
  {
    group: "Languages",
    items: [
      ["Python", SiPython, "#4b8bbe"],
      ["Java", FaJava, "#e76f00"],
      ["C++", SiCplusplus, "#3f87c7"],
      ["C", SiC, "#7a9cf0"],
      ["JavaScript", SiJavascript, "#e8c91c"],
      ["TypeScript", SiTypescript, "#3178c6"],
      ["SQL", FiDatabase],
    ],
  },
  {
    group: "Databases",
    items: [
      ["PostgreSQL", SiPostgresql, "#4f7fb5"],
      ["pgvector", SiPostgresql, "#4f7fb5"],
      ["MongoDB", SiMongodb, "#47a248"],
      ["MySQL", SiMysql, "#4d87a8"],
      ["SQLite", SiSqlite, "#4aa3d8"],
      ["Supabase", SiSupabase, "#3ecf8e"],
      ["Prisma", SiPrisma],
      ["SQLAlchemy", SiSqlalchemy, "#e8553f"],
      ["Firebase", SiFirebase, "#f5a623"],
      ["Redis", SiRedis, "#e8483f"],
    ],
  },
  {
    group: "DevOps",
    items: [
      ["Git", SiGit, "#f05032"],
      ["GitHub", SiGithub],
      ["Docker", SiDocker, "#2496ed"],
      ["Postman", SiPostman, "#ff6c37"],
      ["Vercel", SiVercel],
      ["Railway", SiRailway],
      ["Render", SiRender],
      ["AWS", FaAws, "#ff9900"],
      ["GCP", SiGooglecloud, "#4285f4"],
      ["GitHub Actions", SiGithubactions, "#4f8ff7"],
      ["Linux", SiLinux],
    ],
  },
];
