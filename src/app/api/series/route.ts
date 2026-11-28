import { NextResponse } from 'next/server';
import { fetchNestSeries } from '@/lib/nestjs-posts';

export async function GET() {
    try {
        const seriesList = await fetchNestSeries(50);
        return NextResponse.json(seriesList);
    } catch (error: unknown) {
        console.error('[API_SERIES_GET] Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
