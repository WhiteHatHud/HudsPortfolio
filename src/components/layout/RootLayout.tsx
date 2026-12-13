import React, { useCallback, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { useTheme } from "@/lib/theme";

export const RootLayout: React.FC = () => {
  const { isDark } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";

  const handleGoBack = useCallback(() => {
    if (window.history.state && typeof window.history.state.idx === "number" && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }, [navigate]);

  useEffect(() => {
    if (isHome) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      // If a modal/command dialog is open, let it handle Escape first
      if (document.querySelector('[role="dialog"]')) {
        return;
      }
      e.preventDefault();
      handleGoBack();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isHome, handleGoBack]);

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 selection:bg-emerald-500/20 ${
        isDark
          ? "bg-[#09090b] text-zinc-100 selection:text-emerald-300"
          : "bg-[#e7f5ec] text-slate-900 selection:text-emerald-900"
      }`}
    >
      {/* Background subtle radial dot grid */}
      <div
        className={`fixed inset-0 pointer-events-none [background-size:24px_24px] z-0 transition-opacity duration-300 ${
          isDark
            ? "bg-[radial-gradient(#27272a_1px,transparent_1px)] opacity-40"
            : "bg-[radial-gradient(#86c5a3_1px,transparent_1px)] opacity-45"
        }`}
      />

      {/* Top persistent sticky navbar */}
      <Navbar />

      {/* Clickable [ESC] Back Bar on all subpages */}
      {!isHome && (
        <div className="relative z-20 container mx-auto max-w-6xl px-3.5 sm:px-6 pt-3">
          <button
            type="button"
            onClick={handleGoBack}
            aria-label="Go back to previous page (ESC)"
            className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-mono transition-colors ${
              isDark
                ? "border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-emerald-500/60 hover:text-emerald-300"
                : "border-emerald-300 bg-white/90 text-slate-700 hover:border-emerald-500 hover:text-emerald-800 shadow-sm"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
            <kbd
              className={`rounded border px-1.5 py-0.5 font-pixel text-[7px] ${
                isDark
                  ? "border-zinc-700 bg-zinc-800 text-zinc-400"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
              }`}
            >
              ESC
            </kbd>
          </button>
        </div>
      )}

      {/* Main content body */}
      <main className="flex-1 relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
