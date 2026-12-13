import React from "react";
import { Github, Linkedin, Mail, Code, Terminal, Award, ExternalLink } from "lucide-react";
import { assetUrl } from "@/lib/pokeapi";

interface JourneyMilestone {
  id: string;
  title: string;
  badge: string;
  image: string;
  summary: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
}

const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "sembcorp-ai-native",
    title: "Sembcorp AI Native @ Group Legal",
    badge: "FULL-TIME • SEMBCORP",
    image: "/images/portfolio/Sembcorp1stJob.jpg",
    summary:
      "Attached to Group Legal and work closely with Group Digital to deploy AI projects with the intention to increase AI adoption and enablement. Built 13 Agents within 7 months — covering export controls, KYC checks, SGX Disclosure Toolkit, Copilot Advisor Agent, Legal Firm Step Out Orchestrator, and Pre-Meeting agents using Copilot Studio, Microsoft Azure Foundry, and more.",
    tags: ["Sembcorp", "Copilot Studio", "Azure Foundry", "13 AI Agents"],
    link: "https://lnkd.in/p/gsRDsF8N",
    linkLabel: "View LinkedIn Post",
  },
  {
    id: "ntu-graduation",
    title: "Nanyang Technological University (NTU) Graduation",
    badge: "EDUCATION • 2026",
    image: "/images/portfolio/GraduationNTU.jpg",
    summary:
      "Graduated from Nanyang Technological University (NTU), celebrating years of late-night engineering builds, hackathons, and lifelong friendships.",
    tags: ["NTU", "Graduation", "Singapore"],
  },
  {
    id: "htx-internship",
    title: "HTX (Home Team Science & Technology Agency) Internship",
    badge: "EXPERIENCE • 2025",
    image: "/images/portfolio/HTXInternship.jpg",
    summary:
      "Interned with an awesome engineering team at HTX, contributing to real-world public safety tech and collaborative software delivery.",
    tags: ["Internship", "HTX", "Engineering"],
  },
  {
    id: "cellcard-cambodia",
    title: "NTU PEAK ASEAN — Cellcard Cambodia",
    badge: "OVERSEAS PROGRAMME • 2024",
    image: "/images/portfolio/Overseas_CellCard_Internship.jpg",
    summary:
      "Completed the NTU PEAK ASEAN overseas industry programme partnered with Cellcard (4G LTE) in Cambodia, delivering digital transformation solutions for telecom operations.",
    tags: ["NTU PEAK ASEAN", "Cambodia", "Consulting"],
  },
];

const SKILLS = [
  { name: "TypeScript / JavaScript", category: "Core" },
  { name: "React 18 & Vite", category: "Frontend" },
  { name: "Node.js & Express", category: "Backend" },
  { name: "Python", category: "AI / Data" },
  { name: "Copilot Studio & Azure Foundry", category: "AI" },
  { name: "Google Cloud Platform (Firebase)", category: "Cloud" },
  { name: "Tailwind CSS & Radix UI", category: "Design" },
  { name: "Model Context Protocol (MCP)", category: "AI" },
  { name: "Docker", category: "DevOps" },
  { name: "PostgreSQL & SQLite", category: "Database" },
];

