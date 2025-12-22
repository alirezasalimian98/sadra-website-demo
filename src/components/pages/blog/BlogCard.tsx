"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: number;
  thumbnail: string;
  author?: string;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  category,
  date,
  readingTime,
  thumbnail,
  author = "نویسنده",
}: BlogCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link href={`/blog/${slug}`}>
      <div
        className="flex flex-col gap-6 cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Blog Thumbnail */}
        <div className="flex flex-col gap-3">
          {/* Image Container */}
          <div className="relative w-full aspect-[456/240] bg-grey-200 rounded-xl overflow-hidden">
            {thumbnail && thumbnail !== "/images/blog-placeholder.jpg" ? (
              <Image
                src={thumbnail}
                alt={title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-grey-100 to-grey-200">
                <Icon
                  icon="hugeicons:book-02"
                  className="w-20 h-20 text-grey-400"
                />
              </div>
            )}

            {/* Blur Overlay */}
            <div
              className={cn(
                "absolute inset-0 bg-[rgba(217,217,217,0.08)] backdrop-blur-[2px] transition-opacity duration-300",
                isHovered ? "opacity-100" : "opacity-0"
              )}
            />

            {/* Read Icon */}
            <div
              className={cn(
                "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300",
                isHovered ? "opacity-100" : "opacity-0"
              )}
            >
              <div className="relative w-16 h-16">
                <Icon
                  icon="hugeicons:book-open-01"
                  className="w-16 h-16 text-secondary-main drop-shadow-[0_0_4px_rgba(0,0,0,0.32)]"
                />
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="flex items-center justify-between">
            {/* Reading Time Label */}
            <div className="flex items-center justify-center gap-1 px-2 py-1.5 bg-grey-100 border-[0.5px] border-grey-200 rounded-lg">
              <Icon
                icon="hugeicons:clock-03"
                className="w-3.5 h-3.5 text-grey-600"
              />
              <span className="font-noora text-xs font-medium leading-4 text-grey-600">
                {readingTime} دقیقه
              </span>
            </div>

            {/* Category Label */}
            <div className="flex items-center justify-center px-2 py-1.5 bg-[#FDF2E6] border-[0.5px] border-[#FAD8B3] rounded-lg">
              <span className="font-noora text-xs font-medium leading-4 text-secondary-main">
                {category}
              </span>
            </div>
          </div>
        </div>

        {/* Blog Content */}
        <div className="flex flex-col gap-3">
          {/* Blog Title */}
          <h4 className="font-noora text-xl font-semibold leading-8 text-right text-grey-900 line-clamp-2">
            {title}
          </h4>

          {/* Blog Excerpt */}
          <p className="font-noora text-sm font-normal leading-6 text-right text-grey-600 line-clamp-2">
            {excerpt}
          </p>

          {/* Blog Meta */}
          <div className="flex items-center justify-end gap-4 text-grey-500">
            <div className="flex items-center gap-1.5">
              <span className="font-noora text-xs">{date}</span>
              <Icon icon="hugeicons:calendar-03" className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-noora text-xs">{author}</span>
              <Icon icon="hugeicons:user" className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

