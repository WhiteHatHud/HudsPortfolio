import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Map,
  ShoppingBag,
  Home,
  User,
  Mail,
  Search,
  Github,
  Linkedin,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CommandMenu } from "./CommandMenu";
import { assetUrl } from "@/lib/pokeapi";
import { useTheme } from "@/lib/theme";
import { townBgm } from "@/lib/bgm";

const NAV_ITEMS = [
  { path: "/", label: "Town Map", icon: Map, badge: "PLAY" },
  { path: "/projects", label: "Hackathon & Projects", icon: ShoppingBag },
  { path: "/hobbies", label: "Hobbies & Food", icon: Home },
  { path: "/about", label: "Journey", icon: User },
  { path: "/contact", label: "Contact Me", icon: Mail },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const [musicPlaying, setMusicPlaying] = useState(townBgm.isPlaying());

  useEffect(() => {
    return townBgm.subscribe(setMusicPlaying);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-300 ${
          isDark
            ? "border-zinc-800/80 bg-zinc-950/80 supports-[backdrop-filter]:bg-zinc-950/60"
            : "border-emerald-200/90 bg-white/85 supports-[backdrop-filter]:bg-white/75"
        }`}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
          {/* Logo & Handle */}
          <Link
            to="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <img
              src={assetUrl("/images/wfhlogo1.png")}
              alt="wfhubby logo"
              className="h-9 w-9 rounded-full ring-2 ring-emerald-500/30 object-cover"
            />
            <div className="flex flex-col">
              <span
                className={`font-mono text-sm font-bold tracking-tight flex items-center gap-1.5 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                wfhubby
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </span>
              <span
                className={`text-[10px] font-mono ${
                  isDark ? "text-zinc-400" : "text-slate-500"
                }`}
              >
                Hudzaifah Bin M. Taufiq
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className={`hidden lg:flex items-center gap-1 rounded-full border p-1 ${
              isDark
                ? "border-zinc-800/80 bg-zinc-900/60"
                : "border-emerald-200 bg-emerald-50/80"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    isActive
                      ? isDark
                        ? "bg-zinc-800 text-emerald-400 shadow-sm"
                        : "bg-white text-emerald-700 shadow-sm"
                      : isDark
                      ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`ml-1 rounded px-1 py-0.2 text-[9px] font-mono font-semibold border ${
                        isDark
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : "bg-emerald-100 text-emerald-700 border-emerald-300"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions & Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Quick Search (Cmd + K) Trigger */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCommandOpen(true)}
              className={`hidden sm:flex items-center gap-2 h-9 px-3 text-xs font-mono ${
                isDark
                  ? "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                  : "border-emerald-200 bg-emerald-50/70 text-slate-600 hover:text-slate-900 hover:bg-emerald-100/70"
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search...</span>
              <kbd
                className={`pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium ${
                  isDark
                    ? "border-zinc-700 bg-zinc-800 text-zinc-400"
                    : "border-emerald-200 bg-white text-slate-500"
                }`}
              >
                ⌘K
              </kbd>
            </Button>

            {/* Social Icons */}
            <div
              className={`hidden sm:flex items-center border-l pl-2 gap-1 ${
                isDark ? "border-zinc-800" : "border-emerald-200"
              }`}
            >
              <a
                href="https://github.com/WhiteHatHud"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 transition-colors ${
                  isDark
                    ? "text-zinc-400 hover:text-white"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="GitHub @WhiteHatHud"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/hudzaifah-muhammad-taufiq-5184351b2"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 transition-colors ${
                  isDark
                    ? "text-zinc-400 hover:text-white"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>

            {/* Town BGM Music Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => townBgm.toggle()}
              className={`h-9 w-9 transition-colors ${
                musicPlaying
                  ? isDark
                    ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                    : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                  : isDark
                  ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                  : "text-slate-600 hover:text-slate-900 hover:bg-emerald-100/70"
              }`}
              title={musicPlaying ? "Mute Town BGM" : "Play Town BGM"}
              aria-label={musicPlaying ? "Mute Town BGM" : "Play Town BGM"}
            >
              {musicPlaying ? (
                <Volume2 className="h-4 w-4 animate-pulse" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </Button>

            {/* Day / Night Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className={`h-9 w-9 transition-colors ${
                isDark
                  ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                  : "text-slate-600 hover:text-slate-900 hover:bg-emerald-100/70"
              }`}
              title={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
              aria-label={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-600" />
              )}
            </Button>

            {/* Mobile Menu Trigger */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden h-9 w-9 ${
                isDark
                  ? "text-zinc-400 hover:text-zinc-100"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden border-t px-4 py-4 space-y-2 ${
              isDark
                ? "border-zinc-800 bg-zinc-950"
                : "border-emerald-200 bg-white"
            }`}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setMobileMenuOpen(false);
                setCommandOpen(true);
              }}
              className={`w-full justify-start gap-2 h-9 text-xs font-mono mb-3 ${
                isDark
                  ? "border-zinc-800 bg-zinc-900 text-zinc-400"
                  : "border-emerald-200 bg-emerald-50 text-slate-600"
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search site (Cmd + K)...</span>
            </Button>

            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-colors ${
                    isActive
                      ? isDark
                        ? "bg-zinc-800 text-emerald-400 font-semibold"
                        : "bg-emerald-100 text-emerald-800 font-semibold"
                      : isDark
                      ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
                      : "text-slate-600 hover:text-slate-900 hover:bg-emerald-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-mono border ${
                        isDark
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : "bg-emerald-100 text-emerald-700 border-emerald-300"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Global Command Palette */}
      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
};
