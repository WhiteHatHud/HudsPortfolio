import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Github,
  Linkedin,
  Mail,
  Check,
  Copy,
  ExternalLink,
  Code,
} from "lucide-react";
import {
  assetUrl,
  getItemSprite,
  getTrainerSprite,
  getEmeraldBallSprite,
  getPokemonStaticSprite,
} from "@/lib/pokeapi";

interface StarterOption {
  id: "github" | "linkedin" | "email";
  ballLabel: string;
  pokemonId: number;
  pokemonName: string;
  typeBadge: string;
  themeColor: string;
  ringColor: string;
  title: string;
  handle: string;
  description: string;
  href: string;
  cta: string;
  isExternal: boolean;
}

const STARTERS: StarterOption[] = [
  {
    id: "github",
    ballLabel: "POKÉ BALL #1",
    pokemonId: 4, // Charmander
    pokemonName: "Charmander",
    typeBadge: "FIRE • CODE",
    themeColor: "from-orange-500/20 to-red-950/60 border-orange-400/70",
    ringColor: "ring-orange-400",
    title: "GitHub — Open Source & Hackathons",
    handle: "@WhiteHatHud",
    description:
      "Inspect repositories, hackathon builds, autonomous AI agents, and commit history.",
    href: "https://github.com/WhiteHatHud",
    cta: "OPEN GITHUB",
    isExternal: true,
  },
  {
    id: "linkedin",
    ballLabel: "POKÉ BALL #2",
    pokemonId: 7, // Squirtle
    pokemonName: "Squirtle",
    typeBadge: "WATER • NETWORK",
    themeColor: "from-sky-500/20 to-blue-950/60 border-sky-400/70",
    ringColor: "ring-sky-400",
    title: "LinkedIn — Professional Profile",
    handle: "Hudzaifah Bin M. Taufiq",
    description:
      "Connect for AI engineering roles, full-stack collaborations, and speaking opportunities.",
    href: "https://www.linkedin.com/in/hudzaifah-muhammad-taufiq-5184351b2",
    cta: "CONNECT ON LINKEDIN",
    isExternal: true,
  },
  {
    id: "email",
    ballLabel: "POKÉ BALL #3",
    pokemonId: 1, // Bulbasaur
    pokemonName: "Bulbasaur",
    typeBadge: "GRASS • DIRECT MAIL",
    themeColor: "from-emerald-500/20 to-green-950/60 border-emerald-400/70",
    ringColor: "ring-emerald-400",
    title: "Direct Email — Fast Response",
    handle: "hudzaifah_taufiq@outlook.com",
    description:
      "The fastest way to reach out for collaborations, hackathons, or community classes.",
    href: "mailto:hudzaifah_taufiq@outlook.com",
    cta: "SEND EMAIL",
    isExternal: false,
  },
];

const SKILLS = [
  "TypeScript",
  "React 18 & Vite",
  "Python",
  "AI Agents & MCP",
  "Node.js",
  "Google Cloud / Firebase",
  "Tailwind CSS",
  "Docker",
  "PostgreSQL",
];

