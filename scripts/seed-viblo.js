/**
 * seed-viblo.js
 * Script seed 40 bài viết tech chuyên sâu từ Viblo vào SQLite
 * Sử dụng better-sqlite3 trực tiếp (không qua Prisma adapter)
 */

const Database = require('better-sqlite3');
const path = require('path');

const frontendPosts = require('./data/frontend.js');
const laravelPosts  = require('./data/laravel.js');
const nestjsPosts   = require('./data/nestjs.js');
const devopsPosts   = require('./data/devops.js');

const DB_PATH = path.join(__dirname, '..', 'prisma', 'dev.db');
const db = new Database(DB_PATH);

// ─── Helper ───────────────────────────────────────────────────────────────────
function normalizeSlug(slug) {
  if (!slug) return '';
  return slug.toString().toLowerCase().trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-').replace(/-+/g, '-')
    .replace(/^-+/, '').replace(/-+$/, '');
}

// ─── Authors ──────────────────────────────────────────────────────────────────
const AUTHORS_TO_SEED = [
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

const upsertAuthor = db.prepare(`
  INSERT INTO Author (name, username, avatar, bio)
  VALUES (@name, @username, @avatar, @bio)
  ON CONFLICT(username) DO UPDATE SET
    name   = excluded.name,
    avatar = excluded.avatar,
    bio    = excluded.bio
`);

const getAuthorByUsername = db.prepare('SELECT id FROM Author WHERE username = ?');

console.log('\n--- BẮT ĐẦU SEED DỮ LIỆU TECH BLOG TỪ VIBLO ---\n');

const authors = {};
for (const a of AUTHORS_TO_SEED) {
  upsertAuthor.run(a);
  const row = getAuthorByUsername.get(a.username);
  authors[a.username] = row.id;
}
console.log(`✓ Đã upsert ${Object.keys(authors).length} tác giả.`);
console.log('  IDs:', JSON.stringify(authors));

// ─── Categories ───────────────────────────────────────────────────────────────
const CATEGORIES_TO_SEED = [
  { name: 'DevOps',      slug: 'devops' },
  { name: 'Backend',     slug: 'backend' },
  { name: 'Kubernetes',  slug: 'kubernetes' },
  { name: 'Frontend',    slug: 'frontend' },
  { name: 'Cloud',       slug: 'cloud' },
];

const upsertCategory = db.prepare(`
  INSERT INTO Category (name, slug)
  VALUES (@name, @slug)
  ON CONFLICT(slug) DO UPDATE SET name = excluded.name
`);
const getCategoryBySlug = db.prepare('SELECT id FROM Category WHERE slug = ?');

const categories = {};
for (const c of CATEGORIES_TO_SEED) {
  upsertCategory.run(c);
  const row = getCategoryBySlug.get(c.slug);
  categories[c.slug] = row.id;
}
console.log(`✓ Đã upsert ${Object.keys(categories).length} chuyên mục.`);

// ─── Series ───────────────────────────────────────────────────────────────────
const SERIES_TO_SEED = [
  {
    title:       'Modern Frontend Engineering',
    slug:        'modern-frontend-engineering',
    description: 'Làm chủ React 19, Next.js 15, TypeScript nâng cao và tối ưu Core Web Vitals.',
    authorUsername: 'alice_dev',
  },
  {
    title:       'Laravel Enterprise Architecture',
    slug:        'laravel-enterprise-architecture',
    description: 'Xây dựng hệ thống Laravel quy mô lớn với Clean Architecture, Queues, Redis và Octane.',
    authorUsername: 'thangtd90',
  },
  {
    title:       'NestJS High-Performance Microservices',
    slug:        'nestjs-high-performance-microservices',
    description: 'Kiến trúc Microservices, RabbitMQ, Clean Architecture và Distributed Caching với NestJS.',
    authorUsername: 'thangtd90',
  },
  {
    title:       'Production DevOps & Cloud Engineering',
    slug:        'production-devops-cloud-engineering',
    description: 'Tự động hóa CI/CD, Infrastructure as Code, Monitoring và Hardening hệ thống máy chủ.',
    authorUsername: 'thangtd90',
  },
];

const upsertSeries = db.prepare(`
  INSERT INTO Series (title, slug, description, authorId, createdAt, updatedAt)
  VALUES (@title, @slug, @description, @authorId, @createdAt, @updatedAt)
  ON CONFLICT(slug) DO UPDATE SET
    title       = excluded.title,
    description = excluded.description,
    authorId    = excluded.authorId,
    updatedAt   = excluded.updatedAt
`);
const getSeriesBySlug = db.prepare('SELECT id FROM Series WHERE slug = ?');

const seriesMap = {};
const now = new Date().toISOString();

for (const s of SERIES_TO_SEED) {
  const authorId = authors[s.authorUsername];
  upsertSeries.run({
    title:       s.title,
    slug:        s.slug,
    description: s.description,
    authorId,
    createdAt:   now,
    updatedAt:   now,
  });
  const row = getSeriesBySlug.get(s.slug);
  seriesMap[s.slug] = row.id;
}
console.log(`✓ Đã upsert ${Object.keys(seriesMap).length} Series bài viết.`);
console.log('  IDs:', JSON.stringify(seriesMap));

// ─── Posts ────────────────────────────────────────────────────────────────────
const upsertPost = db.prepare(`
  INSERT INTO Post (title, slug, excerpt, content, thumbnail, readTime, views, comments, bookmarks, authorId, categoryId, seriesId, publishedAt, createdAt, updatedAt)
  VALUES (@title, @slug, @excerpt, @content, @thumbnail, @readTime, @views, @comments, @bookmarks, @authorId, @categoryId, @seriesId, @publishedAt, @createdAt, @updatedAt)
  ON CONFLICT(slug) DO UPDATE SET
    title      = excluded.title,
    excerpt    = excluded.excerpt,
    content    = excluded.content,
    thumbnail  = excluded.thumbnail,
    readTime   = excluded.readTime,
    views      = excluded.views,
    comments   = excluded.comments,
    bookmarks  = excluded.bookmarks,
    authorId   = excluded.authorId,
    categoryId = excluded.categoryId,
    seriesId   = excluded.seriesId,
    updatedAt  = excluded.updatedAt
`);

// Collect all 40 posts
const allPosts = [
  ...frontendPosts.map(p => ({ ...p, _group: 'frontend' })),
  ...laravelPosts.map(p  => ({ ...p, _group: 'laravel' })),
  ...nestjsPosts.map(p   => ({ ...p, _group: 'nestjs' })),
  ...devopsPosts.map(p   => ({ ...p, _group: 'devops' })),
];

console.log(`\nTổng số bài viết chuẩn bị seed: ${allPosts.length} bài.\n`);

let successCount = 0;
let errorCount = 0;

const seedAllPosts = db.transaction(() => {
  for (const p of allPosts) {
    try {
      const slug      = normalizeSlug(p.slug || p.title);
      const authorId  = authors[p.authorUsername] || authors['thangtd90'];
      const catId     = categories[p.categorySlug] || categories['backend'];
      const seriesId  = p.seriesSlug ? (seriesMap[p.seriesSlug] || null) : null;
      const content   = Array.isArray(p.content) ? p.content.join('\n') : p.content;

      upsertPost.run({
        title:       p.title,
        slug,
        excerpt:     p.excerpt || '',
        content:     content.trim(),
        thumbnail:   p.thumbnail || 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60',
        readTime:    p.readTime  || 8,
        views:       p.views    || 2500,
        comments:    p.comments || 15,
        bookmarks:   p.likes    || 120,
        authorId,
        categoryId:  catId,
        seriesId,
        publishedAt: now,
        createdAt:   now,
        updatedAt:   now,
      });

      successCount++;
      console.log(`  [${successCount}/${allPosts.length}] ✓ ${p.title.substring(0, 60)}...`);
    } catch (err) {
      errorCount++;
      console.error(`  [ERR] "${p.title}": ${err.message}`);
    }
  }
});

seedAllPosts();

// ─── Summary ──────────────────────────────────────────────────────────────────
const totalPosts = db.prepare('SELECT COUNT(*) as c FROM Post').get().c;
console.log(`\n${'='.repeat(60)}`);
console.log(`🎉 HOÀN TẤT SEED!`);
console.log(`   Đã seed thành công : ${successCount} bài`);
console.log(`   Lỗi                : ${errorCount} bài`);
console.log(`   Tổng bài trong DB  : ${totalPosts} bài`);
console.log('='.repeat(60));

db.close();

