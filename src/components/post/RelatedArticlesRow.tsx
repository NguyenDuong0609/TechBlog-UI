"use client";

import { Article } from "@/types/article";
import PostSlider from "./PostSlider";
import { BookOpen } from "lucide-react";

interface RelatedArticlesRowProps {
    articles: Partial<Article>[];
}

export default function RelatedArticlesRow({ articles }: RelatedArticlesRowProps) {
    if (!articles.length) return null;

    const titleContent = (
        <div className="flex items-center gap-2.5">
            <div className="w-1 h-5 bg-primary rounded-full shrink-0" />
            <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <h2 className="text-base sm:text-[17px] font-bold text-foreground tracking-tight">
                    Bài viết liên quan
                </h2>
            </div>
        </div>
    );

    return (
        <PostSlider
            articles={articles}
            titleContent={titleContent}
        />
    );
}
