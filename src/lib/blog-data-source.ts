export type BlogDataSource = "sqlite" | "nestjs";

function getConfiguredBlogDataSource(): BlogDataSource {
    const source = process.env.BLOG_DATA_SOURCE?.trim().toLowerCase() || "sqlite";

    if (source === "sqlite" || source === "nestjs") {
        return source;
    }

    throw new Error(
        `Invalid BLOG_DATA_SOURCE "${source}". Expected "sqlite" or "nestjs".`
    );
}

export const BLOG_DATA_SOURCE = getConfiguredBlogDataSource();
