import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { FRONTEND_POSTS } from './data/frontend-posts';
import { LARAVEL_POSTS } from './data/laravel-posts';
import { NESTJS_POSTS } from './data/nestjs-posts';
import { DEVOPS_POSTS } from './data/devops-posts';

function normalizeSlug(slug: string): string {
    if (!slug) return '';
    return slug
        .toString()
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[đĐ]/g, 'd')
        .replace(/[^a-z0-9 -]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/-+$/, '')
        .replace(/^-+/, '');
}

const adapter = new PrismaBetterSqlite3({ url: './prisma/dev.db' });
const prisma = new PrismaClient({ adapter });

const AUTHORS = [
    {
        name: 'Tran Duc Thang',
        username: 'thangtd90',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Thang',
        bio: 'Senior DevOps & Backend Engineer. Passionate about Kubernetes, Docker, Cloud Native & High-concurrency systems.',
    },
    {
        name: 'Alice Developer',
        username: 'alice_dev',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
        bio: 'Senior Fullstack Developer. Love React 19, Next.js App Router, TypeScript and Modern UI/UX Architecture.',
    },
];

const CATEGORIES = [
    { name: 'DevOps', slug: 'devops' },
    { name: 'Backend', slug: 'backend' },
    { name: 'Kubernetes', slug: 'kubernetes' },
    { name: 'Frontend', slug: 'frontend' },
    { name: 'Cloud', slug: 'cloud' },
];

const SERIES = [
    {
        title: 'K8s Basic',
        slug: 'k8s-basic',
        description: 'Học Kubernetes từ cơ bản đến nâng cao qua các ví dụ thực tế.',
        authorIndex: 0,
    },
    {
        title: 'Modern Frontend Engineering',
        slug: 'modern-frontend-engineering',
        description: 'Làm chủ React 19, Next.js 15, TypeScript nâng cao và tối ưu Core Web Vitals.',
        authorIndex: 1,
    },
    {
        title: 'Laravel Enterprise Architecture',
        slug: 'laravel-enterprise-architecture',
        description: 'Xây dựng hệ thống Laravel quy mô lớn với Clean Architecture, Queues, Redis và Octane.',
        authorIndex: 0,
    },
    {
        title: 'NestJS High-Performance Microservices',
        slug: 'nestjs-high-performance-microservices',
        description: 'Kiến trúc Microservices, RabbitMQ, Clean Architecture và Distributed Caching với NestJS.',
        authorIndex: 0,
    },
    {
        title: 'Production DevOps & Cloud Engineering',
        slug: 'production-devops-cloud-engineering',
        description: 'Tự động hóa CI/CD, Infrastructure as Code, Monitoring và Hardening hệ thống máy chủ.',
        authorIndex: 0,
    },
];

const LEGACY_POSTS = [
    {
        title: 'K8s Basic: Giới thiệu về Kubernetes',
        slug: 'k8s-basic-intro',
        excerpt: 'Kubernetes là gì? Tại sao chúng ta lại cần nó? Cùng tìm hiểu trong bài viết này.',
        content: `
# K8s Basic: Giới thiệu về Kubernetes

Kubernetes (K8s) là một nền tảng mã nguồn mở, có khả năng mở rộng để quản lý các ứng dụng được đóng gói (containerized applications).

## 1. Đặt vấn đề / Thực trạng
Tại sao chúng ta cần Kubernetes? Khi số lượng container tăng từ hàng chục lên hàng nghìn, việc quản lý thủ công là bất khả thi.

## 2. Bản chất kỹ thuật & Kiến trúc giải pháp
Kubernetes được Google giới thiệu vào năm 2014, dựa trên kinh nghiệm vận hành hệ thống Borg của họ.

## 3. Cấu hình & Triển khai thực tế
- **Control Plane**: Quản lý toàn bộ cluster.
- **Nodes**: Nơi chạy các ứng dụng.
- **Pods**: Đơn vị nhỏ nhất trong Kubernetes.

## 4. Best Practices & Lưu ý khi lên Production
Thiết lập resource requests và limits chuẩn xác cho mọi pod.

## 5. Tổng kết
Kubernetes là tiêu chuẩn vàng của container orchestration.
        `,
        readTime: 5,
        views: 3200,
        authorIndex: 0,
        categorySlug: 'kubernetes',
        seriesIndex: 0,
        thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60',
    },
    {
        title: 'K8s Basic: Kubernetes Services',
        slug: 'k8s-basic-kubernetes-services-7ymJXKZa4kq',
        excerpt: 'Tìm hiểu về Kubernetes Service, các loại Service và cách thức hoạt động của chúng trong hệ Cluster.',
        content: `
# K8s Basic: Kubernetes Services

Trong Kubernetes, Service là một phương thức trừu tượng để hiển thị một ứng dụng chạy trên một tập hợp các Pods dưới dạng tài nguyên mạng.

## 1. Đặt vấn đề / Thực trạng
Pods trong Kubernetes có vòng đời tạm thời. Khi một Pod chết, nó sẽ được thay thế bởi một Pod mới với IP khác.

## 2. Bản chất kỹ thuật & Kiến trúc giải pháp
Service giải quyết vấn đề này bằng cách cung cấp một IP tĩnh và tên DNS duy nhất cho tập hợp các Pods.

## 3. Cấu hình & Triển khai thực tế
Các loại Service chính: ClusterIP, NodePort, LoadBalancer và ExternalName.

## 4. Best Practices & Lưu ý khi lên Production
Sử dụng Ingress Controller thay vì mở tràn lan NodePort.

## 5. Tổng kết
Service là cầu nối mạng không thể thiếu trong Kubernetes.
        `,
        readTime: 7,
        views: 2900,
        authorIndex: 0,
        categorySlug: 'kubernetes',
        seriesIndex: 0,
        thumbnail: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=60',
    },
    {
        title: 'K8s Basic: Kubernetes Deployments',
        slug: 'k8s-basic-deployments',
        excerpt: 'Quản lý việc triển khai ứng dụng, cập nhật phiên bản và rollback một cách dễ dàng với Kubernetes Deployments.',
        content: `
# K8s Basic: Kubernetes Deployments

Deployment cung cấp các bản cập nhật khai báo (declarative updates) cho Pods và ReplicaSets.

## 1. Đặt vấn đề / Thực trạng
Triển khai ứng dụng không gián đoạn (Zero-downtime Rollout) là yêu cầu sống còn.

## 2. Bản chất kỹ thuật & Kiến trúc giải pháp
Deployment Controller quản lý việc chuyển đổi dần dần giữa các ReplicaSet cũ và mới qua RollingUpdate.

## 3. Cấu hình & Triển khai thực tế
Khai báo maxSurge và maxUnavailable trong Deployment spec.

## 4. Best Practices & Lưu ý khi lên Production
Luôn cấu hình readinessProbe và livenessProbe đầy đủ.

## 5. Tổng kết
Deployment là công cụ cơ bản nhất để chạy stateless workload trên K8s.
        `,
        readTime: 6,
        views: 3100,
        authorIndex: 0,
        categorySlug: 'kubernetes',
        seriesIndex: 0,
        thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60',
    },
];

