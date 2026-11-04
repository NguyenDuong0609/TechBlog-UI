import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface NavArticle {
    slug: string;
    title: string;
}

interface ArticleNavigationProps {
    prev?: NavArticle;
    next?: NavArticle;
}

export default function ArticleNavigation({ prev, next }: ArticleNavigationProps) {
    if (!prev && !next) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-10 pt-6 border-t border-slate-200 dark:border-slate-800">
            {prev ? (
                <Link
                    href={`/blog/post/${prev.slug}`}
                    className="group flex flex-col items-start p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:border-blue-500/50 transition-all duration-200"
                >
                    <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5 group-hover:text-blue-600 transition-colors">
                        <ArrowLeft className="h-3.5 w-3.5" /> BÀI TRƯỚC
                    </span>
                    <span className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-[15px] leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {prev.title}
                    </span>
                </Link>
            ) : (
                <div />
            )}

            {next ? (
                <Link
                    href={`/blog/post/${next.slug}`}
                    className="group flex flex-col items-end text-right p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:border-blue-500/50 transition-all duration-200"
                >
                    <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5 group-hover:text-blue-600 transition-colors">
                        BÀI TIẾP THEO <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-[15px] leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {next.title}
                    </span>
                </Link>
            ) : (
                <div />
            )}
        </div>
    );
}
