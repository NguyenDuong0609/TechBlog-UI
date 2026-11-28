import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/post/PostCard";
import CategorySidebar from "@/components/layout/CategorySidebar";
import Pagination from "@/components/common/Pagination";
import CategoryFilters from "@/components/common/CategoryFilters";
import { Article } from "@/types/article";
import { fetchNestCategoryBySlug, fetchNestPostsByCategory } from "@/lib/nestjs-posts";
import { PageTransition } from "@/components/common/PageTransition";
import {
    FileText,
    Server,
    Cpu,
    Container,
    LayoutTemplate,
    Globe,
    ShieldCheck,
    BookOpen,
    Bell,
} from "lucide-react";

interface CategoryPageProps {
    params: Promise<{ slug: string }>;
    searchParams?: Promise<{ format?: string; topic?: string }>;
}

// Per-category metadata: icon, color scheme, display name
const categoryMeta: Record<string, {
    label: string;
    icon: React.ElementType;
    iconBg: string;
    iconColor: string;
    accentColor: string;
    borderColor: string;
    badgeBg: string;
    badgeText: string;
}> = {
    devops: {
        label: "DevOps",
        icon: Server,
        iconBg: "bg-violet-50 dark:bg-violet-500/10",
        iconColor: "text-violet-500",
        accentColor: "bg-violet-500",
        borderColor: "border-violet-100 dark:border-violet-500/20",
        badgeBg: "bg-violet-50 dark:bg-violet-500/10",
        badgeText: "text-violet-600 dark:text-violet-400",
    },
    kubernetes: {
        label: "Kubernetes",
        icon: Container,
        iconBg: "bg-sky-50 dark:bg-sky-500/10",
        iconColor: "text-sky-500",
        accentColor: "bg-sky-500",
        borderColor: "border-sky-100 dark:border-sky-500/20",
        badgeBg: "bg-sky-50 dark:bg-sky-500/10",
        badgeText: "text-sky-600 dark:text-sky-400",
    },
    backend: {
        label: "Backend",
        icon: Cpu,
        iconBg: "bg-blue-50 dark:bg-blue-500/10",
        iconColor: "text-blue-500",
        accentColor: "bg-blue-500",
        borderColor: "border-blue-100 dark:border-blue-500/20",
        badgeBg: "bg-blue-50 dark:bg-blue-500/10",
        badgeText: "text-blue-600 dark:text-blue-400",
    },
    frontend: {
        label: "Frontend",
        icon: LayoutTemplate,
        iconBg: "bg-orange-50 dark:bg-orange-500/10",
        iconColor: "text-orange-500",
        accentColor: "bg-orange-500",
        borderColor: "border-orange-100 dark:border-orange-500/20",
        badgeBg: "bg-orange-50 dark:bg-orange-500/10",
        badgeText: "text-orange-600 dark:text-orange-400",
    },
    ai: {
        label: "AI / Machine Learning",
        icon: Globe,
        iconBg: "bg-amber-50 dark:bg-amber-500/10",
        iconColor: "text-amber-500",
        accentColor: "bg-amber-500",
        borderColor: "border-amber-100 dark:border-amber-500/20",
        badgeBg: "bg-amber-50 dark:bg-amber-500/10",
        badgeText: "text-amber-600 dark:text-amber-400",
    },
    security: {
        label: "Security",
        icon: ShieldCheck,
        iconBg: "bg-rose-50 dark:bg-rose-500/10",
        iconColor: "text-rose-500",
        accentColor: "bg-rose-500",
        borderColor: "border-rose-100 dark:border-rose-500/20",
        badgeBg: "bg-rose-50 dark:bg-rose-500/10",
        badgeText: "text-rose-600 dark:text-rose-400",
    },
};

const categoryDescriptions: Record<string, string> = {
    devops: "Các bài viết về CI/CD, Infrastructure as Code, monitoring, cloud deployment và các thực tiễn DevOps hiện đại.",
    kubernetes: "Tổng hợp kiến thức từ cơ bản đến nâng cao về Kubernetes — container orchestration, Helm, Operators và hơn thế nữa.",
    backend: "Kiến trúc hệ thống, API design, microservices, database và các kỹ thuật backend thực chiến.",
    frontend: "React, Next.js, performance optimization, UI/UX và xu hướng phát triển frontend mới nhất.",
    ai: "Machine Learning, Deep Learning, LLMs, AI applications và cách ứng dụng AI vào sản phẩm thực tế.",
    security: "Web security, vulnerability research, best practices bảo mật hệ thống và ứng dụng.",
};

