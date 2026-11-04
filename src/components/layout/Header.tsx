"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Search,
    Menu,
    X,
    ChevronDown,
    Bell,
    Edit3,
    Layers,
    ArrowRight,
    Container,
    Server,
    Globe,
    Cpu,
    ShieldCheck,
    LayoutTemplate,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Logo from "@/components/common/Logo";
import { motion, AnimatePresence } from "framer-motion";
import { ClientOnly } from "@/components/common/ClientOnly";

const mainNavLinks = [
    { id: "nav-home", href: "/blog", label: "Trang Chủ" },
    { id: "nav-posts", href: "/blog", label: "Bài Viết" },
    { id: "nav-series", href: "/series", label: "Series" },
];

const topicLinks = [
    {
        id: "topic-devops",
        href: "/blog/category/devops",
        label: "DevOps",
        icon: Server,
        color: "text-violet-500",
        bg: "bg-violet-50 dark:bg-violet-500/10",
        dot: "bg-violet-400",
        desc: "CI/CD, Docker, Cloud",
    },
    {
        id: "topic-backend",
        href: "/blog/category/backend",
        label: "Backend",
        icon: Cpu,
        color: "text-blue-500",
        bg: "bg-blue-50 dark:bg-blue-500/10",
        dot: "bg-blue-400",
        desc: "API, Database, Architecture",
    },
    {
        id: "topic-kubernetes",
        href: "/blog/category/kubernetes",
        label: "Kubernetes",
        icon: Container,
        color: "text-sky-500",
        bg: "bg-sky-50 dark:bg-sky-500/10",
        dot: "bg-sky-400",
        desc: "K8s, Helm, Operators",
    },
    {
        id: "topic-frontend",
        href: "/blog/category/frontend",
        label: "Frontend",
        icon: LayoutTemplate,
        color: "text-orange-500",
        bg: "bg-orange-50 dark:bg-orange-500/10",
        dot: "bg-orange-400",
        desc: "React, Next.js, UI/UX",
    },
    {
        id: "topic-ai",
        href: "/blog/category/ai",
        label: "AI / ML",
        icon: Globe,
        color: "text-amber-500",
        bg: "bg-amber-50 dark:bg-amber-500/10",
        dot: "bg-amber-400",
        desc: "LLMs, Machine Learning",
    },
    {
        id: "topic-security",
        href: "/blog/category/security",
        label: "Security",
        icon: ShieldCheck,
        color: "text-rose-500",
        bg: "bg-rose-50 dark:bg-rose-500/10",
        dot: "bg-rose-400",
        desc: "Web Security, Pentest",
    },
];

