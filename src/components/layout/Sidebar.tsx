"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { topAuthors } from "@/data/mock-articles";
import { normalizeSlug } from "@/lib/slug";
import { Zap, BarChart2, Users, Mail, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const TRENDING_ARTICLES = [
    {
        id: "1",
        slug: "system-architecture-of-a-sports-betting-platform",
        title: "Lộ trình học Frontend 2024: Từ Zero đến Hero",
        author: "Hoàng Nguyễn",
        views: "15.4K",
        rank: "01",
    },
    {
        id: "2",
        slug: "hieu-dung-ve-logging-trong-kubernetes",
        title: "10 tính năng mới cực hot của Next.js 15 bạn cần biết",
        author: "Sơn Tùng M-TP",
        views: "12.1K",
        rank: "02",
    },
    {
        id: "3",
        slug: "backend-truyen-thong-vs-backend-co-ai",
        title: "Tại sao nên dùng Bun thay vì Node.js trong năm nay?",
        author: "Tech Master",
        views: "8.9K",
        rank: "03",
    },
    {
        id: "4",
        slug: "k8s-basic-deployments",
        title: "Hướng dẫn tối ưu SEO cho Single Page Application",
        author: "SEO Pro",
        views: "7.2K",
        rank: "04",
    },
];

const TRENDING_TOPICS = [
    { name: "JavaScript", count: 24 },
    { name: "Kubernetes", count: 18 },
    { name: "React", count: 15 },
    { name: "DevOps", count: 14 },
    { name: "Next.js", count: 12 },
    { name: "TypeScript", count: 11 },
    { name: "Docker", count: 9 },
    { name: "AI", count: 8 },
];

export default function Sidebar() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);
    const [following, setFollowing] = useState<Record<string, boolean>>({});

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setTimeout(() => setSubscribed(false), 3000);
            setEmail("");
        }
    };

    const toggleFollow = (username: string) => {
        setFollowing((prev) => ({ ...prev, [username]: !prev[username] }));
    };

    return (
        <div className="w-full flex flex-col gap-6 items-start mt-0">
            {/* ── 1. Widget: Bài viết thịnh hành ── */}
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none mt-0">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center mb-4">
                    <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                    <Zap className="h-4 w-4 text-amber-500 fill-amber-500/20 mr-1.5" />
                    Đang thịnh hành
                </h3>

                <div className="space-y-3">
                    {TRENDING_ARTICLES.map((article) => (
                        <div
                            key={article.id}
                            className="border-b border-slate-100 dark:border-slate-800/60 pb-3 last:border-0 last:pb-0"
                        >
                            <Link
                                href={`/blog/post/${article.slug}`}
                                className="group flex items-start gap-3"
                            >
                                <span className="text-lg font-black text-slate-300 dark:text-slate-700 group-hover:text-blue-600 transition-colors w-7 shrink-0 pt-0.5 select-none">
                                    {article.rank}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <h4 className="line-clamp-2 text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                                        {article.title}
                                    </h4>
                                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-1">
                                        <span className="truncate max-w-[110px]">{article.author}</span>
                                        <span className="opacity-40">•</span>
                                        <span className="flex items-center gap-1 shrink-0">
                                            <Eye className="h-3 w-3" />
                                            {article.views} lượt xem
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                <Link
                    href="/blog"
                    className="w-full py-2 text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-center block mt-3"
                >
                    Khám phá thêm
                </Link>
            </div>

            {/* ── 2. Widget: Chủ đề thịnh hành ── */}
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center mb-4">
                    <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                    <BarChart2 className="h-4 w-4 text-blue-600 mr-1.5" />
                    Chủ đề thịnh hành
                </h3>

                <div className="flex flex-wrap gap-2">
                    {TRENDING_TOPICS.map((topic) => (
                        <Link
                            key={topic.name}
                            href={`/blog/tag/${normalizeSlug(topic.name)}`}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/60 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200/60 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 transition-all flex items-center gap-1.5"
                        >
                            <span>#{topic.name}</span>
                            <span className="text-[11px] opacity-60">({topic.count})</span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* ── 3. Widget: Tác giả nổi bật (Tinh gọn) ── */}
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center mb-4">
                    <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                    <Users className="h-4 w-4 text-blue-600 mr-1.5" />
                    Tác giả nổi bật
                </h3>

                <div className="space-y-3">
                    {topAuthors.slice(0, 4).map((author, index) => {
                        const isFollowing = !!following[author.username];
                        return (
                            <div
                                key={author.username}
                                className="flex items-center justify-between gap-3"
                            >
                                <Link
                                    href={`/user/${author.username}`}
                                    className="flex items-center gap-3 min-w-0 group"
                                >
                                    <div className="relative shrink-0">
                                        <Avatar className="w-9 h-9 border border-slate-200 dark:border-slate-700">
                                            <AvatarImage src={author.avatar} alt={author.name} />
                                            <AvatarFallback className="text-xs font-bold">
                                                {author.name.substring(0, 2)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span
                                            className={cn(
                                                "absolute -bottom-1 -right-1 w-4 h-4 rounded-full text-[9px] font-black flex items-center justify-center border",
                                                index === 0
                                                    ? "bg-amber-500 text-white border-amber-400"
                                                    : index === 1
                                                        ? "bg-slate-400 text-white border-slate-300"
                                                        : index === 2
                                                            ? "bg-amber-700 text-white border-amber-600"
                                                            : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600"
                                            )}
                                        >
                                            {index + 1}
                                        </span>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate group-hover:text-blue-600 transition-colors">
                                            {author.name}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {author.posts} bài viết
                                        </p>
                                    </div>
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => toggleFollow(author.username)}
                                    className={cn(
                                        "px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors shrink-0",
                                        isFollowing
                                            ? "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800"
                                            : "text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:text-blue-600"
                                    )}
                                >
                                    {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ── 4. Widget: Đăng ký nhận tin ── */}
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center mb-2">
                    <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                    <Mail className="h-4 w-4 text-blue-600 mr-1.5" />
                    Bản tin công nghệ
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
                    Nhận tin công nghệ mới nhất mỗi tuần trực tiếp vào inbox.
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
                        {subscribed ? "Đã đăng ký thành công!" : "Theo dõi"}
                    </button>
                </form>
            </div>
        </div>
    );
}
