"use client";

import React, { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import BlogCard from "./BlogCard";
import {
  getPosts,
  getCategories,
  getFeaturedImageUrl,
  getPostCategories,
  getAuthorName,
  formatPersianDate,
  stripHtml,
  calculateReadingTime,
  type WordPressPost,
  type WordPressCategory,
} from "@/lib/wordpress";
import { SAMPLE_POSTS_FULL } from "@/lib/sampleBlogData";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags?: string[];
  date: string;
  readingTime: number;
  thumbnail: string;
  author: string;
  rawDate: Date;
}

// Convert sample posts to BlogPost format
const SAMPLE_POSTS: BlogPost[] = SAMPLE_POSTS_FULL.map((post) => ({
  id: post.id,
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  tags: post.tags,
  date: post.date,
  readingTime: post.readingTime,
  thumbnail: post.thumbnail,
  author: post.author,
  rawDate: post.rawDate,
}));

const SAMPLE_CATEGORIES = [
  "همه دسته‌بندی‌ها",
  "مدیریت انبار",
  "حسابداری",
  "فروش",
  "منابع انسانی",
];

const SORT_OPTIONS = [
  { value: "newest", label: "جدیدترین" },
  { value: "oldest", label: "قدیمی‌ترین" },
  { value: "popular", label: "محبوب‌ترین" },
];

// Toggle this to switch between sample data and WordPress API
// Set to false when your WordPress API is ready
const USE_SAMPLE_DATA = true;

