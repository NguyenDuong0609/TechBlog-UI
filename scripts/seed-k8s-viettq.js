/**
 * seed-k8s-viettq.js
 * Script seed tác giả Trịnh Quốc Việt (@viettq)
 * Series: "Chinh phục Kubernetes từ số 0" và 10 bài viết chuyên sâu
 */

const Database = require('better-sqlite3');
const path = require('path');

const viettqPosts = require('./data/k8s-viettq.js');

const DB_PATH = path.join(__dirname, '..', 'prisma', 'dev.db');
const db = new Database(DB_PATH);

function normalizeSlug(slug) {
  if (!slug) return '';
  return slug.toString().toLowerCase().trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-').replace(/-+/g, '-')
    .replace(/^-+/, '').replace(/-+$/, '');
}

console.log('\n--- BẮT ĐẦU SEED SERIES KUBERNETES CỦA TÁC GIẢ TRỊNH QUỐC VIỆT ---\n');

// 1. Upsert Author Trịnh Quốc Việt
const authorData = {
  name: 'Trịnh Quốc Việt',
  username: 'viettq',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TrinhQuocViet',
  bio: 'Senior DevOps / Cloud Solutions Architect tại Viblo. Chuyên sâu về Kubernetes, Terraform, Prometheus, CI/CD và kiến trúc Microservices phân tán.',
};

const upsertAuthor = db.prepare(`
  INSERT INTO Author (name, username, avatar, bio)
  VALUES (@name, @username, @avatar, @bio)
  ON CONFLICT(username) DO UPDATE SET
    name   = excluded.name,
    avatar = excluded.avatar,
    bio    = excluded.bio
`);
upsertAuthor.run(authorData);

const authorRow = db.prepare('SELECT id FROM Author WHERE username = ?').get(authorData.username);
const authorId = authorRow.id;
console.log(`✓ Đã tạo/cập nhật tác giả: ${authorData.name} (@${authorData.username}) [ID: ${authorId}]`);

// 2. Ensure Category 'kubernetes'
const k8sCategory = db.prepare('SELECT id FROM Category WHERE slug = ?').get('kubernetes');
const categoryId = k8sCategory ? k8sCategory.id : 3;
console.log(`✓ Chuyên mục Kubernetes [ID: ${categoryId}]`);

// 3. Upsert Series: Chinh phục Kubernetes từ số 0
const now = new Date().toISOString();
const seriesData = {
  title: 'Chinh phục Kubernetes từ số 0',
  slug: 'chinh-phuc-kubernetes-tu-so-0',
  description: 'Lộ trình thực chiến toàn diện từ kiến trúc cơ bản, cài đặt cluster với kubeadm, lưu trữ PV/PVC, mạng Ingress, bảo mật RBAC đến giám sát Prometheus và GitOps của tác giả Trịnh Quốc Việt.',
  authorId: authorId,
  createdAt: now,
  updatedAt: now,
};

const upsertSeries = db.prepare(`
  INSERT INTO Series (title, slug, description, authorId, createdAt, updatedAt)
  VALUES (@title, @slug, @description, @authorId, @createdAt, @updatedAt)
  ON CONFLICT(slug) DO UPDATE SET
    title       = excluded.title,
    description = excluded.description,
    authorId    = excluded.authorId,
    updatedAt   = excluded.updatedAt
`);
upsertSeries.run(seriesData);

const seriesRow = db.prepare('SELECT id FROM Series WHERE slug = ?').get(seriesData.slug);
const seriesId = seriesRow.id;
console.log(`✓ Đã tạo/cập nhật Series: "${seriesData.title}" [ID: ${seriesId}]`);

// 4. Seed 10 Posts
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

let count = 0;
const seedTransaction = db.transaction(() => {
  for (const p of viettqPosts) {
    const slug = normalizeSlug(p.slug || p.title);
    const content = Array.isArray(p.content) ? p.content.join('\n') : p.content;

    upsertPost.run({
      title: p.title,
      slug: slug,
      excerpt: p.excerpt || '',
      content: content.trim(),
      thumbnail: p.thumbnail || 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=60',
      readTime: p.readTime || 10,
      views: p.views || 7000,
      comments: p.comments || 35,
      bookmarks: p.likes || 350,
      authorId: authorId,
      categoryId: categoryId,
      seriesId: seriesId,
      publishedAt: now,
      createdAt: now,
      updatedAt: now,
    });
    count++;
    console.log(`  [${count}/${viettqPosts.length}] ✓ ${p.title}`);
  }
});

seedTransaction();

// 5. Verification
const totalK8sPosts = db.prepare('SELECT COUNT(*) as c FROM Post WHERE categoryId = ?').get(categoryId).c;
const totalSeriesPosts = db.prepare('SELECT COUNT(*) as c FROM Post WHERE seriesId = ?').get(seriesId).c;
const totalAllPosts = db.prepare('SELECT COUNT(*) as c FROM Post').get().c;
const totalAllSeries = db.prepare('SELECT COUNT(*) as c FROM Series').get().c;

console.log(`\n============================================================`);
console.log(`🎉 HOÀN THÀNH SEED SERIES KUBERNETES CỦA TRỊNH QUỐC VIỆT!`);
console.log(`   Tác giả          : Trịnh Quốc Việt (@${authorData.username})`);
console.log(`   Series           : ${seriesData.title} (${totalSeriesPosts} bài)`);
console.log(`   Tổng Series blog : ${totalAllSeries} Series`);
console.log(`   Tổng bài K8s     : ${totalK8sPosts} bài`);
console.log(`   Tổng toàn blog   : ${totalAllPosts} bài`);
console.log(`============================================================\n`);

db.close();

