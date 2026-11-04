"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/post/PostCard";
import Sidebar from "@/components/layout/Sidebar";
import Pagination from "@/components/common/Pagination";
import { usePosts } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { Zap, Flame, Star, Crown, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { PageTransition } from "@/components/common/PageTransition";
import { useState } from "react";

const filterTabs = [
    { id: "newest", label: "Mới nhất", icon: Zap },
    { id: "trending", label: "Trending", icon: Flame },
    { id: "editors", label: "Editors' Choice", icon: Star },
    { id: "hot", label: "Nổi bật", icon: Crown },
];

export default function HomePageClient() {
    const { data: posts, isLoading, error } = usePosts();
    const [activeTab, setActiveTab] = useState("newest");

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-red-500">Error loading posts: {error.message}</div>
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
                                {/* Header & Filters (Khối đầu tiên phẳng mép đỉnh mt-0) */}
                                <div className="mb-8 sm:mb-10 bg-card p-5 sm:p-7 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] shadow-none crisp-border mt-0">
                                    {/* Section title + count */}
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-1 h-6 bg-primary rounded-full" />
                                            <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                                                Bài viết mới nhất
                                            </h2>
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-800/60 self-start sm:self-auto shrink-0 shadow-none">
                                            {posts ? `${posts.length} BÀI VIẾT` : '—'}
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
                                                    onClick={() => setActiveTab(tab.id)}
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
                                        Array.from({ length: 5 }).map((_, i) => (
                                            <div key={i} className="bg-card p-6 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B]">
                                                <div className="flex items-center gap-2 mb-4">
                                                    <Skeleton className="h-7 w-7 rounded-full" />
                                                    <Skeleton className="h-4 w-28 rounded-md" />
                                                    <Skeleton className="h-4 w-20 rounded-md ml-2" />
                                                </div>
                                                <Skeleton className="h-5 w-3/4 mb-2 rounded-md" />
                                                <Skeleton className="h-5 w-1/2 mb-4 rounded-md" />
                                                <div className="space-y-2">
                                                    <Skeleton className="h-3.5 w-full rounded-md" />
                                                    <Skeleton className="h-3.5 w-5/6 rounded-md" />
                                                </div>
                                                <div className="flex gap-2 mt-4">
                                                    <Skeleton className="h-6 w-20 rounded-lg" />
                                                    <Skeleton className="h-6 w-16 rounded-lg" />
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        posts?.map((article) => (
                                            <ArticleCard key={article.id} article={article} hideThumbnail={true} />
                                        ))
                                    )}

                                    {/* Pagination */}
                                    <div className="pt-6 sm:pt-8 border-t border-[#E2E8F0] dark:border-[#1E293B] mt-10">
                                        <Pagination currentPage={1} totalPages={10} />
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar Area - Bám đỉnh phẳng Y=0 cùng cột trái, sticky top-20 khi cuộn */}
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
