"use client";

import Link from "next/link";
import { Layers, Mail, ArrowRight } from "lucide-react";
import { CategorySidebarFilter } from "@/components/blog/CategorySidebarFilter";
import { useState } from "react";

interface CategorySidebarProps {
    categorySlug?: string;
    categoryName?: string;
}

export default function CategorySidebar({
    categorySlug = "kubernetes",
    categoryName = "Kubernetes",
}: CategorySidebarProps) {
    const isK8s = categorySlug.toLowerCase().includes("kuber") || categorySlug.toLowerCase() === "k8s";
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setTimeout(() => setSubscribed(false), 3000);
            setEmail("");
        }
    };

    return (
        <div className="w-full flex flex-col gap-6 items-start mt-0">
            {/* ── 1. Widget: Series nổi bật trong chuyên mục ── */}
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none mt-0">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center mb-4">
                    <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                    <Layers className="h-4 w-4 text-blue-600 mr-1.5" />
                    Series trọng tâm
                </h3>

                <div className="space-y-3">
                    <div>
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800/60 px-2 py-0.5 rounded-md mb-2">
                            {isK8s ? "KUBERNETES MASTER" : `${categoryName.toUpperCase()} MASTER`}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug mb-1">
                            {isK8s
                                ? "Kubernetes từ Zero đến Production"
                                : `Lộ trình chinh phục ${categoryName} chuyên sâu`}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                            {isK8s
                                ? "Lộ trình 15 bài học từ kiến trúc cụm Cluster đến triển khai GitOps & Helm."
                                : `Toàn bộ kiến thức nền tảng và thực chiến nâng cao trong hệ sinh thái ${categoryName}.`}
                        </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                            <span>Đã xuất bản:</span>
                            <span className="text-blue-600 dark:text-blue-400 font-bold">12/15 bài</span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{ width: "80%" }} />
                        </div>
                    </div>

                    <Link
                        href="/series"
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline pt-2 group"
                    >
                        <span>Xem lộ trình học</span>
                        <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>
            </div>

            {/* ── 2. Widget: Unified Faceted Filter (Bộ lọc bài viết: Định dạng + Chuyên đề con) ── */}
            <CategorySidebarFilter categorySlug={categorySlug} />

            {/* ── 3. Widget: Bản tin Kubernetes & Cloud Native ── */}
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center mb-2">
                    <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                    <Mail className="h-4 w-4 text-blue-600 mr-1.5" />
                    Bản tin {categoryName} & Cloud Native
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
                    Nhận tài liệu & tip thực chiến về {categoryName} & Cloud Native hàng tuần.
                </p>

                <form onSubmit={handleSubscribe}>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 mb-2.5 text-foreground placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                    <button
                        type="submit"
                        className="w-full py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-none cursor-pointer"
                    >
                        {subscribed ? "Đã đăng ký thành công!" : "Đăng ký nhận tin"}
                    </button>
                </form>
            </div>
        </div>
    );
}
