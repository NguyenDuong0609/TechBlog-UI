import { useQuery } from '@tanstack/react-query';
import { ApiClient } from '@/lib/api-client';
import { Article } from '@/types/article';
import type { SidebarData } from '@/lib/nestjs-posts';
import type { SeriesItem } from '@/components/series/SeriesCard';

export const usePosts = () => {
    return useQuery({
        queryKey: ['posts'],
        queryFn: () => ApiClient.get<Article[]>('/posts'),
    });
};

export const usePost = (slug: string) => {
    return useQuery({
        queryKey: ['post', slug],
        queryFn: () => ApiClient.get<Article>(`/posts/${slug}`),
        enabled: !!slug,
    });
};

export const useRelatedPosts = (slug: string, limit = 5) => {
    return useQuery({
        queryKey: ['related-posts', slug, limit],
        queryFn: () => ApiClient.get<Article[]>(`/posts/${encodeURIComponent(slug)}/related?limit=${limit}`),
        enabled: !!slug,
    });
};

export const useCategoryPosts = (slug: string) => {
    return useQuery({
        queryKey: ['category-posts', slug],
        queryFn: () => ApiClient.get<Article[]>(`/categories/${slug}/posts`),
        enabled: !!slug,
    });
};

export const useAuthorPosts = (slug: string) => {
    return useQuery({
        queryKey: ['author-posts', slug],
        queryFn: () => ApiClient.get<Article[]>(`/authors/${slug}/posts`),
        enabled: !!slug,
    });
};

export const useSidebarData = () => {
    return useQuery({
        queryKey: ['sidebar-data'],
        queryFn: () => ApiClient.get<SidebarData>('/sidebar'),
    });
};

export const useSeriesList = () => {
    return useQuery({
        queryKey: ['series-list'],
        queryFn: () => ApiClient.get<SeriesItem[]>('/series'),
    });
};
