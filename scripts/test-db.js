const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');

const adapter = new PrismaBetterSqlite3({ url: './prisma/dev.db' });
const prisma = new PrismaClient({ adapter });

async function check() {
  const categories = await prisma.category.findMany();
  console.log('Categories count:', categories.length);
  await prisma.$disconnect();
}
check();

