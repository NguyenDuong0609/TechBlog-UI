"use client";

import PostSlider from "./PostSlider";
import { User } from "lucide-react";

interface SimpleArticle {
    id: string;
    title: string;
    slug: string;
    readTime: number;
    publishedAt: string;
    views?: number;
    comments?: number;
    bookmarks?: number;
    author?: { name: string };
}

interface AuthorArticlesRowProps {
    authorName: string;
    articles: SimpleArticle[];
}

export default function AuthorArticlesRow({ authorName, articles }: AuthorArticlesRowProps) {
    if (!articles.length) return null;

    const titleContent = (
        <div className="flex items-center gap-2.5">
            <div className="w-1 h-5 bg-primary rounded-full shrink-0" />
            <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <h2 className="text-base sm:text-[17px] font-bold text-foreground tracking-tight">
                    Bài viết cùng{" "}
                    <span className="text-primary">{authorName}</span>
                </h2>
            </div>
        </div>
    );

    return (
        <PostSlider
            articles={articles}
            titleContent={titleContent}
            viewAllLink="#"
        />
    );
}