async function main() {
    console.log('--- BẮT ĐẦU SEED DỮ LIỆU TECH BLOG TỪ VIBLO ---');

    // 1. Seed Authors
    const authors = [];
    for (const a of AUTHORS) {
        const author = await prisma.author.upsert({
            where: { username: a.username },
            update: { name: a.name, avatar: a.avatar, bio: a.bio },
            create: { name: a.name, username: a.username, avatar: a.avatar, bio: a.bio },
        });
        authors.push(author);
    }
    console.log(`✓ Đã seed ${authors.length} tác giả.`);

    // 2. Seed Categories
    const categoriesMap = new Map();
    for (const c of CATEGORIES) {
        const category = await prisma.category.upsert({
            where: { slug: c.slug },
            update: { name: c.name },
            create: { name: c.name, slug: c.slug },
        });
        categoriesMap.set(c.slug, category);
    }
    console.log(`✓ Đã seed ${categoriesMap.size} chuyên mục.`);

    // 3. Seed Series
    const seriesList = [];
    for (const s of SERIES) {
        const author = authors[s.authorIndex % authors.length];
        const item = await prisma.series.upsert({
            where: { slug: s.slug },
            update: {
                title: s.title,
                description: s.description,
                authorId: author.id,
            },
            create: {
                title: s.title,
                slug: s.slug,
                description: s.description,
                authorId: author.id,
            },
        });
        seriesList.push(item);
    }
    console.log(`✓ Đã seed ${seriesList.length} Series bài viết.`);

    // 4. Gom tất cả bài viết lại
    const allPostsToSeed = [
        ...LEGACY_POSTS,
        ...FRONTEND_POSTS,
        ...LARAVEL_POSTS,
        ...NESTJS_POSTS,
        ...DEVOPS_POSTS,
    ];

    console.log(`Tổng số bài viết chuẩn bị seed: ${allPostsToSeed.length} bài.`);

    let count = 0;
    for (const p of allPostsToSeed) {
        try {
            const author = authors[p.authorIndex % authors.length];
            const category = categoriesMap.get(p.categorySlug) || categoriesMap.get('backend');
            const series = p.seriesIndex !== undefined ? seriesList[p.seriesIndex % seriesList.length] : null;

            const normalizedPostSlug = normalizeSlug(p.slug || p.title);

            await prisma.post.upsert({
                where: { slug: normalizedPostSlug },
                update: {
                    title: p.title,
                    excerpt: p.excerpt,
                    content: p.content.trim(),
                    readTime: p.readTime || 8,
                    views: p.views || 2500,
                    bookmarks: (p as any).likes || 120,
                    comments: (p as any).comments || 15,
                    authorId: author.id,
                    categoryId: category.id,
                    seriesId: series?.id || null,
                    thumbnail: p.thumbnail || 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60',
                },
                create: {
                    title: p.title,
                    slug: normalizedPostSlug,
                    excerpt: p.excerpt,
                    content: p.content.trim(),
                    readTime: p.readTime || 8,
                    views: p.views || 2500,
                    bookmarks: (p as any).likes || 120,
                    comments: (p as any).comments || 15,
                    authorId: author.id,
                    categoryId: category.id,
                    seriesId: series?.id || null,
                    thumbnail: p.thumbnail || 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60',
                },
            });
            count++;
            console.log(`[${count}/${allPostsToSeed.length}] Đã seed: ${p.title}`);
        } catch (postError) {
            console.error(`Lỗi seed bài "${p.title}":`, postError);
        }
    }

    console.log(`\n🎉 HOÀN TẤT SEED TOÀN BỘ ${count} BÀI VIẾT TECH CHUYÊN SÂU!`);
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
