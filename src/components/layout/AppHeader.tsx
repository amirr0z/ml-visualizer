"use client";
import { PanelLeftClose, PanelLeft, Sun, Moon, Languages } from "lucide-react";
import { motion } from "motion/react";
import type { AlgorithmName } from "@/lib/algorithms/types";
import { useLanguage } from "@/components/providers/LanguageProvider";
interface Props {
  algorithm: AlgorithmName;
  sidebarOpen: boolean;
  setSidebarOpen: (value: (v: boolean) => boolean) => void;
  theme: string | undefined;
  setTheme: (theme: string) => void;
  mounted: boolean;
}
export default function AppHeader({ algorithm, sidebarOpen, setSidebarOpen, theme, setTheme, mounted }: Props) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <motion.header className="app-header" initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
      <div className="flex items-center gap-4 min-w-0">
        <motion.button whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.92 }} className="icon-button" onClick={() => setSidebarOpen((v) => !v)} aria-label="Toggle sidebar">
          {sidebarOpen ? <PanelLeftClose size={19} /> : <PanelLeft size={19} />}
        </motion.button>
        <div className="min-w-0">
          <div dir="ltr" className="text-sm font-medium truncate">{algorithm}</div>
          <div className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{t("Interactive algorithm workspace")}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 text-[11px] mr-2" style={{ color: "var(--text-muted)" }}>
          <span className="w-2 h-2 rounded-full bg-emerald-400" />{t("Browser environment")}
        </div>
        <motion.button whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.92 }} className="icon-button" onClick={() => setLanguage(language === "en" ? "fa" : "en")} aria-label={language === "en" ? "Switch to Persian" : "Switch to English"} title={language === "en" ? "فارسی" : "English"}>
          <Languages size={19} />
        </motion.button>
        <motion.button whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.92 }} className="icon-button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={t("Toggle theme")}>
          {mounted ? (theme === "dark" ? <Sun size={19} /> : <Moon size={19} />) : <Sun size={19} />}
        </motion.button>
      </div>
    </motion.header>
  );
}
