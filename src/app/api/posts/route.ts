import { NextRequest, NextResponse } from 'next/server';
import { fetchNestPosts } from '@/lib/nestjs-posts';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const limit = Number(searchParams.get('limit')) || 100;
        const offset = Number(searchParams.get('offset')) || 0;
        const sortParam = searchParams.get('sort') as 'newest' | 'oldest' | 'popular' | 'trending' | null;
        const tag = searchParams.get('tag') || undefined;
        const search = searchParams.get('search') || undefined;
        const categoryId = searchParams.get('categoryId') || undefined;

        const { items } = await fetchNestPosts({
            limit,
            offset,
            sort: sortParam ?? undefined,
            tag,
            search,
            categoryId,
        });

        return NextResponse.json(items);
    } catch (error: unknown) {
        console.error('[API_POSTS_GET] Full Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
