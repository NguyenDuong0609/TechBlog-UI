import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const seriesList = await prisma.series.findMany({
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        username: true,
                        avatar: true,
                    },
                },
                posts: {
                    select: {
                        id: true,
                        title: true,
                        slug: true,
                        views: true,
                        readTime: true,
                    },
                    orderBy: {
                        publishedAt: 'asc',
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        const formattedSeries = seriesList.map((s) => {
            const postCount = s.posts.length;
            const totalViews = s.posts.reduce((sum, p) => sum + (p.views || 0), 0);
            const totalReadTime = s.posts.reduce((sum, p) => sum + (p.readTime || 0), 0);

            return {
                id: s.id.toString(),
                title: s.title,
                slug: s.slug,
                description: s.description,
                createdAt: s.createdAt.toISOString(),
                updatedAt: s.updatedAt.toISOString(),
                author: s.author,
                postCount,
                totalViews,
                totalReadTime,
                posts: s.posts.map((p) => ({
                    id: p.id.toString(),
                    title: p.title,
                    slug: p.slug,
                })),
            };
        });

        return NextResponse.json(formattedSeries);
    } catch (error: any) {
        console.error('[API_SERIES_GET] Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

