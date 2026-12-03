import { NextRequest, NextResponse } from 'next/server';
import { fetchNestRelatedPosts } from '@/lib/nestjs-posts';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;
        const limitParam = request.nextUrl.searchParams.get('limit');
        const limit = limitParam ? Math.min(20, Math.max(1, Number(limitParam) || 5)) : 5;
        const posts = await fetchNestRelatedPosts(slug, limit);
        return NextResponse.json(posts);
    } catch (error) {
        console.error('Error fetching related posts:', error);
        return NextResponse.json([], { status: 200 });
    }
}