export const ContactLabPage: React.FC = () => {
  const [selected, setSelected] = useState<StarterOption | null>(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("hudzaifah_taufiq@outlook.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* GBA Professor's Lab Dialogue Header */}
      <div className="gba-dialogue-box rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-lg border-2 border-[#60a890] bg-[#e0f4ec] flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src={getTrainerSprite("oak")}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    getPokemonStaticSprite(25);
                }}
                alt="Professor Oak"
                className="h-16 w-16 pixelated object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded bg-[#c83848] px-2 py-0.5 font-pixel text-[8px] text-white mb-1.5" style={{ textShadow: "none" }}>
                POKéMON LAB • HOUSE 03
              </div>
              <h1 className="font-pixel text-sm sm:text-base text-[#203038]">
                CONTACT ME — CHOOSE A POKé BALL!
              </h1>
              <p className="font-pixel text-[9px] sm:text-[10px] leading-5 text-[#404850] mt-1.5">
                "Here are 3 POKé BALLS! Open one to choose how to reach HUD!"
                <span className="inline-block ml-1.5 text-[#e04038] animate-bounce">▼</span>
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-lg border-2 border-[#304858] bg-[#308860] hover:bg-[#38a070] px-3.5 py-2 font-pixel text-[9px] text-white transition-colors"
            style={{ textShadow: "none" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>TOWN</span>
          </Link>
        </div>
      </div>

      {/* The 3-Pokéball Starter Table */}
      <section className="rpg-box rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-1">
          <p className="font-pixel text-[10px] sm:text-xs text-emerald-400">
            THE THREE STARTER PACK
          </p>
          <p className="font-mono text-xs text-zinc-400">
            Click a Poké Ball on the lab table to reveal its starter & contact channel
          </p>
        </div>

        {/* Lab Table Surface */}
        <div className="relative rounded-2xl border-2 border-amber-800/60 bg-gradient-to-b from-amber-950/40 to-zinc-950/90 p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {STARTERS.map((starter) => {
              const isPicked = selected?.id === starter.id;
              return (
                <button
                  key={starter.id}
                  onClick={() => setSelected(starter)}
                  className={`group relative rounded-2xl border-2 p-5 flex flex-col items-center gap-3 transition-all duration-200 ${
                    isPicked
                      ? `bg-gradient-to-b ${starter.themeColor} scale-[1.03] shadow-2xl`
                      : "border-zinc-700/80 bg-zinc-900/80 hover:border-zinc-500 hover:-translate-y-1"
                  }`}
                >
                  <span className="font-pixel text-[9px] text-zinc-400">
                    {starter.ballLabel}
                  </span>

                  {/* Show authentic GBA Pokémon Emerald sprite when opened via Poké Ball */}
                  <div className="h-24 w-24 flex items-center justify-center">
                    {isPicked ? (
                      <img
                        src={getEmeraldBallSprite(starter.pokemonId)}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            getPokemonStaticSprite(starter.pokemonId);
                        }}
                        alt={starter.pokemonName}
                        className="h-24 w-24 pixelated object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)]"
                      />
                    ) : (
                      <img
                        src={getItemSprite("poke-ball")}
                        alt="Poké Ball"
                        className="h-16 w-16 pixelated object-contain transition-transform duration-200 group-hover:scale-125 group-hover:-rotate-12 drop-shadow-[0_6px_8px_rgba(0,0,0,0.6)]"
                      />
                    )}
                  </div>

                  <div className="text-center space-y-1">
                    <span className="inline-block rounded-full bg-zinc-950/80 border border-zinc-700 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                      {starter.typeBadge}
                    </span>
                    <p className="font-mono text-sm font-bold text-white">
                      {isPicked ? starter.pokemonName : "Choose Me!"}
                    </p>
                    <p className="font-mono text-xs text-zinc-400">
                      {starter.id === "github"
                        ? "GitHub"
                        : starter.id === "linkedin"
                        ? "LinkedIn"
                        : "Email"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Starter Dialogue & Action Card */}
        {selected ? (
          <div
            className={`rounded-2xl border-2 bg-gradient-to-r ${selected.themeColor} p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 animate-in fade-in duration-200`}
          >
            <div className="flex items-start gap-4">
              <img
                src={getPokemonStaticSprite(selected.pokemonId)}
                alt={selected.pokemonName}
                className="h-16 w-16 pixelated rounded-xl bg-zinc-950/70 border border-zinc-700 p-1 shrink-0"
              />
              <div className="space-y-1">
                <p className="font-pixel text-[10px] text-amber-300">
                  YOU CHOSE {selected.pokemonName.toUpperCase()}!
                </p>
                <h2 className="font-mono text-lg sm:text-xl font-bold text-white">
                  {selected.title}
                </h2>
                <p className="font-mono text-xs text-emerald-300">
                  {selected.handle}
                </p>
                <p className="text-xs sm:text-sm text-zinc-200 pt-1 max-w-xl">
                  {selected.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={selected.href}
                target={selected.isExternal ? "_blank" : undefined}
                rel={selected.isExternal ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-pixel text-[10px] px-4 py-3 shadow-lg transition-colors"
              >
                {selected.id === "github" && <Github className="h-4 w-4" />}
                {selected.id === "linkedin" && <Linkedin className="h-4 w-4" />}
                {selected.id === "email" && <Mail className="h-4 w-4" />}
                <span>{selected.cta}</span>
                {selected.isExternal && <ExternalLink className="h-3.5 w-3.5" />}
              </a>

              {selected.id === "email" && (
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-500 bg-zinc-950/80 hover:bg-zinc-900 text-zinc-100 font-mono text-xs px-3.5 py-2.5 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3 text-center font-mono text-xs text-zinc-400">
            ▶ Click any Poké Ball above to open it and reveal the contact starter!
          </div>
        )}
      </section>

      {/* Trainer Card (About Hudzaifah) */}
      <section className="rounded-2xl border-2 border-zinc-800 bg-zinc-900/70 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <img
            src={assetUrl("/images/BlogImage.jpg")}
            alt="Hudzaifah Bin Muhammad Taufiq"
            className="h-24 w-24 rounded-2xl object-cover ring-2 ring-emerald-500/40 shrink-0"
          />
          <div className="space-y-1.5">
            <span className="font-pixel text-[9px] text-emerald-400">
              TRAINER CARD • @WFHUBBY
            </span>
            <h2 className="font-mono text-xl sm:text-2xl font-bold text-white">
              Hudzaifah Bin Muhammad Taufiq
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-2xl">
              AI & Software Engineer building autonomous agents, full-stack web apps,
              and playful web experiences—grounded in home cooking, fitness, and
              serving as a part-time Asatizah.
            </p>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-4 space-y-2.5">
          <p className="font-mono text-xs font-bold text-zinc-400 flex items-center gap-1.5">
            <Code className="h-3.5 w-3.5 text-emerald-400" />
            <span>GYM BADGES (TECH STACK)</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-zinc-700/80 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
