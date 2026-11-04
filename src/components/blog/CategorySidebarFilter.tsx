"use client";

import React, { useState, useEffect } from "react";
import { Filter, X, BookOpen, Terminal, Check, ArrowUpRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

export interface TopicItem {
    id: string;
    name: string;
    count: number;
}

export interface FilterProps {
    categorySlug?: string;
    initialFormat?: "all" | "series" | "lab";
    initialTopic?: string;
    topics?: TopicItem[];
    onApplyFilter?: (filters: { format: string; topic: string }) => void;
    onResetFilter?: () => void;
}

const DEFAULT_TOPICS: TopicItem[] = [
    { id: "deployments", name: "Deployments & Pods", count: 14 },
    { id: "services", name: "Services & Ingress", count: 8 },
    { id: "storage", name: "Storage (PV/PVC)", count: 5 },
    { id: "helm", name: "Helm Charts & GitOps", count: 7 },
    { id: "security", name: "Security & RBAC", count: 3 },
];

export const CategorySidebarFilter: React.FC<FilterProps> = ({
    categorySlug = "kubernetes",
    initialFormat = "all",
    initialTopic = "",
    topics = DEFAULT_TOPICS,
    onApplyFilter,
    onResetFilter,
}) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Sync from URL search params if present
    const urlFormat = (searchParams.get("format") as "all" | "series" | "lab") || initialFormat;
    const urlTopic = searchParams.get("topic") || initialTopic;

    const [selectedFormat, setSelectedFormat] = useState<"all" | "series" | "lab">(urlFormat);
    const [selectedTopic, setSelectedTopic] = useState<string>(urlTopic);

    useEffect(() => {
        const f = searchParams.get("format") as "all" | "series" | "lab";
        const t = searchParams.get("topic");
        if (f) setSelectedFormat(f);
        if (t !== null) setSelectedTopic(t);
    }, [searchParams]);

    const hasActiveFilter = selectedFormat !== "all" || selectedTopic !== "";

    const handleReset = () => {
        setSelectedFormat("all");
        setSelectedTopic("");
        if (onResetFilter) {
            onResetFilter();
        }
        if (categorySlug) {
            router.push(`/blog/category/${categorySlug}`, { scroll: false });
        }
    };

    const handleApply = () => {
        if (onApplyFilter) {
            onApplyFilter({ format: selectedFormat, topic: selectedTopic });
        }
        if (categorySlug) {
            const params = new URLSearchParams();
            if (selectedFormat && selectedFormat !== "all") {
                params.set("format", selectedFormat);
            }
            if (selectedTopic) {
                params.set("topic", selectedTopic);
            }
            const qs = params.toString();
            const targetUrl = qs ? `/blog/category/${categorySlug}?${qs}` : `/blog/category/${categorySlug}`;
            router.push(targetUrl, { scroll: false });
        }
    };

    return (
        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center">
                    <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                    <Filter className="w-4 h-4 text-blue-600 mr-1.5" />
                    Bộ lọc bài viết
                </h3>
                {hasActiveFilter && (
                    <button
                        onClick={handleReset}
                        type="button"
                        className="text-xs text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                        <span>Xoá lọc</span>
                        <X className="w-3.5 h-3.5" />
                    </button>
                )}
            </div>

            {/* Format Filter (Horizontal Segmented Pills) */}
            <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Định dạng
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-slate-100/70 dark:bg-slate-800/70 p-1 rounded-xl">
                    <button
                        type="button"
                        onClick={() => setSelectedFormat("all")}
                        className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-all text-center cursor-pointer ${
                            selectedFormat === "all"
                                ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20 font-semibold"
                                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                    >
                        Tất cả (24)
                    </button>
                    <button
                        type="button"
                        onClick={() => setSelectedFormat("series")}
                        className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1 cursor-pointer ${
                            selectedFormat === "series"
                                ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20 font-semibold"
                                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                    >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Series (6)</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setSelectedFormat("lab")}
                        className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1 cursor-pointer ${
                            selectedFormat === "lab"
                                ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20 font-semibold"
                                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                    >
                        <Terminal className="w-3.5 h-3.5" />
                        <span>Lab (10)</span>
                    </button>
                </div>
            </div>

            {/* Sub-topics Filter (Vertical Selectable List) */}
            <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Chuyên đề con
                </label>
                <div className="space-y-1.5">
                    {topics.map((t) => {
                        const isActive = selectedTopic === t.id;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setSelectedTopic(isActive ? "" : t.id)}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all cursor-pointer ${
                                    isActive
                                        ? "bg-blue-600 text-white font-medium shadow-sm shadow-blue-500/20"
                                        : "bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                                }`}
                            >
                                <div className="flex items-center gap-2">
                                    <span>{t.name}</span>
                                    {isActive && <Check className="w-3.5 h-3.5" />}
                                </div>
                                <span
                                    className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                                        isActive
                                            ? "bg-white/20 text-white font-semibold"
                                            : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                                    }`}
                                >
                                    {t.count}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Action Footer */}
            <button
                type="button"
                onClick={handleApply}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-xs font-semibold rounded-xl transition-all shadow-sm shadow-blue-500/25 flex items-center justify-center gap-1.5 cursor-pointer"
            >
                <span>Áp dụng bộ lọc</span>
                <ArrowUpRight className="w-4 h-4" />
            </button>
        </div>
    );
};

export default CategorySidebarFilter;
