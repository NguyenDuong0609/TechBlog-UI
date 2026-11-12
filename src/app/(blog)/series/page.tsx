import SeriesPageClient from '@/components/pages/series-page';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Series Bài Viết | ND Tech Blog',
    description: 'Tổng hợp các series bài viết chuyên sâu về Frontend, Backend, DevOps, Kubernetes và Cloud Native.',
};

export default function SeriesPage() {
    return <SeriesPageClient />;
}

