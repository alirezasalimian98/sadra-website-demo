"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  videoUrl?: string;
  onClick: () => void;
}

export default function VideoCard({
  title,
  category,
  duration,
  thumbnail,
  onClick,
}: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="flex flex-col gap-6 cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Video Thumbnail */}
      <div className="flex flex-col gap-3">
        {/* Image Container */}
        <div className="relative w-full aspect-[456/240] bg-grey-200 rounded-xl overflow-hidden">
          {thumbnail && thumbnail !== "/images/video-placeholder.jpg" ? (
            <Image src={thumbnail} alt={title} fill className="object-cover" />
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-grey-100 to-grey-200">
              <Icon
                icon="hugeicons:video-01"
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

          {/* Play Button */}
          <div
            className={cn(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300",
              isHovered ? "opacity-100" : "opacity-0"
            )}
          >
            <div className="relative w-16 h-16">
              <Icon
                icon="icon-park-solid:play"
                className="w-16 h-16 text-secondary-main drop-shadow-[0_0_4px_rgba(0,0,0,0.32)]"
              />
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="flex items-center justify-between">
          {/* Duration Label */}
          <div className="flex items-center justify-center px-2 py-1.5 bg-grey-100 border-[0.5px] border-grey-200 rounded-lg">
            <span className="font-noora text-xs font-medium leading-4 text-grey-600">
              {duration}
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

      {/* Video Title */}
      <h4 className="font-noora text-xl font-semibold leading-8 text-right text-grey-900">
        {title}
      </h4>
    </div>
  );
}
