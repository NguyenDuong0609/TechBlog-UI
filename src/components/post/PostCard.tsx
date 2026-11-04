"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Article } from "@/types/article";
import { cn } from "@/lib/utils";
import { PRESETS } from "@/lib/motion-presets";
import { Eye, Clock, MessageCircle } from "lucide-react";
import { normalizeSlug } from "@/lib/slug";

interface ArticleCardProps {
    article: Article;
    hideThumbnail?: boolean;
}

export default function ArticleCard({ article, hideThumbnail = false }: ArticleCardProps) {
    if (!article || !article.slug) return null;

    return (
        <motion.article
            className="group bg-card rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] shadow-none crisp-border transition-colors duration-200 overflow-hidden will-change-transform hover:border-primary/40 dark:hover:border-primary/40"
            variants={{
                ...PRESETS.reveal,
                hover: PRESETS.postCardProfessional.hover,
                tap: PRESETS.postCardProfessional.tap
            }}
            initial="initial"
            whileInView="animate"
            whileHover="hover"
            whileTap="tap"
            viewport={{ once: true, margin: "-50px" }}
        >
            <div className="flex flex-col md:flex-row">
                {/* Article Image */}
                {!hideThumbnail && (
                    <Link href={`/blog/post/${article.slug}`} className="md:w-1/3 overflow-hidden">
                        <div className="aspect-[4/3] md:h-full relative overflow-hidden bg-muted">
                            <img
                                src={article.thumbnail}
                                alt={article.title}
                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                            />
                        </div>
                    </Link>
                )}

                {/* Article Content */}
                <div className={cn("p-6 sm:p-7 flex flex-col gap-4", hideThumbnail ? "w-full" : "md:w-2/3")}>

                    {/* ── Author & Date Row ── */}
                    <div className="flex items-center gap-2.5 flex-wrap">
                        <Link
                            href={`/user/${article.author.username}`}
                            className="flex items-center gap-2 group/author shrink-0"
                        >
                            <img
                                src={article.author.avatar}
                                alt={article.author.name}
                                className="w-6 h-6 rounded-full border border-[#E2E8F0] dark:border-[#1E293B] transition-all group-hover/author:border-primary/40 object-cover"
                            />
                            <span className="text-[13px] font-medium text-slate-700 dark:text-slate-300 group-hover/author:text-primary transition-colors whitespace-nowrap">
                                {article.author.name}
                            </span>
                        </Link>
                        <span className="text-slate-300 dark:text-slate-700 text-xs shrink-0">•</span>
                        <span className="text-[12px] text-slate-400 dark:text-slate-500 whitespace-nowrap">
                            {new Date(article.publishedAt).toLocaleDateString("vi-VN", {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric'
                            })}
                        </span>
                    </div>

                    {/* ── Title ── */}
                    <Link href={`/blog/post/${article.slug}`}>
                        <motion.h2
                            className="text-xl sm:text-[22px] font-bold tracking-tight text-slate-900 dark:text-slate-100 line-clamp-2 leading-snug transition-colors duration-150 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                            variants={PRESETS.postTitleHover}
                            initial="initial"
                            whileHover="hover"
                        >
                            {article.title}
                        </motion.h2>
                    </Link>

                    {/* ── Excerpt ── */}
                    <p className="text-[13px] sm:text-[14px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed max-w-2xl">
                        {article.excerpt}
                    </p>

                    {/* ── Tags + Stats Row ── */}
                    <div className="flex items-center justify-between mt-auto pt-2">
                        {/* Inline tag chips (Góc trái dưới) */}
                        <div className="flex flex-wrap gap-1.5 min-w-0 flex-1">
                            {article.tags.slice(0, 3).map((tagName) => (
                                <Link
                                    key={tagName}
                                    href={`/blog/tag/${normalizeSlug(tagName)}`}
                                    className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs px-2.5 py-1 rounded-md font-medium hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-150 whitespace-nowrap"
                                >
                                    <span className="opacity-50">#</span>{tagName}
                                </Link>
                            ))}
                        </div>

                        {/* Stats (Góc phải dưới: Thời lượng đọc + Lượt xem) */}
                        <div className="flex items-center gap-2.5 text-slate-400 dark:text-slate-500 shrink-0 ml-4 text-[12px] font-medium">
                            <span className="flex items-center gap-1" title="Thời lượng đọc">
                                <Clock className="h-3.5 w-3.5 text-slate-400" />
                                {article.readTime} phút đọc
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1" title="Lượt xem">
                                <Eye className="h-3.5 w-3.5 text-slate-400" />
                                {article.views.toLocaleString()} lượt xem
                            </span>
                            {article.comments > 0 && (
                                <>
                                    <span>•</span>
                                    <span className="flex items-center gap-1" title="Bình luận">
                                        <MessageCircle className="h-3.5 w-3.5 text-slate-400" />
                                        {article.comments}
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.article>
    );
}
