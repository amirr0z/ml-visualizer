"use client";
import { PanelLeftClose, PanelLeft, Sun, Moon } from "lucide-react";
import type { AlgorithmName } from "@/lib/algorithms/types";
interface Props {
    algorithm: AlgorithmName;
    sidebarOpen: boolean;
    setSidebarOpen: (value: (v: boolean) => boolean) => void;
    theme: string | undefined;
    setTheme: (theme: string) => void;
    mounted: boolean;
}
export default function AppHeader({
    algorithm,
    sidebarOpen,
    setSidebarOpen,
    theme,
    setTheme,
    mounted,
}: Props) {
    return (
        <header className="app-header">
            <div className="flex items-center gap-4 min-w-0">
                <button
                    className="icon-button"
                    onClick={() => setSidebarOpen((v) => !v)}
                >
                    {sidebarOpen ? (
                        <PanelLeftClose size={19} />
                    ) : (
                        <PanelLeft size={19} />
                    )}
                </button>
                <div className="min-w-0">
                    <div className="text-sm font-medium truncate">
                        {algorithm}
                    </div>
                    <div
                        className="text-[10px] mt-0.5"
                        style={{ color: "var(--text-muted)" }}
                    >
                        Interactive algorithm workspace
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <div
                    className="hidden sm:flex items-center gap-2 text-[11px] mr-2"
                    style={{ color: "var(--text-muted)" }}
                >
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Browser environment
                </div>
                <button
                    className="icon-button"
                    onClick={() =>
                        setTheme(theme === "dark" ? "light" : "dark")
                    }
                    aria-label="Toggle theme"
                >
                    {mounted ? (
                        theme === "dark" ? (
                            <Sun size={19} />
                        ) : (
                            <Moon size={19} />
                        )
                    ) : (
                        <Sun size={19} />
                    )}
                </button>
            </div>
        </header>
    );
}
