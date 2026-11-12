"use client";

import { useState, useEffect, useRef } from "react";
import { useUIStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronRight } from "lucide-react";

interface TOCItem {
    id: string;
    text: string;
    level: number;
}

interface TOCProps {
    items?: TOCItem[];
    content?: string;
    likes?: number;
}

export default function TableOfContents({ items: propItems }: TOCProps) {
    const [items, setItems] = useState<TOCItem[]>(propItems || []);
    const [isReady, setIsReady] = useState(!!propItems);
    const [readingProgress, setReadingProgress] = useState(0);
    const { tocActiveId, setTocActiveId } = useUIStore();
    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        if (propItems) {
            setItems(propItems);
            setIsReady(true);
        }
    }, [propItems]);

    useEffect(() => {
        const updateProgress = () => {
            const article = document.getElementById("article-content");
            if (!article) return;

            const rect = article.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const fullHeight = rect.height;

            const totalScrollable = fullHeight - windowHeight + 200;
            if (totalScrollable <= 0) {
                const progress = rect.top < 100 ? 100 : 0;
                setReadingProgress(progress);
                return;
            }

            const scrolledHeight = Math.max(0, -rect.top);
            const progress = Math.min(100, Math.max(0, Math.round((scrolledHeight / totalScrollable) * 100)));
            setReadingProgress(isNaN(progress) ? 0 : progress);
        };

        window.addEventListener("scroll", updateProgress, { passive: true });
        updateProgress();
        return () => window.removeEventListener("scroll", updateProgress);
    }, []);

    useEffect(() => {
        if (items.length === 0) return;

        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting);
                if (visible.length > 0) {
                    const nearest = visible.reduce((prev, curr) =>
                        Math.abs(curr.boundingClientRect.top) < Math.abs(prev.boundingClientRect.top) ? curr : prev
                    );
                    setTocActiveId(nearest.target.id);
                }
            },
            {
                rootMargin: "-100px 0px -70% 0px",
                threshold: [0, 1],
            }
        );

        items.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) {
                element.style.scrollMarginTop = "120px";
                observer.current?.observe(element);
            }
        });

        return () => observer.current?.disconnect();
    }, [items, setTocActiveId]);

    if (items.length === 0 && isReady) return null;

    if (!isReady || items.length === 0) {
        return (
            <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-none">
                <div className="flex items-center gap-2 mb-4">
                    <Skeleton className="h-4 w-4 rounded-full" />
                    <Skeleton className="h-4 w-32" />
                </div>
                <div className="space-y-3">
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-3/4" />
                    <Skeleton className="h-3 w-5/6" />
                </div>
            </div>
        );
    }

    const safeProgress = Math.max(0, Math.min(100, Math.round(readingProgress)));

    return (
        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none">
            {/* Header: Title */}
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center mb-3">
                <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                Mục lục bài viết
            </h3>

            {/* Reading Progress Bar */}
            <div className="space-y-1.5 mb-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>Tiến độ đọc</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">{safeProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-blue-600 rounded-full transition-all duration-300"
                        style={{ width: `${safeProgress}%` }}
                    />
                </div>
            </div>

            {/* Heading Tree (TOC List) */}
            <div className="relative overflow-y-auto no-scrollbar space-y-1" style={{ maxHeight: 'calc(100vh - 340px)' }}>
                <ul className="space-y-1">
                    {items.map((item) => {
                        const isActive = tocActiveId === item.id;
                        const displayText = item.text
                            .replace(/^#+\s*/, "")
                            .replace(/<[^>]*>/g, "")
                            .replace(/[*_`~]/g, "")
                            .trim();

                        return (
                            <li
                                key={item.id}
                                className={cn(
                                    "transition-all duration-150",
                                    item.level === 3 ? "pl-3 ml-2 border-l-2 border-slate-200 dark:border-slate-800" : "pl-0"
                                )}
                            >
                                <a
                                    href={`#${item.id}`}
                                    className={cn(
                                        "block py-1 text-xs transition-colors leading-relaxed line-clamp-2",
                                        isActive
                                            ? "text-blue-600 dark:text-blue-400 font-semibold"
                                            : "text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium"
                                    )}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        const element = document.getElementById(item.id);
                                        if (element) {
                                            const headerOffset = 100;
                                            const elementPosition = element.getBoundingClientRect().top;
                                            const offsetPosition = elementPosition + window.scrollY - headerOffset;
                                            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                                        }
                                    }}
                                >
                                    <div className="flex items-start gap-1.5">
                                        {item.level === 2 && (
                                            <ChevronRight
                                                className={cn(
                                                    "h-3 w-3 mt-0.5 shrink-0 transition-transform",
                                                    isActive ? "rotate-90 text-blue-600" : "text-slate-400 opacity-60"
                                                )}
                                            />
                                        )}
                                        <span>{displayText}</span>
                                    </div>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
