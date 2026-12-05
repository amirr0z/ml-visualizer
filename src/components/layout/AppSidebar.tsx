"use client";
import { BrainCircuit, Layers3, PanelLeftClose } from "lucide-react";
import { motion } from "motion/react";
import { algorithmGroups as groups } from "@/lib/algorithms/registry";
import type { AlgorithmName } from "@/lib/algorithms/types";
import { useLanguage } from "@/components/providers/LanguageProvider";
interface Props {
  sidebarOpen: boolean;
  algorithm: AlgorithmName;
  selectAlgorithm: (value: string) => void;
  setSidebarOpen: (value: boolean) => void;
}
export default function AppSidebar({ sidebarOpen, algorithm, selectAlgorithm, setSidebarOpen }: Props) {
  const { t } = useLanguage();
  return (
    <motion.aside className={`app-sidebar ${sidebarOpen ? "" : "collapsed"}`} initial={{ opacity: 0, x: -12 }} animate={{ opacity: sidebarOpen ? 1 : 0, x: 0 }} transition={{ duration: 0.28 }}>
      <div className="h-[66px] px-5 flex items-center justify-between border-b shrink-0" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}><BrainCircuit size={21} /></div>
          <div><div className="text-sm font-semibold">ML Laboratory</div><div className="text-[9px] tracking-[1.6px] uppercase mt-0.5" style={{ color: "var(--text-muted)" }}>{t("Interactive Learning")}</div></div>
        </div>
        <button className="icon-button md:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar"><PanelLeftClose size={17} /></button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="sidebar-section">
          <div className="sidebar-label">{t("Workspace")}</div>
          <button className="algorithm-item active"><Layers3 size={16} className="mr-3" />{t("Algorithm Explorer")}</button>
        </div>
        <div className="sidebar-section">
          <div className="sidebar-label">{t("Algorithms")}</div>
          {groups.filter((group) => group.name !== "Dimensionality Reduction").map((group) => <div key={group.name} className="algorithm-group">
            <div className="algorithm-group-title">{t(group.name)}</div>
            {group.algorithms.map((name) => <motion.button key={name} onClick={() => selectAlgorithm(name)} whileHover={{ x: 3 }} whileTap={{ scale: 0.985 }} className={`algorithm-item ${algorithm === name ? "active" : ""}`}><span dir="ltr">{name}</span></motion.button>)}
          </div>)}
        </div>
      </div>
      <div className="px-5 py-4 border-t flex items-center gap-2 text-[11px] shrink-0" style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
        <span className="w-2 h-2 rounded-full bg-emerald-400" />{t("Local computation")}
      </div>
    </motion.aside>
  );
}
