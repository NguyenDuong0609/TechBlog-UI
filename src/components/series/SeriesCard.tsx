"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PRESETS } from "@/lib/motion-presets";
import { BookOpen, Layers, Eye, Clock, ArrowRight, User } from "lucide-react";

export interface SeriesItem {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    createdAt: string;
    updatedAt: string;
    author: {
        id: number;
        name: string;
        username: string;
        avatar: string;
    };
    postCount: number;
    totalViews: number;
    totalReadTime: number;
    posts?: {
        id: string;
        title: string;
        slug: string;
    }[];
}

interface SeriesCardProps {
    series: SeriesItem;
}

export default function SeriesCard({ series }: SeriesCardProps) {
    if (!series || !series.slug) return null;

    return (
        <motion.article
            className="group bg-card rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] shadow-none crisp-border transition-all duration-200 overflow-hidden hover:border-primary/40 dark:hover:border-primary/40 hover:shadow-sm"
            variants={{
                ...PRESETS.reveal,
                hover: PRESETS.postCardProfessional.hover,
                tap: PRESETS.postCardProfessional.tap,
            }}
            initial="initial"
            whileInView="animate"
            whileHover="hover"
            whileTap="tap"
            viewport={{ once: true, margin: "-50px" }}
        >
            <div className="p-6 sm:p-7 flex flex-col gap-4">
                {/* ── Author & Date Row ── */}
                <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2.5">
                        <Link
                            href={`/user/${series.author.username}`}
                            className="flex items-center gap-2 group/author shrink-0"
                        >
                            <img
                                src={series.author.avatar}
                                alt={series.author.name}
                                className="w-7 h-7 rounded-full border border-[#E2E8F0] dark:border-[#1E293B] transition-all group-hover/author:border-primary/40 object-cover"
                            />
                            <span className="text-[13px] font-semibold text-foreground group-hover/author:text-primary transition-colors">
                                {series.author.name}
                            </span>
                        </Link>
                        <span className="text-muted-foreground/30 text-xs">•</span>
                        <span className="text-[12px] font-medium text-muted-foreground/60">
                            Series chuyên đề
                        </span>
                    </div>

                    {/* Badge Series */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                        <Layers className="w-3.5 h-3.5" />
                        {series.postCount} BÀI VIẾT
                    </span>
                </div>

                {/* ── Title ── */}
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary leading-snug">
                    <Link href={series.posts && series.posts[0] ? `/blog/post/${series.posts[0].slug}` : "#"}>
                        {series.title}
                    </Link>
                </h2>

                {/* ── Description ── */}
                {series.description && (
                    <p className="text-[14px] text-muted-foreground/80 line-clamp-2 leading-relaxed">
                        {series.description}
                    </p>
                )}

                {/* ── Preview List of Articles in Series ── */}
                {series.posts && series.posts.length > 0 && (
                    <div className="bg-secondary/40 dark:bg-secondary/20 rounded-lg p-3.5 border border-[#E2E8F0]/70 dark:border-[#1E293B]/70 flex flex-col gap-1.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-1">
                            <BookOpen className="w-3.5 h-3.5 text-primary" />
                            Các bài viết tiêu biểu trong Series:
                        </div>
                        <ul className="space-y-1">
                            {series.posts.slice(0, 3).map((p, idx) => (
                                <li key={p.id} className="text-[13px] flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors truncate">
                                    <span className="text-xs font-mono text-muted-foreground/50 w-4 shrink-0">#{idx + 1}</span>
                                    <Link href={`/blog/post/${p.slug}`} className="truncate hover:underline">
                                        {p.title}
                                    </Link>
                                </li>
                            ))}
                            {series.posts.length > 3 && (
                                <li className="text-[12px] text-muted-foreground/60 font-medium pl-6 pt-0.5">
                                    + {series.posts.length - 3} bài viết chuyên sâu khác...
                                </li>
                            )}
                        </ul>
                    </div>
                )}

                {/* ── Footer Metadata ── */}
                <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]/60 dark:border-[#1E293B]/60 text-xs text-muted-foreground/60">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5 font-medium">
                            <Eye className="w-3.5 h-3.5 text-muted-foreground/50" />
                            {series.totalViews.toLocaleString()} lượt xem
                        </span>
                        <span className="flex items-center gap-1.5 font-medium">
                            <Clock className="w-3.5 h-3.5 text-muted-foreground/50" />
                            ~{series.totalReadTime} phút đọc
                        </span>
                    </div>

                    <Link
                        href={series.posts && series.posts[0] ? `/blog/post/${series.posts[0].slug}` : "#"}
                        className="inline-flex items-center gap-1 text-[13px] font-bold text-primary group-hover:translate-x-0.5 transition-transform"
                    >
                        Khám phá Series
                        <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                </div>
            </div>
        </motion.article>
    );
}