export default function BlogContent() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<string[]>(["همه دسته‌بندی‌ها"]);
  const [selectedCategory, setSelectedCategory] = useState("همه دسته‌بندی‌ها");
  const [selectedSort, setSelectedSort] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [totalPosts, setTotalPosts] = useState(0);

  const categoryRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);
  const searchTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  // Fetch categories on mount
  useEffect(() => {
    async function fetchCategories() {
      if (USE_SAMPLE_DATA) {
        setCategories(SAMPLE_CATEGORIES);
      } else {
        const wpCategories = await getCategories();
        const categoryNames = wpCategories.map(
          (cat: WordPressCategory) => cat.name
        );
        setCategories(["همه دسته‌بندی‌ها", ...categoryNames]);
      }
    }
    fetchCategories();
  }, []);

  // Fetch posts when filters change
  useEffect(() => {
    async function fetchPosts() {
      setIsLoading(true);
      setIsTransitioning(true);

      if (USE_SAMPLE_DATA) {
        // Use sample data
        let filteredPosts = [...SAMPLE_POSTS];

        // Filter by category
        if (selectedCategory !== "همه دسته‌بندی‌ها") {
          filteredPosts = filteredPosts.filter(
            (post) => post.category === selectedCategory
          );
        }

        // Filter by search query
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          filteredPosts = filteredPosts.filter(
            (post) =>
              post.title.toLowerCase().includes(query) ||
              post.excerpt.toLowerCase().includes(query)
          );
        }

        setPosts(filteredPosts);
        setTotalPosts(filteredPosts.length);
        setIsLoading(false);
        setTimeout(() => setIsTransitioning(false), 50);
      } else {
        // Use WordPress API
        // Get category ID if a specific category is selected
        let categoryId = undefined;
        if (selectedCategory !== "همه دسته‌بندی‌ها") {
          const wpCategories = await getCategories();
          const category = wpCategories.find(
            (cat: WordPressCategory) => cat.name === selectedCategory
          );
          categoryId = category?.id.toString();
        }

        const { posts: wpPosts, total } = await getPosts({
          page: 1,
          perPage: 50, // Fetch more for client-side sorting and filtering
          categories: categoryId,
          search: searchQuery || undefined,
          orderby: "date",
          order: "desc",
        });

        // Transform WordPress posts to our format
        const transformedPosts: BlogPost[] = wpPosts.map(
          (post: WordPressPost) => ({
            id: post.id,
            slug: post.slug,
            title: post.title.rendered,
            excerpt: stripHtml(post.excerpt.rendered),
            category: getPostCategories(post)[0] || "عمومی",
            date: formatPersianDate(post.date),
            readingTime: calculateReadingTime(post.content.rendered),
            thumbnail: getFeaturedImageUrl(post),
            author: getAuthorName(post),
            rawDate: new Date(post.date),
          })
        );

        setPosts(transformedPosts);
        setTotalPosts(total);
        setIsLoading(false);
        setTimeout(() => setIsTransitioning(false), 50);
      }
    }

    fetchPosts();
  }, [selectedCategory, searchQuery]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target as Node)
      ) {
        setIsCategoryOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle search with debounce
  const handleSearch = (value: string) => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      setSearchQuery(value);
      setVisibleCount(6);
    }, 500);
  };

  // Sort posts
  const sortedPosts = [...posts].sort((a, b) => {
    if (selectedSort === "newest") {
      return b.rawDate.getTime() - a.rawDate.getTime();
    } else if (selectedSort === "oldest") {
      return a.rawDate.getTime() - b.rawDate.getTime();
    }
    return 0; // popular - you can implement your own logic
  });

  // Get visible posts
  const visiblePosts = sortedPosts.slice(0, visibleCount);
  const hasMore = visibleCount < sortedPosts.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const handleSortChange = (value: string) => {
    setIsTransitioning(true);
    setSelectedSort(value);
    setIsSortOpen(false);
    setTimeout(() => setIsTransitioning(false), 50);
  };

  const handleCategoryChange = (category: string) => {
    setIsTransitioning(true);
    setSelectedCategory(category);
    setIsCategoryOpen(false);
    setVisibleCount(6);
    setTimeout(() => setIsTransitioning(false), 50);
  };

  return (
    <section className="flex w-full items-center justify-center bg-background-50 py-12">
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
        {/* Header with filters and search */}
        <div className="flex flex-col gap-8 mb-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-5">
              {/* Category Dropdown */}
              <div className="relative" ref={categoryRef}>
                <button
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="flex items-center justify-between w-[216px] h-12 px-2 bg-background-100 border border-grey-600 rounded-[10px] font-noora text-sm text-grey-600 transition-all hover:border-grey-700"
                >
                  <span className="truncate">{selectedCategory}</span>
                  <Icon
                    icon="hugeicons:arrow-down-01"
                    className={cn(
                      "w-6 h-6 text-grey-700 transition-transform duration-300 shrink-0",
                      isCategoryOpen && "rotate-180"
                    )}
                  />
                </button>
                {isCategoryOpen && (
                  <div className="absolute top-full left-0 mt-2 w-[216px] bg-white border border-grey-200 rounded-lg shadow-lg z-10 overflow-hidden max-h-[300px] overflow-y-auto">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => handleCategoryChange(category)}
                        className={cn(
                          "w-full px-4 py-3 text-right font-noora text-sm transition-colors",
                          selectedCategory === category
                            ? "bg-primary-50 text-primary-main"
                            : "text-grey-700 hover:bg-grey-50"
                        )}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="relative" ref={sortRef}>
                <button
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="flex items-center justify-between w-[216px] h-12 px-2 bg-background-100 border border-grey-600 rounded-[10px] font-noora text-sm text-grey-600 transition-all hover:border-grey-700"
                >
                  <span>
                    {
                      SORT_OPTIONS.find((opt) => opt.value === selectedSort)
                        ?.label
                    }
                  </span>
                  <Icon
                    icon="hugeicons:arrow-down-01"
                    className={cn(
                      "w-6 h-6 text-grey-700 transition-transform duration-300",
                      isSortOpen && "rotate-180"
                    )}
                  />
                </button>
                {isSortOpen && (
                  <div className="absolute top-full left-0 mt-2 w-[216px] bg-white border border-grey-200 rounded-lg shadow-lg z-10 overflow-hidden">
                    {SORT_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleSortChange(option.value)}
                        className={cn(
                          "w-full px-4 py-3 text-right font-noora text-sm transition-colors",
                          selectedSort === option.value
                            ? "bg-primary-50 text-primary-main"
                            : "text-grey-700 hover:bg-grey-50"
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Box */}
              <div className="relative w-full lg:w-[280px]">
                <input
                  type="text"
                  placeholder="جستجو در مقالات..."
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full h-12 px-4 pr-10 bg-background-100 border border-grey-600 rounded-[10px] font-noora text-sm text-grey-700 placeholder:text-grey-500 transition-all focus:outline-none focus:border-primary-main focus:ring-2 focus:ring-primary-100"
                  dir="rtl"
                />
                <Icon
                  icon="hugeicons:search-01"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-grey-500"
                />
              </div>
            </div>

            {/* Title */}
            <h4 className="font-noora text-xl font-semibold leading-8 text-right text-grey-900">
              مقالات وبلاگ ({totalPosts})
            </h4>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-x-6 gap-y-12 mb-12">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <div className="w-full aspect-[456/240] bg-grey-200 rounded-xl animate-pulse" />
                  <div className="flex items-center justify-between">
                    <div className="h-8 w-20 bg-grey-100 rounded-lg animate-pulse" />
                    <div className="h-8 w-24 bg-grey-100 rounded-lg animate-pulse" />
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="h-8 w-full bg-grey-100 animate-pulse" />
                  <div className="h-8 w-4/5 bg-grey-100 animate-pulse" />
                  <div className="h-4 w-full bg-grey-100 mt-2 animate-pulse" />
                  <div className="h-4 w-3/4 bg-grey-100 animate-pulse" />
                  <div className="flex items-center justify-end gap-4 mt-2">
                    <div className="h-4 w-20 bg-grey-100 animate-pulse" />
                    <div className="h-4 w-24 bg-grey-100 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          // Empty State
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-4">
              <Icon
                icon="hugeicons:search-remove"
                className="w-16 h-16 text-grey-400"
              />
              <p className="font-noora text-lg text-grey-600">
                مقاله‌ای یافت نشد
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Blog Posts Grid */}
            <div
              className={cn(
                "grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-x-6 gap-y-12 mb-12 transition-opacity duration-300",
                isTransitioning ? "opacity-0" : "opacity-100"
              )}
            >
              {visiblePosts.map((post, index) => (
                <div
                  key={post.id}
                  className="animate-fade-in"
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animationFillMode: "both",
                  }}
                >
                  <BlogCard {...post} />
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="flex items-center justify-center">
                <button
                  onClick={handleLoadMore}
                  className="flex items-center justify-center px-4 py-3 border-[1.5px] border-primary-800 rounded-xl font-noora text-sm font-medium text-primary-800 transition-all duration-300 hover:bg-primary-800 hover:text-white hover:scale-105"
                >
                  مشاهده مقالات بیشتر
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