export default function Header() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchFocused, setSearchFocused] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [topicsOpen, setTopicsOpen] = useState(false);
    const topicsRef = useRef<HTMLDivElement>(null);

    // Close topics dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (topicsRef.current && !topicsRef.current.contains(e.target as Node)) {
                setTopicsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const isDesktop = window.innerWidth >= 1024;

            setIsScrolled(currentScrollY > 20);

            if (isDesktop) {
                setIsVisible(true);
            } else {
                if (currentScrollY < 50) {
                    setIsVisible(true);
                } else if (currentScrollY > 100 && currentScrollY > lastScrollY) {
                    setIsVisible(false);
                } else if (currentScrollY < lastScrollY) {
                    setIsVisible(true);
                }
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    const isTopicActive = topicLinks.some(link => pathname === link.href || pathname.startsWith(link.href));

    return (
        <motion.header
            initial={{ y: 0 }}
            animate={{ y: isVisible ? 0 : -64 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className={cn(
                "sticky top-0 z-[1000] w-full border-b border-[#E2E8F0] dark:border-[#1E293B] transition-all duration-300 h-16 flex items-center bg-background/90 backdrop-blur-xl shadow-none"
            )}
        >
            <div className="container mx-auto px-4 sm:px-6 max-w-[1400px] w-full">
                {/* ─── 3-Zone Desktop Layout ─── */}
                <div className="flex h-16 items-center gap-4">

                    {/* ── Zone 1: Logo (shrink-0, never squished) ── */}
                    <div className="shrink-0">
                        <Logo />
                    </div>

                    {/* ── Zone 2: Primary Navigation (grows to fill) ── */}
                    <nav className="hidden md:flex items-center gap-0.5 flex-1 min-w-0">
                        {mainNavLinks.map((link) => {
                            const isActive = pathname === link.href && link.id !== "nav-home";
                            const isHomeActive = link.id === "nav-home" && pathname === "/blog";
                            const active = isActive || isHomeActive;
                            return (
                                <Link
                                    key={link.id}
                                    href={link.href}
                                    className={cn(
                                        "whitespace-nowrap shrink-0 px-3.5 py-2 text-sm font-medium transition-colors relative group rounded-lg",
                                        active
                                            ? "text-primary"
                                            : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                                    )}
                                >
                                    {link.label}
                                    {active && (
                                        <motion.span
                                            layoutId="activeNav"
                                            className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-primary rounded-full"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            );
                        })}

                        {/* ── Topics Dropdown (Custom framer-motion) ── */}
                        <ClientOnly fallback={
                            <Button
                                variant="ghost"
                                size="sm"
                                className="whitespace-nowrap shrink-0 text-muted-foreground gap-1.5 px-3.5 h-9 font-medium rounded-lg cursor-default"
                            >
                                <Layers className="h-3.5 w-3.5" />
                                <span>Chủ đề</span>
                                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                            </Button>
                        }>
                            <div ref={topicsRef} className="relative">
                                {/* Trigger button */}
                                <button
                                    onClick={() => setTopicsOpen((v) => !v)}
                                    className={cn(
                                        "whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3.5 h-9 text-sm font-medium rounded-lg transition-all duration-150 outline-none select-none",
                                        topicsOpen
                                            ? "bg-blue-50 dark:bg-slate-800/70 text-blue-600 dark:text-blue-400"
                                            : isTopicActive
                                                ? "text-primary"
                                                : "text-muted-foreground hover:text-foreground hover:bg-accent/60"
                                    )}
                                >
                                    <Layers className="h-3.5 w-3.5 shrink-0" />
                                    <span>Chủ đề</span>
                                    <motion.span
                                        animate={{ rotate: topicsOpen ? 180 : 0 }}
                                        transition={{ duration: 0.2, ease: "easeInOut" }}
                                        className="inline-flex"
                                    >
                                        <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                                    </motion.span>
                                </button>

                                {/* Dropdown panel */}
                                <AnimatePresence>
                                    {topicsOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95, y: -6 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: -6 }}
                                            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                                            style={{ transformOrigin: "top left" }}
                                            className="absolute left-0 top-[calc(100%+8px)] z-50 w-[280px] rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-slate-900 shadow-none crisp-border overflow-hidden"
                                        >
                                            {/* Subtle top accent line */}
                                            <div className="h-[3px] w-full bg-gradient-to-r from-blue-500 via-violet-500 to-rose-500" />

                                            <div className="p-2.5">
                                                {/* Section label */}
                                                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 px-2.5 py-1.5 mb-0.5">
                                                    Chuyên mục
                                                </p>

                                                {/* Topic items */}
                                                <div className="space-y-0.5">
                                                    {topicLinks.map((topic, idx) => {
                                                        const Icon = topic.icon;
                                                        const isActive = pathname === topic.href || pathname.startsWith(topic.href);
                                                        return (
                                                            <motion.div
                                                                key={topic.id}
                                                                initial={{ opacity: 0, x: -6 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                transition={{ delay: idx * 0.04, duration: 0.18 }}
                                                            >
                                                                <Link
                                                                    href={topic.href}
                                                                    onClick={() => setTopicsOpen(false)}
                                                                    className={cn(
                                                                        "group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 ease-in-out",
                                                                        isActive
                                                                            ? cn("text-blue-600 dark:text-blue-400", topic.bg)
                                                                            : "text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800/60 hover:text-blue-600 dark:hover:text-blue-400"
                                                                    )}
                                                                >
                                                                    {/* Icon container */}
                                                                    <span className={cn(
                                                                        "shrink-0 flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150",
                                                                        isActive ? topic.bg : "bg-slate-100 dark:bg-slate-800 group-hover:" + topic.bg.split(" ")[0]
                                                                    )}>
                                                                        <Icon className={cn("h-4 w-4", topic.color)} />
                                                                    </span>

                                                                    {/* Label + desc */}
                                                                    <div className="flex-1 min-w-0">
                                                                        <p className="text-sm font-semibold leading-none mb-0.5">
                                                                            {topic.label}
                                                                        </p>
                                                                        <p className="text-[11px] text-slate-400 dark:text-slate-500 group-hover:text-blue-400/80 transition-colors truncate leading-none">
                                                                            {topic.desc}
                                                                        </p>
                                                                    </div>

                                                                    {/* Hover arrow */}
                                                                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300 dark:text-slate-600 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                                                                </Link>
                                                            </motion.div>
                                                        );
                                                    })}
                                                </div>

                                                {/* Footer hint */}
                                                <div className="mt-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B] px-2.5">
                                                    <Link
                                                        href="/blog"
                                                        onClick={() => setTopicsOpen(false)}
                                                        className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-500 hover:text-blue-600 transition-colors"
                                                    >
                                                        Xem tất cả chuyên mục
                                                        <ArrowRight className="h-3 w-3" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </ClientOnly>
                    </nav>

                    {/* ── Zone 3: Search + Utilities (shrink-0) ── */}
                    <div className="flex items-center gap-2 shrink-0 ml-auto">

                        {/* Search bar — desktop only, expands on focus */}
                        <div className={cn(
                            "hidden lg:flex relative transition-all duration-200",
                            searchFocused ? "w-60" : "w-44"
                        )}>
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground/60 pointer-events-none" />
                            <Input
                                type="search"
                                placeholder="Tìm kiếm..."
                                onFocus={() => setSearchFocused(true)}
                                onBlur={() => setSearchFocused(false)}
                                className="w-full pl-9 pr-16 h-9 bg-secondary/50 dark:bg-secondary/30 border border-[#E2E8F0] dark:border-[#1E293B] focus:bg-background focus:border-primary crisp-border shadow-none focus:ring-0 transition-all rounded-lg text-sm"
                            />
                            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 rounded-md border border-[#E2E8F0] dark:border-[#1E293B] bg-muted/60 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground/70 select-none">
                                ⌘K
                            </kbd>
                        </div>

                        {/* Mobile search toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden h-9 w-9 text-muted-foreground hover:text-primary hover:bg-accent shrink-0"
                            aria-label="Tìm kiếm"
                        >
                            <Search className="h-4.5 w-4.5" />
                        </Button>

                        {/* Theme Toggle */}
                        <ThemeToggle />

                        {/* Bell with notification dot */}
                        <div className="relative hidden sm:flex shrink-0">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-9 w-9 text-muted-foreground hover:text-primary hover:bg-accent"
                                aria-label="Thông báo"
                            >
                                <Bell className="h-4.5 w-4.5" />
                            </Button>
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-background" />
                        </div>

                        {/* Write Article CTA */}
                        <Button
                            className="hidden sm:flex whitespace-nowrap shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground gap-2 rounded-lg px-4 h-9 text-[13px] font-bold transition-all shadow-sm hover:shadow-primary/30 active:scale-95"
                        >
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>Viết bài</span>
                        </Button>

                        {/* Auth buttons */}
                        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
                            <Button
                                variant="ghost"
                                className="whitespace-nowrap h-9 px-4 text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                            >
                                Đăng nhập
                            </Button>
                            <Button
                                className="whitespace-nowrap h-9 px-4 text-[13px] font-bold bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-sm active:scale-95 transition-all"
                            >
                                Đăng ký
                            </Button>
                        </div>

                        {/* Mobile hamburger */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden h-9 w-9 text-muted-foreground hover:text-primary hover:bg-accent shrink-0"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Menu"
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>

                {/* ─── Mobile Menu ─── */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="md:hidden py-4 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-1 overflow-hidden"
                        >
                            {/* Mobile search */}
                            <div className="relative mb-3 px-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Tìm kiếm bài viết..."
                                    className="w-full pl-10 pr-4 h-10 bg-muted border border-[#E2E8F0] dark:border-[#1E293B] focus:bg-background rounded-xl crisp-border shadow-none"
                                    autoFocus
                                />
                            </div>

                            {mainNavLinks.map((link) => (
                                <Link
                                    key={link.id}
                                    href={link.href}
                                    className="block px-4 py-2.5 text-sm font-medium text-foreground hover:text-primary hover:bg-accent rounded-lg transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {/* Mobile topics */}
                            <div className="px-4 py-2">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-2">Chủ đề</p>
                                <div className="grid grid-cols-2 gap-1.5">
                                    {topicLinks.map((topic) => (
                                        <Link
                                            key={topic.id}
                                            href={topic.href}
                                            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-accent rounded-lg transition-colors"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            <span className="w-1 h-1 rounded-full bg-primary/50 shrink-0" />
                                            {topic.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-2 px-1">
                                <Button variant="outline" className="w-full justify-center border-[#E2E8F0] dark:border-[#1E293B] text-foreground hover:bg-accent">
                                    Đăng nhập
                                </Button>
                                <Button className="w-full justify-center bg-primary hover:bg-primary/90 text-primary-foreground">
                                    Đăng ký
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.header>
    );
}
