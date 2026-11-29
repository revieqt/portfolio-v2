"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { blogs } from "@/src/constants/blogs";
import { formatDate } from "@/src/utils/date";

export default function BlogsSection() {
  const publishedBlogs = blogs
    .filter((blog) => blog.published)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );

  const featuredBlog = publishedBlogs.find((blog) => blog.featured);
  const regularBlogs = publishedBlogs
    .filter((blog) => blog.id !== featuredBlog?.id)
    .slice(0, 3);

  return (
    <section id="blog" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              My Thoughts & Insights
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Latest Articles
            </h2>

            <p className="mt-3 max-w-xl text-muted-foreground">
              Sharing what I learn, build, and discover along my development
              journey.
            </p>
          </div>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3"
          >
            View all articles
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Featured Article */}
        {featuredBlog && (
          <Link
            href={`/blogs/${featuredBlog.slug}`}
            className="group mb-12 grid overflow-hidden rounded-2xl border bg-card md:grid-cols-2"
          >
            <div className="relative aspect-video overflow-hidden md:aspect-auto">
              <Image
                src={featuredBlog.thumbnail}
                alt={featuredBlog.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10">
              <span className="mb-4 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Featured Article
              </span>

              <h3 className="text-2xl font-bold transition group-hover:text-primary sm:text-3xl">
                {featuredBlog.title}
              </h3>

              <p className="mt-4 leading-relaxed text-muted-foreground">
                {featuredBlog.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-2">
                  <CalendarDays size={14} />
                  {formatDate(featuredBlog.createdAt)}
                </span>

                {featuredBlog.readingTime && (
                  <span className="flex items-center gap-2">
                    <Clock3 size={14} />
                    {featuredBlog.readingTime} min read
                  </span>
                )}
              </div>

              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Read article
                <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        )}

        {/* Recent Articles */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {regularBlogs.map((blog) => (
            <Link
              key={blog.id}
              href={`/blogs/${blog.slug}`}
              className="group overflow-hidden rounded-2xl border bg-card transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={blog.thumbnail}
                  alt={blog.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-6">
                <div className="mb-4 flex flex-wrap gap-2">
                  {blog.tags?.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-secondary px-3 py-1 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-lg font-bold transition group-hover:text-primary">
                  {blog.title}
                </h3>

                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {blog.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    {formatDate(blog.createdAt)}
                  </span>

                  {blog.readingTime && (
                    <span>{blog.readingTime} min read</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}