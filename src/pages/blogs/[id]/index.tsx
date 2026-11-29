import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";

import { blogs } from "@/src/constants/blogs";
import BlogContent from "@/src/components/blogs/BlogContent";
import type { Blog } from "@/src/types/blog";
import { formatDate } from "@/src/utils/date";

export const getStaticPaths = (() => ({
  paths: blogs
    .filter((blog) => blog.published)
    .map((blog) => ({
      params: { id: blog.slug },
    })),
  fallback: false,
})) satisfies GetStaticPaths;

export const getStaticProps = (async ({ params }) => {
  const id = params?.id;

  if (typeof id !== "string") {
    return { notFound: true };
  }

  const blog = blogs.find((item) => item.slug === id && item.published);

  if (!blog) {
    return { notFound: true };
  }

  return { props: { blog } };
}) satisfies GetStaticProps<{ blog: Blog }>;

export default function BlogDetailPage({
  blog,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>{blog.title} | Blog</title>
        {blog.excerpt && (
          <meta name="description" content={blog.excerpt} />
        )}
      </Head>

      <main className="w-full flex-1 py-12 sm:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <Link
            href="/blogs"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            Back to articles
          </Link>

          <header>
            <div className="mb-5 flex flex-wrap gap-2">
              {blog.tags?.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary px-3 py-1 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
              {blog.title}
            </h1>

            {blog.excerpt && (
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {blog.excerpt}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-5 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CalendarDays size={16} />
                {formatDate(blog.createdAt)}
              </span>

              {blog.readingTime && (
                <span className="flex items-center gap-2">
                  <Clock3 size={16} />
                  {blog.readingTime} min read
                </span>
              )}
            </div>
          </header>

          <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl">
            <Image
              src={blog.thumbnail}
              alt={blog.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>

          <div className="mt-12">
            <BlogContent content={blog.content} />
          </div>

          <footer className="mt-16 border-t pt-8">
            <p className="text-sm text-muted-foreground">
              Last updated: {formatDate(blog.updatedAt)}
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}