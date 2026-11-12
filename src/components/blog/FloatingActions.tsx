"use client";

import React, { useState } from "react";

interface FloatingActionsProps {
  post?: {
    id?: string;
    likes?: number;
    bookmarks?: number;
    comments?: number;
    slug?: string;
  };
  initialLikes?: number;
  initialComments?: number;
}

export default function FloatingActions({ post, initialLikes, initialComments }: FloatingActionsProps) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  const startingLikes = initialLikes ?? post?.likes ?? post?.bookmarks ?? 0;
  const [likeCount, setLikeCount] = useState(startingLikes);

  const commentCount = initialComments ?? post?.comments ?? 0;

  const handleLike = () => {
    setLiked(prev => {
      const next = !prev;
      setLikeCount(count => (next ? count + 1 : Math.max(0, count - 1)));
      return next;
    });
  };

  const handleScrollToComments = () => {
    const commentsEl = document.getElementById("comments-section") || document.getElementById("comments");
    if (commentsEl) {
      commentsEl.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  };

  const handleShare = async () => {
    try {
      if (typeof window !== "undefined") {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // fallback
    }
  };

  return (
    // Cột lề trái Sticky (chỉ hiển thị trên màn hình rộng xl trở lên)
    <aside className="hidden xl:block sticky top-28 self-start mr-8 select-none z-20">
      {/* Khung Dock bọc liền khối */}
      <div className="flex flex-col items-center gap-3 p-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200/90 dark:border-slate-800 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
        
        {/* 1. NÚT LIKE (TIM) */}
        <div className="flex flex-col items-center">
          <button 
            onClick={handleLike}
            aria-label="Thích bài viết"
            title={liked ? "Bỏ thích" : "Thích bài viết"}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer ${
              liked
                ? "text-rose-600 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-400"
                : "text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20"
            }`}
          >
            <svg
              className={`w-5 h-5 ${liked ? "fill-current stroke-rose-600" : "fill-none stroke-current"} stroke-[1.8]`}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
          </button>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 -mt-0.5 font-mono">
            {likeCount}
          </span>
        </div>

        {/* 2. NÚT COMMENT (BÌNH LUẬN) */}
        <div className="flex flex-col items-center">
          <button 
            onClick={handleScrollToComments}
            aria-label="Bình luận"
            title="Xem bình luận"
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-all duration-150 active:scale-95 cursor-pointer"
          >
            <svg className="w-5 h-5 fill-none stroke-current stroke-[1.8]" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.636 1.057.494 1.664l-.532 2.276a.75.75 0 00.912.898l2.583-.738c.517-.148 1.07-.058 1.52.222A9.227 9.227 0 0012 20.25z"
              />
            </svg>
          </button>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 -mt-0.5 font-mono">
            {commentCount}
          </span>
        </div>

        {/* VẠCH PHÂN CÁCH NHẸ */}
        <div className="w-5 h-[1px] bg-slate-200/80 dark:bg-slate-700/80 my-0.5" />

        {/* 3. NÚT BOOKMARK (LƯU BÀI) */}
        <button 
          onClick={() => setBookmarked(!bookmarked)}
          aria-label="Lưu bài viết"
          title={bookmarked ? "Đã lưu bài viết" : "Lưu bài viết"}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer ${
            bookmarked
              ? "text-amber-500 bg-amber-50 dark:bg-amber-950/40"
              : "text-slate-500 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/20"
          }`}
        >
          <svg
            className={`w-5 h-5 ${bookmarked ? "fill-current stroke-amber-500" : "fill-none stroke-current"} stroke-[1.8]`}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
            />
          </svg>
        </button>

        {/* 4. NÚT SHARE (CHIA SẺ) */}
        <div className="relative flex flex-col items-center">
          <button 
            onClick={handleShare}
            aria-label="Chia sẻ bài viết"
            title={copied ? "Đã sao chép liên kết!" : "Sao chép liên kết"}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer ${
              copied
                ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400"
                : "text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/20"
            }`}
          >
            {copied ? (
              <svg className="w-5 h-5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5 fill-none stroke-current stroke-[1.8]" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z"
                />
              </svg>
            )}
          </button>

          {copied && (
            <span className="absolute -right-20 top-2 px-2 py-0.5 text-[11px] font-semibold bg-emerald-600 text-white rounded shadow-sm whitespace-nowrap animate-fade-in pointer-events-none">
              Đã copy!
            </span>
          )}
        </div>

      </div>
    </aside>
  );
}
