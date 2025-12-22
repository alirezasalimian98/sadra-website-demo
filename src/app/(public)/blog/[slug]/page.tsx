import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { notFound } from "next/navigation";
import {
  getPostBySlug,
  getFeaturedImageUrl,
  getPostCategories,
  getAuthorName,
  formatPersianDate,
  calculateReadingTime,
  getPosts,
  type WordPressPost,
} from "@/lib/wordpress";
import { getSamplePostBySlug, SAMPLE_POSTS_FULL } from "@/lib/sampleBlogData";

// Toggle this to switch between sample data and WordPress API
// Set to false when your WordPress API is ready
const USE_SAMPLE_DATA = true;

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for static generation (optional, but recommended)
export async function generateStaticParams() {
  if (USE_SAMPLE_DATA) {
    return SAMPLE_POSTS_FULL.map((post) => ({
      slug: post.slug,
    }));
  }

  const { posts } = await getPosts({ perPage: 100 });

  return posts.map((post: WordPressPost) => ({
    slug: post.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;

  if (USE_SAMPLE_DATA) {
    const post = getSamplePostBySlug(slug);

    if (!post) {
      return {
        title: "مقاله یافت نشد",
      };
    }

    return {
      title: `${post.title} | وبلاگ صدرا افزار`,
      description: post.excerpt.substring(0, 160),
    };
  }

  const { slug: wpSlug } = await params;
  const wpPost = await getPostBySlug(wpSlug);

  if (!wpPost) {
    return {
      title: "مقاله یافت نشد",
    };
  }

  return {
    title: `${wpPost.title.rendered} | وبلاگ صدرا افزار`,
    description: wpPost.excerpt.rendered
      .replace(/<[^>]*>/g, "")
      .substring(0, 160),
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  // Use sample data or WordPress API based on flag
  if (USE_SAMPLE_DATA) {
    const samplePost = getSamplePostBySlug(slug);

    if (!samplePost) {
      notFound();
    }

    return (
      <main className="flex flex-col" dir="rtl">
        {/* Hero Section */}
        <section className="relative flex w-full items-center justify-center bg-gradient-to-b from-primary-50 to-background-50 py-12 md:py-16">
          <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-6 text-grey-600 font-noora text-sm">
              <Link
                href="/"
                className="hover:text-primary-main transition-colors"
              >
                خانه
              </Link>
              <Icon icon="hugeicons:arrow-left-01" className="w-4 h-4" />
              <Link
                href="/blog"
                className="hover:text-primary-main transition-colors"
              >
                وبلاگ
              </Link>
              <Icon icon="hugeicons:arrow-left-01" className="w-4 h-4" />
              <span className="text-grey-900">{samplePost.title}</span>
            </div>

            {/* Post Header */}
            <div className="flex flex-col gap-6">
              {/* Category Badge */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-4 py-2 bg-[#FDF2E6] border-[0.5px] border-[#FAD8B3] rounded-lg font-noora text-sm font-medium text-secondary-main">
                  {samplePost.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-noora text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-grey-900">
                {samplePost.title}
              </h1>

              {/* Meta Information */}
              <div className="flex items-center gap-6 text-grey-600 flex-wrap">
                <div className="flex items-center gap-2">
                  <Icon icon="hugeicons:user" className="w-5 h-5" />
                  <span className="font-noora text-sm">
                    {samplePost.author}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon icon="hugeicons:calendar-03" className="w-5 h-5" />
                  <span className="font-noora text-sm">{samplePost.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon icon="hugeicons:clock-03" className="w-5 h-5" />
                  <span className="font-noora text-sm">
                    {samplePost.readingTime} دقیقه مطالعه
                  </span>
                </div>
              </div>

              {/* Tags */}
              {samplePost.tags && samplePost.tags.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <Icon
                    icon="hugeicons:tag-01"
                    className="w-5 h-5 text-grey-500"
                  />
                  {samplePost.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-grey-100 border border-grey-300 rounded-lg font-noora text-xs font-medium text-grey-700 hover:bg-grey-200 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Featured Image */}
        {/* Featured Image */}
        <section className="flex w-full items-center justify-center bg-background-50 py-8">
          <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src={samplePost.thumbnail}
                alt={samplePost.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* Post Content */}
        <section className="flex w-full items-center justify-center bg-background-50 py-12">
          <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[900px] px-2 sm:px-4 md:px-6 lg:px-8">
            {/* Content Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-grey-100 p-6 md:p-10">
              <article
                className="prose prose-lg max-w-none font-noora text-grey-800 leading-relaxed
                  prose-headings:font-noora prose-headings:font-bold prose-headings:text-grey-900 prose-headings:text-right
                  prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pb-3 prose-h2:border-b prose-h2:border-grey-200
                  prose-h3:text-2xl prose-h3:mt-10 prose-h3:mb-4
                  prose-h4:text-xl prose-h4:mt-8 prose-h4:mb-3
                  prose-p:text-right prose-p:my-6 prose-p:leading-[2] prose-p:text-base
                  prose-a:text-primary-main prose-a:font-medium prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-grey-900 prose-strong:font-bold
                  prose-ul:text-right prose-ul:my-6 prose-ul:list-disc prose-ul:pr-8 prose-ul:space-y-2
                  prose-ol:text-right prose-ol:my-6 prose-ol:list-decimal prose-ol:pr-8 prose-ol:space-y-2
                  prose-li:my-2 prose-li:leading-[2]
                  prose-blockquote:border-r-4 prose-blockquote:border-primary-main prose-blockquote:pr-6 prose-blockquote:py-4 prose-blockquote:my-8 prose-blockquote:bg-primary-50 prose-blockquote:rounded-lg prose-blockquote:text-grey-700 prose-blockquote:not-italic prose-blockquote:shadow-sm
                  prose-code:text-secondary-main prose-code:bg-grey-100 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:font-mono prose-code:text-sm prose-code:before:content-[''] prose-code:after:content-['']
                  prose-pre:bg-grey-900 prose-pre:text-grey-100 prose-pre:p-6 prose-pre:rounded-xl prose-pre:overflow-x-auto prose-pre:shadow-md
                  prose-img:rounded-xl prose-img:my-8 prose-img:w-full prose-img:shadow-md
                  prose-hr:my-12 prose-hr:border-grey-200
                  prose-table:w-full prose-table:my-8 prose-table:border prose-table:border-grey-200 prose-table:rounded-lg prose-table:overflow-hidden
                  prose-th:text-right prose-th:bg-grey-100 prose-th:p-4 prose-th:font-semibold
                  prose-td:text-right prose-td:p-4 prose-td:border prose-td:border-grey-200
                "
                dangerouslySetInnerHTML={{ __html: samplePost.content }}
              />
            </div>

            {/* Share & Tags Section */}
            {samplePost.tags && samplePost.tags.length > 0 && (
              <div className="mt-8 p-6 bg-grey-50 rounded-xl border border-grey-200">
                <div className="flex items-start gap-4">
                  <Icon
                    icon="hugeicons:tag-01"
                    className="w-6 h-6 text-grey-500 mt-1"
                  />
                  <div className="flex-1">
                    <h3 className="font-noora text-sm font-semibold text-grey-700 mb-3">
                      برچسب‌ها:
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      {samplePost.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-white border border-grey-300 rounded-lg font-noora text-xs font-medium text-grey-700 hover:bg-primary-50 hover:border-primary-main hover:text-primary-main transition-all cursor-pointer"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Back to Blog Button */}
        <section className="flex w-full items-center justify-center bg-background-50 pb-12">
          <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[900px] px-2 sm:px-4 md:px-6 lg:px-8">
            <Link href="/blog">
              <button className="flex items-center justify-center gap-2 px-6 py-3 border-[1.5px] border-primary-800 rounded-xl font-noora text-sm font-medium text-primary-800 transition-all duration-300 hover:bg-primary-800 hover:text-white hover:scale-105">
                <Icon icon="hugeicons:arrow-right-01" className="w-5 h-5" />
                بازگشت به وبلاگ
              </button>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  // WordPress API mode
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const featuredImage = getFeaturedImageUrl(post);
  const categories = getPostCategories(post);
  const author = getAuthorName(post);
  const date = formatPersianDate(post.date);
  const readingTime = calculateReadingTime(post.content.rendered);

  return (
    <main className="flex flex-col" dir="rtl">
      {/* Hero Section */}
      <section className="relative flex w-full items-center justify-center bg-gradient-to-b from-primary-50 to-background-50 py-12 md:py-16">
        <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-grey-600 font-noora text-sm">
            <Link
              href="/"
              className="hover:text-primary-main transition-colors"
            >
              خانه
            </Link>
            <Icon icon="hugeicons:arrow-left-01" className="w-4 h-4" />
            <Link
              href="/blog"
              className="hover:text-primary-main transition-colors"
            >
              وبلاگ
            </Link>
            <Icon icon="hugeicons:arrow-left-01" className="w-4 h-4" />
            <span className="text-grey-900">{post.title.rendered}</span>
          </div>

          {/* Post Header */}
          <div className="flex flex-col gap-6">
            {/* Categories */}
            {categories.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                {categories.map((category, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-[#FDF2E6] border-[0.5px] border-[#FAD8B3] rounded-lg font-noora text-sm font-medium text-secondary-main"
                  >
                    {category}
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="font-noora text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-grey-900">
              {post.title.rendered}
            </h1>

            {/* Meta Information */}
            <div className="flex items-center gap-6 text-grey-600 flex-wrap">
              <div className="flex items-center gap-2">
                <Icon icon="hugeicons:user" className="w-5 h-5" />
                <span className="font-noora text-sm">{author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon="hugeicons:calendar-03" className="w-5 h-5" />
                <span className="font-noora text-sm">{date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon="hugeicons:clock-03" className="w-5 h-5" />
                <span className="font-noora text-sm">
                  {readingTime} دقیقه مطالعه
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {featuredImage && featuredImage !== "/images/blog-placeholder.jpg" && (
        <section className="flex w-full items-center justify-center bg-background-50 py-8">
          <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden">
              <Image
                src={featuredImage}
                alt={post.title.rendered}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>
      )}

      {/* Post Content */}
      <section className="flex w-full items-center justify-center bg-background-50 py-12">
        <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[900px] px-2 sm:px-4 md:px-6 lg:px-8">
          <article
            className="prose prose-lg max-w-none font-noora text-grey-800 leading-relaxed
              prose-headings:font-noora prose-headings:font-bold prose-headings:text-grey-900 prose-headings:text-right
              prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
              prose-h3:text-2xl prose-h3:mt-10 prose-h3:mb-4
              prose-h4:text-xl prose-h4:mt-8 prose-h4:mb-3
              prose-p:text-right prose-p:my-6 prose-p:leading-[2]
              prose-a:text-primary-main prose-a:no-underline hover:prose-a:underline
              prose-strong:text-grey-900 prose-strong:font-bold
              prose-ul:text-right prose-ul:my-6 prose-ul:list-disc prose-ul:pr-8
              prose-ol:text-right prose-ol:my-6 prose-ol:list-decimal prose-ol:pr-8
              prose-li:my-2 prose-li:leading-[2]
              prose-blockquote:border-r-4 prose-blockquote:border-primary-main prose-blockquote:pr-6 prose-blockquote:py-2 prose-blockquote:bg-primary-50 prose-blockquote:rounded-lg prose-blockquote:text-grey-700 prose-blockquote:not-italic
              prose-code:text-secondary-main prose-code:bg-grey-100 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:font-mono prose-code:text-sm prose-code:before:content-[''] prose-code:after:content-['']
              prose-pre:bg-grey-900 prose-pre:text-grey-100 prose-pre:p-6 prose-pre:rounded-xl prose-pre:overflow-x-auto
              prose-img:rounded-xl prose-img:my-8 prose-img:w-full
              prose-hr:my-12 prose-hr:border-grey-200
              prose-table:w-full prose-table:my-8
              prose-th:text-right prose-th:bg-grey-100 prose-th:p-4
              prose-td:text-right prose-td:p-4 prose-td:border prose-td:border-grey-200
            "
            dangerouslySetInnerHTML={{ __html: post.content.rendered }}
          />
        </div>
      </section>

      {/* Back to Blog Button */}
      <section className="flex w-full items-center justify-center bg-background-50 pb-12">
        <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[900px] px-2 sm:px-4 md:px-6 lg:px-8">
          <Link href="/blog">
            <button className="flex items-center justify-center gap-2 px-6 py-3 border-[1.5px] border-primary-800 rounded-xl font-noora text-sm font-medium text-primary-800 transition-all duration-300 hover:bg-primary-800 hover:text-white hover:scale-105">
              <Icon icon="hugeicons:arrow-right-01" className="w-5 h-5" />
              بازگشت به وبلاگ
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