const defaultMeta = {
    label: "",
    icon: BookOpen,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    accentColor: "bg-primary",
    borderColor: "border-primary/10",
    badgeBg: "bg-primary/10",
    badgeText: "text-primary",
};

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
    const { slug } = await params;
    if (!slug) return null;

    const resolvedSearchParams = searchParams ? await searchParams : {};
    const { format, topic } = resolvedSearchParams;

    let posts: Article[] = [];
    let nestCategory = null;
    try {
        [posts, nestCategory] = await Promise.all([
            fetchNestPostsByCategory(slug),
            fetchNestCategoryBySlug(slug),
        ]);
    } catch (error) {
        console.error(`[CategoryPage] Error loading posts for ${slug}:`, error);
        posts = [];
    }

    // Apply Faceted Filters if present
    let filteredPosts = posts;
    if (format === "series") {
        const seriesOnly = filteredPosts.filter((p) => !!p.series || p.title.toLowerCase().includes("series") || p.tags.some((t) => t.toLowerCase().includes("series")));
        if (seriesOnly.length > 0) filteredPosts = seriesOnly;
    } else if (format === "lab") {
        const labOnly = filteredPosts.filter((p) => p.tags.some((t) => ["lab", "hands-on", "practice", "thực hành", "deployment", "docker"].includes(t.toLowerCase())) || p.title.toLowerCase().includes("basic") || p.title.toLowerCase().includes("deploy"));
        if (labOnly.length > 0) filteredPosts = labOnly;
    }

    if (topic) {
        const lowerTopic = topic.toLowerCase();
        const matched = filteredPosts.filter((p) => {
            const inTags = p.tags.some((t) => t.toLowerCase().includes(lowerTopic));
            const inTitle = p.title.toLowerCase().includes(lowerTopic);
            const inSlug = p.slug.toLowerCase().includes(lowerTopic);

            if (lowerTopic === "deployments") return inTags || inTitle || inSlug || p.title.toLowerCase().includes("pod");
            if (lowerTopic === "services") return inTags || inTitle || inSlug || p.title.toLowerCase().includes("service") || p.title.toLowerCase().includes("ingress");
            if (lowerTopic === "storage") return inTags || inTitle || inSlug || p.title.toLowerCase().includes("storage") || p.title.toLowerCase().includes("pv");
            if (lowerTopic === "helm") return inTags || inTitle || inSlug || p.title.toLowerCase().includes("helm") || p.title.toLowerCase().includes("gitops");
            if (lowerTopic === "security") return inTags || inTitle || inSlug || p.title.toLowerCase().includes("security") || p.title.toLowerCase().includes("rbac");
            return inTags || inTitle || inSlug;
        });
        if (matched.length > 0) {
            filteredPosts = matched;
        }
    }

    const meta = categoryMeta[slug.toLowerCase()] ?? {
        ...defaultMeta,
        label: nestCategory?.name || (slug.charAt(0).toUpperCase() + slug.slice(1)),
    };
    const description =
        nestCategory?.description ||
        categoryDescriptions[slug.toLowerCase()] ||
        `Tổng hợp các bài viết, kiến thức và chia sẻ mới nhất về ${meta.label} từ cộng đồng công nghệ.`;

    const Icon = meta.icon;

    return (
        <div className="min-h-screen flex flex-col bg-background font-sans">
            <Header />

            <main className="flex-1 border-y border-[#E2E8F0] dark:border-[#1E293B]">
                <PageTransition>
                    <div className="container mx-auto px-4 sm:px-6 max-w-[1400px] py-8 sm:py-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            {/* Main Content Area */}
                            <div className="lg:col-span-8 w-full mt-0">

                                {/* ── Category Hero Banner (Khối đầu tiên bám đỉnh mt-0) ── */}
                                <div className="bg-card rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] mb-8 sm:mb-10 shadow-none crisp-border relative overflow-hidden mt-0">
                                    {/* Decorative glows */}
                                    <div className="absolute -right-12 -top-12 w-40 h-40 bg-primary/5 rounded-full blur-3xl opacity-50 pointer-events-none" />
                                    <div className="absolute -left-8 -bottom-8 w-28 h-28 bg-primary/3 rounded-full blur-2xl opacity-30 pointer-events-none" />

                                    {/* Top accent bar */}
                                    <div className={`h-1 w-full ${meta.accentColor} opacity-80`} />

                                    <div className="p-6 sm:p-8 relative z-10">
                                        {/* Chuyên mục pill */}
                                        <div className="mb-5">
                                            <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border ${meta.badgeBg} ${meta.badgeText} ${meta.borderColor}`}>
                                                <BookOpen className="h-3 w-3" />
                                                Chuyên mục
                                            </span>
                                        </div>

                                        {/* Icon + Title row + Follow button */}
                                        <div className="flex items-start justify-between gap-4 mb-4">
                                            <div className="flex items-center gap-4">
                                                {/* Category icon */}
                                                <div className={`shrink-0 w-12 h-12 rounded-xl p-2.5 flex items-center justify-center border ${meta.iconBg} ${meta.borderColor}`}>
                                                    <Icon className={`w-full h-full ${meta.iconColor}`} />
                                                </div>
                                                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                                                    {meta.label}
                                                </h1>
                                            </div>

                                            {/* Follow button */}
                                            <button className="shrink-0 hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border text-[13px] font-semibold text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-150 whitespace-nowrap">
                                                <Bell className="h-3.5 w-3.5" />
                                                Theo dõi chủ đề
                                            </button>
                                        </div>

                                        {/* Description */}
                                        <p className="text-[14px] sm:text-[15px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl mb-4">
                                            {description}
                                        </p>

                                        {/* Post count badge */}
                                        <div className="flex items-center gap-2 mb-6">
                                            <FileText className="h-3.5 w-3.5 text-slate-400" />
                                            <span className="text-[12px] font-semibold text-slate-400">
                                                {filteredPosts.length} bài viết trong chuyên mục này
                                            </span>
                                        </div>

                                        {/* Filter tabs — clearly separated */}
                                        <div className="mt-6 pt-5 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                                            <CategoryFilters />
                                        </div>
                                    </div>
                                </div>

                                {/* ── Article List ── */}
                                <div className="space-y-5 min-h-[500px]">
                                    {filteredPosts && filteredPosts.length > 0 ? (
                                        <>
                                            {filteredPosts.map((article, index) => (
                                                article && article.slug ? (
                                                    <ArticleCard key={article.id || `post-${index}`} article={article} hideThumbnail={true} />
                                                ) : null
                                            ))}

                                            <div className="pt-6 sm:pt-8 border-t border-[#E2E8F0] dark:border-[#1E293B] mt-10">
                                                <Pagination currentPage={1} totalPages={1} />
                                            </div>
                                        </>
                                    ) : (
                                        <div className="bg-card p-10 sm:p-16 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] text-center shadow-none crisp-border flex flex-col items-center gap-3">
                                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${meta.iconBg} mb-2`}>
                                                <Icon className={`h-8 w-8 ${meta.iconColor}`} />
                                            </div>
                                            <p className="text-base font-semibold text-foreground">
                                                Chưa có bài viết nào phù hợp với bộ lọc trong <span className={meta.badgeText}>{meta.label}</span>
                                            </p>
                                            <p className="text-[13px] text-muted-foreground/60">
                                                Hãy thử chọn bộ lọc khác nhé!
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Sidebar Area - Bám đỉnh phẳng Y=0 cùng cột trái, sticky top-20 khi cuộn */}
                            <aside className="hidden lg:block lg:col-span-4 mt-0 space-y-6 lg:sticky lg:top-20 self-start">
                                <CategorySidebar categorySlug={slug} categoryName={meta.label} />
                            </aside>
                        </div>
                    </div>
                </PageTransition>
            </main>

            <Footer />
        </div>
    );
}
