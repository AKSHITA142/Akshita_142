import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiCode } from "react-icons/fi";
import { SiLeetcode, SiCodeforces } from "react-icons/si";

const profiles = [
  {
    id: "github",
    name: "GitHub",
    handle: "@AKSHITA142",
    url: "https://github.com/AKSHITA142",
    icon: FiGithub,
    iconColor: "#FFFFFF",
    accentColor: "rgba(255,255,255,0.12)",
    borderColor: "rgba(255,255,255,0.18)",
    glowColor: "rgba(255,255,255,0.06)",
    description: "Open-source projects, AI workflows, backend systems, and portfolio code. Explore my full commit history and repositories.",
    stats: [
      { label: "Repositories", value: "15+" },
      { label: "Contributions", value: "Active" },
    ],
    badge: "Version Control",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "@AKSHITA_142",
    url: "https://leetcode.com/u/AKSHITA_142/",
    icon: SiLeetcode,
    iconColor: "#FFA116",
    accentColor: "rgba(255, 161, 22, 0.12)",
    borderColor: "rgba(255, 161, 22, 0.25)",
    glowColor: "rgba(255, 161, 22, 0.06)",
    description: "500+ problems solved across arrays, graphs, DP, trees & more. Consistently practising algorithmic problem solving.",
    stats: [
      { label: "Problems Solved", value: "500+" },
      { label: "Streak", value: "Active" },
    ],
    badge: "DSA & Algorithms",
  },
  {
    id: "codeforces",
    name: "Codeforces",
    handle: "@AKSHITA_142",
    url: "https://codeforces.com/profile/AKSHITA_142",
    icon: FiCode,
    iconColor: "#1F8DD6",
    accentColor: "rgba(31, 141, 214, 0.12)",
    borderColor: "rgba(31, 141, 214, 0.25)",
    glowColor: "rgba(31, 141, 214, 0.06)",
    description: "Competing in rated contests and solving challenging algorithmic problems to sharpen logic and speed under pressure.",
    stats: [
      { label: "Contests", value: "Active" },
      { label: "Focus", value: "Rated" },
    ],
    badge: "Competitive Programming",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Profiles() {
  return (
    <section id="profiles" className="section-space px-5 section-glow">
      <div className="site-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="section-heading text-center flex flex-col items-center justify-center mx-auto"
        >
          <p className="text-accent-blue font-mono text-xs uppercase section-kicker mb-4">
            03.5 / Profiles
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary mb-3">
            Where I <span className="text-accent-blue">code & compete.</span>
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            My presence across coding platforms — from open-source contributions to competitive programming.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {profiles.map((profile) => {
            const Icon = profile.icon;
            return (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={cardVariants}
                whileHover={{
                  y: -5,
                  borderColor: profile.borderColor,
                  boxShadow: `0 20px 40px ${profile.glowColor}, 0 4px 12px rgba(0,0,0,0.2)`,
                }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group relative section-card rounded-2xl p-6 flex flex-col gap-5 cursor-pointer overflow-hidden"
                style={{ borderColor: "rgba(255,255,255,0.06)" }}
              >
                {/* Glow blob */}
                <div
                  className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: profile.accentColor }}
                />

                {/* Top row: icon + external link */}
                <div className="flex items-start justify-between">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: profile.accentColor, border: `1px solid ${profile.borderColor}` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: profile.iconColor }} />
                  </div>
                  <FiExternalLink
                    className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-1"
                  />
                </div>

                {/* Name + handle */}
                <div>
                  <h3 className="text-base font-extrabold text-text-primary tracking-tight leading-tight">
                    {profile.name}
                  </h3>
                  <p className="text-xs font-mono text-accent-blue mt-0.5">{profile.handle}</p>
                </div>

                {/* Description */}
                <p className="text-text-secondary text-[12.5px] leading-relaxed flex-1">
                  {profile.description}
                </p>

                {/* Stats row */}
                <div className="flex gap-4">
                  {profile.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col">
                      <span className="text-sm font-extrabold text-text-primary">{stat.value}</span>
                      <span className="text-[10px] text-text-muted font-medium leading-tight mt-0.5">{stat.label}</span>
                    </div>
                  ))}
                </div>

                {/* Badge */}
                <div className="pt-3 border-t border-white/[.06]">
                  <span
                    className="text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wide"
                    style={{
                      background: profile.accentColor,
                      color: profile.iconColor,
                      border: `1px solid ${profile.borderColor}`,
                    }}
                  >
                    {profile.badge}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
