import { NextResponse } from 'next/server';
import { fetchNestSidebarData } from '@/lib/nestjs-posts';

export async function GET() {
    try {
        const data = await fetchNestSidebarData();
        return NextResponse.json(data);
    } catch (error: unknown) {
        console.error('[API_SIDEBAR_GET] Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

