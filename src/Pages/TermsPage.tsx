import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Scale, Github, ShieldCheck, Mail } from "lucide-react";

export const TermsPage: React.FC = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Header Banner */}
      <div className="gba-dialogue-box rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="h-12 w-12 rounded-lg border-2 border-[#304858] bg-[#e0f2fe] flex items-center justify-center shrink-0">
              <Scale className="h-6 w-6 text-[#1e3a5f]" />
            </div>
            <div>
              <div
                className="inline-flex items-center gap-2 rounded bg-[#304858] px-2 py-0.5 font-pixel text-[8px] text-white mb-1"
                style={{ textShadow: "none" }}
              >
                LEGAL • OPEN SOURCE NOTICE
              </div>
              <h1 className="font-pixel text-xs sm:text-base text-[#203040]">
                TERMS & CONDITIONS OF USE
              </h1>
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

      {/* Terms Content Card */}
      <div className="rpg-box rounded-2xl p-5 sm:p-8 space-y-6 text-zinc-200 text-sm sm:text-base leading-relaxed">
        <p className="text-xs font-mono text-zinc-400">
          Last updated: December 2026 • Applies to <span className="text-emerald-400">wfhubby.com</span> and the{" "}
          <a
            href="https://github.com/WhiteHatHud/HudsPortfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 underline hover:text-sky-300"
          >
            HudsPortfolio
          </a>{" "}
          open-source repository.
        </p>

        <section className="space-y-2">
          <h2 className="font-pixel text-[10px] sm:text-xs text-emerald-400 flex items-center gap-2">
            <Github className="h-4 w-4" />
            1. OPEN-SOURCE PORTFOLIO & SOURCE CODE
          </h2>
          <p>
            This website is a personal, non-commercial portfolio created by{" "}
            <strong>Hudzaifah Bin Muhammad Taufiq (@wfhubby)</strong>. The source code for this
            site is publicly available and open source on GitHub at{" "}
            <a
              href="https://github.com/WhiteHatHud/HudsPortfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 underline hover:text-sky-300 break-all"
            >
              https://github.com/WhiteHatHud/HudsPortfolio
            </a>
            . All open-source libraries used in this build (React, Vite, Tailwind CSS, Lucide Icons,
            Radix UI) remain the property of their respective authors under their respective open-source
            licenses.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-pixel text-[10px] sm:text-xs text-sky-400 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            2. THIRD-PARTY ASSETS, SPRITES & TRADEMARKS
          </h2>
          <p>
            This portfolio is an unofficial fan-inspired tribute built strictly for personal,
            educational, and non-commercial portfolio showcase purposes. No revenue is generated
            from this site.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-zinc-300 text-sm">
            <li>
              <strong>Pokémon & Game Boy Advance</strong> are registered trademarks of{" "}
              <strong>Nintendo, Creatures Inc., and GAME FREAK inc.</strong> This site is not
              affiliated with, sponsored by, or endorsed by any of them.
            </li>
            <li>
              Sprite assets are loaded via public community open-source projects:{" "}
              <a
                href="https://github.com/PokeAPI/sprites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 underline hover:text-sky-300"
              >
                PokeAPI/sprites
              </a>{" "}
              and{" "}
              <a
                href="https://play.pokemonshowdown.com/sprites/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 underline hover:text-sky-300"
              >
                Pokémon Showdown Sprites
              </a>
              .
            </li>
            <li>
              Project names, logos, competition badges, and team photos belong to their respective
              organizers and team members and are displayed solely to document personal participation
              and academic/hackathon work.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-pixel text-[10px] sm:text-xs text-amber-400">
            3. "AS-IS" DISCLAIMER & LIMITATION OF LIABILITY
          </h2>
          <p>
            All content, code samples, live demos, and external links on{" "}
            <strong>wfhubby.com</strong> are provided on an <strong>"AS IS"</strong> and{" "}
            <strong>"AS AVAILABLE"</strong> basis without warranties of any kind, express or implied.
            To the fullest extent permitted by applicable law, the author is not liable for any
            direct, indirect, incidental, or consequential damages arising from your use of this
            website, its open-source repositories, or any third-party websites linked here.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-pixel text-[10px] sm:text-xs text-rose-400 flex items-center gap-2">
            <Mail className="h-4 w-4" />
            4. TAKEDOWN & ATTRIBUTION REQUESTS
          </h2>
          <p>
            If you are a copyright or trademark owner (or appear in a photo) and would like any
            asset, image, or reference attributed differently or removed immediately, please email{" "}
            <a
              href="mailto:hudzaifah_taufiq@outlook.com"
              className="text-sky-400 underline hover:text-sky-300"
            >
              hudzaifah_taufiq@outlook.com
            </a>{" "}
            or open an issue at{" "}
            <a
              href="https://github.com/WhiteHatHud/HudsPortfolio/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 underline hover:text-sky-300"
            >
              github.com/WhiteHatHud/HudsPortfolio/issues
            </a>{" "}
            and it will be promptly addressed.
          </p>
        </section>
      </div>
    </div>
  );
};
