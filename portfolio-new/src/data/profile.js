import { SiCodeforces, SiGithub, SiLeetcode } from "react-icons/si";
import { FiBookOpen, FiBriefcase, FiMail, FiMapPin } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa6";

// Your main details. Change them here and the whole site updates.
export const profile = {
  name: "Akshita Jariwala",
  title: "Backend & AI/ML Engineer",
  greeting: "Hi, I'm Akshita",
  status: "Open to work",
  info: [
    { label: "Studying", icon: FiBookOpen, value: "B.Tech CSE (AI-ML), Adani University" },
    { label: "Internship", icon: FiBriefcase, value: "AI & Automation Intern, Kombee" },
    { label: "Location", icon: FiMapPin, value: "Ahmedabad, Gujarat, India" },
    { label: "Email", icon: FiMail, value: "akshitajariwala07@gmail.com", href: "mailto:akshitajariwala07@gmail.com" },
  ],
  // Each line is one bullet. The last one is shown in bold.
  about: [
    "I'm a pre-final year Computer Science (AI-ML) student at Adani University.",
    "I design and build scalable applications with Python, FastAPI and PostgreSQL, with a solid base in data structures and algorithms, system design, machine learning and deep learning.",
    "Strong at breaking down complex problems and building simple, efficient solutions.",
    "Looking for a team where I can work on innovative projects and grow as a Backend or AI/ML Engineer.",
  ],
  email: "akshitajariwala07@gmail.com",
  resume: "/resume.pdf",
  links: [
    { label: "GitHub", icon: SiGithub, href: "https://github.com/AKSHITA142" },
    { label: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/in/akshita-jariwala-3b3526375/" },
    { label: "LeetCode", icon: SiLeetcode, href: "https://leetcode.com/u/AKSHITA_142/" },
    { label: "Codeforces", icon: SiCodeforces, href: "https://codeforces.com/profile/AKSHITA_142" },
  ],
  facts: [
    { value: "9.6", label: "CGPA" },
    { value: "600+", label: "DSA problems solved" },
    { value: "10+", label: "Projects" },
    { value: "2028", label: "Graduating" },
  ],
};
