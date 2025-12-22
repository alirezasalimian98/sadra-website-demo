"use client";

import React, { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import VideoCard from "./VideoCard";
import VideoModal from "./VideoModal";

// Sample video data
interface Video {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  createdAt: Date;
}

const SAMPLE_VIDEOS: Video[] = [
  {
    id: "1",
    title: "معرفی کامل سیستم مدیریت انبار صدرا افزار",
    category: "مدیریت انبار",
    duration: "12:20",
    thumbnail: "/images/video-placeholder.jpg",
    videoUrl: "/videos/sample.mp4",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    title: "آموزش نصب و راه‌اندازی نرم‌افزار حسابداری",
    category: "حسابداری",
    duration: "08:45",
    thumbnail: "/images/video-placeholder.jpg",
    videoUrl: "/videos/sample.mp4",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "3",
    title: "مدیریت فاکتور فروش و صدور اسناد مالی",
    category: "فروش",
    duration: "15:30",
    thumbnail: "/images/video-placeholder.jpg",
    videoUrl: "/videos/sample.mp4",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "4",
    title: "راهنمای جامع سیستم منابع انسانی",
    category: "منابع انسانی",
    duration: "18:15",
    thumbnail: "/images/video-placeholder.jpg",
    videoUrl: "/videos/sample.mp4",
    createdAt: new Date("2024-01-08"),
  },
  {
    id: "5",
    title: "ثبت و پیگیری سفارشات مشتریان",
    category: "فروش",
    duration: "10:50",
    thumbnail: "/images/video-placeholder.jpg",
    videoUrl: "/videos/sample.mp4",
    createdAt: new Date("2024-01-12"),
  },
  {
    id: "6",
    title: "گزارش‌گیری پیشرفته از سیستم حسابداری",
    category: "حسابداری",
    duration: "14:25",
    thumbnail: "/images/video-placeholder.jpg",
    videoUrl: "/videos/sample.mp4",
    createdAt: new Date("2024-01-18"),
  },
  {
    id: "7",
    title: "مدیریت موجودی و انبارگردانی",
    category: "مدیریت انبار",
    duration: "11:40",
    thumbnail: "/images/video-placeholder.jpg",
    videoUrl: "/videos/sample.mp4",
    createdAt: new Date("2024-01-05"),
  },
  {
    id: "8",
    title: "ثبت حضور و غیاب و محاسبه حقوق",
    category: "منابع انسانی",
    duration: "16:20",
    thumbnail: "/images/video-placeholder.jpg",
    videoUrl: "/videos/sample.mp4",
    createdAt: new Date("2024-01-22"),
  },
  {
    id: "9",
    title: "پیکربندی سیستم برای کسب‌وکار شما",
    category: "تنظیمات",
    duration: "13:55",
    thumbnail: "/images/video-placeholder.jpg",
    videoUrl: "/videos/sample.mp4",
    createdAt: new Date("2024-01-14"),
  },
];

const CATEGORIES = [
  "همه دسته‌بندی‌ها",
  "مدیریت انبار",
  "حسابداری",
  "فروش",
  "منابع انسانی",
  "تنظیمات",
];

const SORT_OPTIONS = [
  { value: "newest", label: "جدیدترین" },
  { value: "oldest", label: "قدیمی‌ترین" },
  { value: "popular", label: "محبوب‌ترین" },
];

export default function VideosContent() {
  const [selectedCategory, setSelectedCategory] = useState("همه دسته‌بندی‌ها");
  const [selectedSort, setSelectedSort] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const categoryRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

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

  // Filter videos based on category
  const filteredVideos = SAMPLE_VIDEOS.filter(
    (video) =>
      selectedCategory === "همه دسته‌بندی‌ها" ||
      video.category === selectedCategory
  );

  // Sort videos
  const sortedVideos = [...filteredVideos].sort((a, b) => {
    if (selectedSort === "newest") {
      return b.createdAt.getTime() - a.createdAt.getTime();
    } else if (selectedSort === "oldest") {
      return a.createdAt.getTime() - b.createdAt.getTime();
    }
    return 0; // popular - you can implement your own logic
  });

  // Get visible videos
  const visibleVideos = sortedVideos.slice(0, visibleCount);
  const hasMore = visibleCount < sortedVideos.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  // Trigger transition when sort or category changes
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
    <>
      <section className="flex w-full items-center justify-center bg-background-50 py-12">
        <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
          {/* Header with filters */}
          <div className="flex flex-col gap-8 mb-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              {/* Filters */}
              <div className="flex flex-wrap items-center gap-5">
                {/* Category Dropdown */}
                <div className="relative" ref={categoryRef}>
                  <button
                    onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                    className="flex items-center justify-between w-[216px] h-12 px-2 bg-background-100 border border-grey-600 rounded-[10px] font-noora text-sm text-grey-600 transition-all hover:border-grey-700"
                  >
                    <span>{selectedCategory}</span>
                    <Icon
                      icon="hugeicons:arrow-down-01"
                      className={cn(
                        "w-6 h-6 text-grey-700 transition-transform duration-300",
                        isCategoryOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isCategoryOpen && (
                    <div className="absolute top-full left-0 mt-2 w-[216px] bg-white border border-grey-200 rounded-lg shadow-lg z-10 overflow-hidden">
                      {CATEGORIES.map((category) => (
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
              </div>

              {/* Title */}
              <h4 className="font-noora text-xl font-semibold leading-8 text-right text-grey-900">
                ویدئو‌های جامع
              </h4>
            </div>
          </div>

          {/* Videos Grid */}
          <div
            className={cn(
              "grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-x-6 gap-y-12 mb-12 transition-opacity duration-300",
              isTransitioning ? "opacity-0" : "opacity-100"
            )}
          >
            {visibleVideos.map((video, index) => (
              <div
                key={video.id}
                className="animate-fade-in"
                style={{
                  animationDelay: `${index * 50}ms`,
                  animationFillMode: "both",
                }}
              >
                <VideoCard {...video} onClick={() => setSelectedVideo(video)} />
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
                مشاهده ویدیوهای بیشتر
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <VideoModal
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
          videoUrl={selectedVideo.videoUrl}
          title={selectedVideo.title}
        />
      )}
    </>
  );
}