const FAQS = [
  {
    q: "Where did I learn how to cook?",
    a: "My mother, my mother, and my mother. Growing up in a large family, cooking is an act of care, love, and patience passed down through generations.",
  },
  {
    q: "What is the @wfhubby brand?",
    a: "It represents balance: an engineer building modern AI tools while taking pride in being a grounded home cook, husband, and family provider.",
  },
  {
    q: "What is my involvement as a part-time Asatizah?",
    a: "I conduct community classes and study circles at my local mosque, exploring Islamic ethics, Quranic principles, and how young Muslims can thrive in contemporary tech and digital fields.",
  },
  {
    q: "What are my engineering career goals?",
    a: "Designing autonomous, high-leverage software architectures and AI systems that solve real human problems cleanly and transparently.",
  },
  {
    q: "How can someone reach out to collaborate?",
    a: "The fastest way is an email to hudzaifah_taufiq@outlook.com or a direct connection on LinkedIn.",
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto max-w-5xl px-4 sm:px-8 py-6 sm:py-10 space-y-14">
      {/* Bio Header */}
      <section className="rpg-box rounded-2xl p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <img
            src={assetUrl("/images/BlogImage.jpg")}
            alt="Hudzaifah Bin Muhammad Taufiq"
            className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-cover ring-2 ring-emerald-500/40"
          />
          <div className="space-y-2">
            <span className="inline-block rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 font-pixel text-[8px] text-emerald-400">
              TRAINER CARD • @WFHUBBY
            </span>
            <h1 className="text-2xl sm:text-4xl font-mono font-bold text-white">
              Hudzaifah Bin Muhammad Taufiq
            </h1>
            <p className="font-mono text-emerald-400 text-xs sm:text-sm">
              AI & Software Engineer • Part-time Asatizah
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/WhiteHatHud"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/hudzaifah-muhammad-taufiq-5184351b2"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:hudzaifah_taufiq@outlook.com"
                className="text-zinc-400 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-4 text-zinc-300 font-sans leading-relaxed text-sm sm:text-base border-t border-zinc-800/80 pt-6">
          <p>
            Assalamu'alaikum & welcome! I'm Hudzaifah, a software engineer passionate about modern AI applications, agentic workflows, and performant web technologies. I enjoy building things from zero to one and turning complex systems into elegant, accessible tools.
          </p>
          <p>Beyond technology, my life is grounded in three pillars:</p>
          <ul className="list-disc list-inside space-y-2 pl-2 text-zinc-300">
            <li>
              <strong className="text-amber-400 font-mono">Culinary Craft</strong>: Cooking authentic, hearty meals for my family ("WFH Hubby").
            </li>
            <li>
              <strong className="text-rose-400 font-mono">Physical Longevity</strong>: Hitting the gym consistently and running endurance races like the Singapore Marathon.
            </li>
            <li>
              <strong className="text-indigo-400 font-mono">Islamic Education</strong>: Diploma in Quran & Sunnah (Al-Zuhri) and serving as a part-time asatizah.
            </li>
          </ul>
        </div>
      </section>

      {/* Trainer Journey & Milestones */}
      <section className="space-y-5">
        <h2 className="text-lg sm:text-xl font-mono font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <span>Trainer Journey & Milestones</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {JOURNEY_MILESTONES.map((item) => {
            const imgBlock = (
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 border-b border-zinc-800">
                <img
                  src={assetUrl(item.image)}
                  alt={item.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-300 ${
                    item.link ? "group-hover:scale-[1.02]" : ""
                  }`}
                />
                {item.link && (
                  <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-sky-300/60 bg-sky-500/90 group-hover:bg-sky-400 px-2.5 py-1 font-pixel text-[8px] text-slate-950 shadow-lg transition-colors">
                    <ExternalLink className="h-3 w-3" />
                    <span>VIEW POST</span>
                  </div>
                )}
              </div>
            );

            return (
              <div
                key={item.id}
                className="rpg-box rounded-2xl overflow-hidden flex flex-col"
              >
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                    aria-label={`${item.title} — ${item.linkLabel || "Open link"}`}
                  >
                    {imgBlock}
                  </a>
                ) : (
                  imgBlock
                )}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <span className="font-pixel text-[8px] text-emerald-400 block">
                      {item.badge}
                    </span>
                    <h3 className="font-mono text-sm sm:text-base font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    {item.link && (
                      <div className="pt-2 border-t border-zinc-800">
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-pixel text-[8px] sm:text-[9px] px-3 py-2 transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{item.linkLabel || "OPEN LINK"}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-mono font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Code className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <span>Technical Skills & Tools</span>
        </h2>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <span
              key={skill.name}
              className="rounded-lg border border-emerald-300 bg-white/95 text-slate-800 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-200 px-3 py-1.5 font-mono text-xs shadow-sm"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="space-y-5">
        <h2 className="text-lg sm:text-xl font-mono font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Terminal className="h-5 w-5 text-cyan-700 dark:text-cyan-400" />
          <span>Frequently Asked Questions</span>
        </h2>
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-emerald-200 bg-white/95 dark:border-zinc-800/80 dark:bg-zinc-900/85 p-5 space-y-2 shadow-sm"
            >
              <h3 className="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 font-sans leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
