import React from "react";
import { Link } from "react-router-dom";
import { Terminal } from "lucide-react";
import { useTheme } from "@/lib/theme";

export const Footer: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <footer
      className={`mt-20 border-t py-12 transition-colors duration-300 ${
        isDark
          ? "border-zinc-900 bg-zinc-950/80 text-zinc-400"
          : "border-emerald-200 bg-white/80 text-slate-600"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div
              className={`flex items-center gap-2 text-sm font-mono ${
                isDark ? "text-zinc-300" : "text-slate-800"
              }`}
            >
              <Terminal className="h-4 w-4 text-emerald-500" />
              <span>wfhubby.com // Playable Littleroot Town Portfolio</span>
            </div>
            <p className={`text-xs ${isDark ? "text-zinc-500" : "text-slate-500"}`}>
              © {new Date().getFullYear()} Hudzaifah Bin Muhammad Taufiq. Built with React, Vite & Tailwind.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs font-mono">
            <Link to="/projects" className="hover:text-emerald-500 transition-colors">
              Projects
            </Link>
            <Link to="/hobbies" className="hover:text-amber-500 transition-colors">
              Hobbies & Food
            </Link>
            <Link to="/contact" className="hover:text-indigo-500 transition-colors">
              Contact
            </Link>
            <Link to="/terms" className="hover:text-emerald-500 transition-colors">
              Terms & Open Source
            </Link>
            <a
              href="https://github.com/WhiteHatHud"
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors ${
                isDark ? "hover:text-white" : "hover:text-slate-950"
              }`}
            >
              GitHub
            </a>
            <a
              href="mailto:hudzaifah_taufiq@outlook.com"
              className={`transition-colors ${
                isDark ? "hover:text-white" : "hover:text-slate-950"
              }`}
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
