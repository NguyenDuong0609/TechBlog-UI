"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Sidebar from "@/components/layout/Sidebar";
import Pagination from "@/components/common/Pagination";
import SeriesCard, { SeriesItem } from "@/components/series/SeriesCard";
import { Button } from "@/components/ui/button";
import { Layers, Zap, Flame, Star, Crown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { PageTransition } from "@/components/common/PageTransition";
import { useState, useMemo, useEffect } from "react";

const filterTabs = [
    { id: "all", label: "Tất cả Series", icon: Layers },
    { id: "popular", label: "Xem nhiều nhất", icon: Flame },
    { id: "articles", label: "Nhiều bài nhất", icon: Zap },
];

const ITEMS_PER_PAGE = 10;

export default function SeriesPageClient() {
    const [seriesList, setSeriesList] = useState<SeriesItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        let isMounted = true;
        setIsLoading(true);

        fetch("/api/series")
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch series");
                return res.json();
            })
            .then((data) => {
                if (isMounted) {
                    setSeriesList(data);
                    setIsLoading(false);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err.message);
                    setIsLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);

    // Sắp xếp theo tab
    const sortedSeries = useMemo(() => {
        const items = [...seriesList];
        switch (activeTab) {
            case "popular":
                return items.sort((a, b) => (b.totalViews || 0) - (a.totalViews || 0));
            case "articles":
                return items.sort((a, b) => (b.postCount || 0) - (a.postCount || 0));
            case "all":
            default:
                return items.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
        }
    }, [seriesList, activeTab]);

    // Phân trang
    const totalPages = Math.max(1, Math.ceil(sortedSeries.length / ITEMS_PER_PAGE));
    const paginatedSeries = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return sortedSeries.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [sortedSeries, currentPage]);

    const handleTabChange = (tabId: string) => {
        setActiveTab(tabId);
        setCurrentPage(1);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-red-500">Error loading series: {error}</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-background font-sans">
            <Header />

            <main className="flex-1 border-y border-[#E2E8F0] dark:border-[#1E293B]">
                <PageTransition>
                    <div className="container mx-auto px-4 sm:px-6 max-w-[1400px] py-8 sm:py-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            {/* Main Content Area */}
                            <div className="lg:col-span-8 w-full mt-0">
                                {/* Header & Filters */}
                                <div className="mb-8 sm:mb-10 bg-card p-5 sm:p-7 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] shadow-none crisp-border mt-0">
                                    {/* Section title + count */}
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-1 h-6 bg-primary rounded-full" />
                                            <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                                                Series bài viết kỹ thuật
                                            </h1>
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-800/60 self-start sm:self-auto shrink-0 shadow-none">
                                            {seriesList ? `${seriesList.length} SERIES` : '—'}
                                        </span>
                                    </div>

                                    {/* Filter Tabs */}
                                    <div className="flex flex-wrap items-center gap-2">
                                        {filterTabs.map((tab) => {
                                            const isActive = activeTab === tab.id;
                                            return (
                                                <Button
                                                    key={tab.id}
                                                    variant={isActive ? "default" : "ghost"}
                                                    size="sm"
                                                    onClick={() => handleTabChange(tab.id)}
                                                    className={cn(
                                                        "h-9 px-4 rounded-lg text-[13px] font-semibold transition-all gap-2 whitespace-nowrap",
                                                        isActive
                                                            ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20 hover:bg-primary/95"
                                                            : "text-neutral-500 dark:text-neutral-400 hover:bg-secondary/60 hover:text-foreground border-transparent"
                                                    )}
                                                >
                                                    <tab.icon className="h-3.5 w-3.5" />
                                                    {tab.label}
                                                </Button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="space-y-5">
                                    {isLoading ? (
                                        Array.from({ length: 4 }).map((_, i) => (
                                            <div key={i} className="bg-card p-6 sm:p-7 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B]">
                                                <div className="flex items-center gap-2 mb-4">
                                                    <Skeleton className="h-7 w-7 rounded-full" />
                                                    <Skeleton className="h-4 w-28 rounded-md" />
                                                    <Skeleton className="h-4 w-20 rounded-md ml-2" />
                                                </div>
                                                <Skeleton className="h-6 w-3/4 mb-3 rounded-md" />
                                                <Skeleton className="h-4 w-full mb-2 rounded-md" />
                                                <Skeleton className="h-4 w-2/3 mb-4 rounded-md" />
                                                <div className="space-y-2 bg-secondary/20 p-3 rounded-lg">
                                                    <Skeleton className="h-3.5 w-full rounded-md" />
                                                    <Skeleton className="h-3.5 w-4/5 rounded-md" />
                                                </div>
                                            </div>
                                        ))
                                    ) : paginatedSeries.length > 0 ? (
                                        paginatedSeries.map((series) => (
                                            <SeriesCard key={series.id} series={series} />
                                        ))
                                    ) : (
                                        <div className="p-12 text-center text-muted-foreground bg-card rounded-xl border border-[#E2E8F0] dark:border-[#1E293B]">
                                            Chưa có series nào trong cơ sở dữ liệu.
                                        </div>
                                    )}

                                    {/* Pagination */}
                                    {totalPages > 1 && (
                                        <div className="pt-6 sm:pt-8 border-t border-[#E2E8F0] dark:border-[#1E293B] mt-10">
                                            <Pagination
                                                currentPage={currentPage}
                                                totalPages={totalPages}
                                                onPageChange={handlePageChange}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Sidebar Area */}
                            <aside className="hidden lg:block lg:col-span-4 mt-0 space-y-6 lg:sticky lg:top-20 self-start">
                                <Sidebar />
                            </aside>
                        </div>
                    </div>
                </PageTransition>
            </main>

            <Footer />
        </div>
    );
}

