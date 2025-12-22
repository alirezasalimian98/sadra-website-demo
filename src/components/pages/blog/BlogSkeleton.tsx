import { Skeleton } from "@/components/ui/skeleton";

export function BlogCardSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      {/* Image Skeleton */}
      <div className="flex flex-col gap-3">
        <Skeleton className="w-full aspect-[456/240] bg-grey-200 rounded-xl" />
        
        {/* Labels Skeleton */}
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-20 bg-grey-100 rounded-lg" />
          <Skeleton className="h-8 w-24 bg-grey-100 rounded-lg" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="flex flex-col gap-3">
        <Skeleton className="h-8 w-full bg-grey-100" />
        <Skeleton className="h-8 w-4/5 bg-grey-100" />
        <Skeleton className="h-4 w-full bg-grey-100 mt-2" />
        <Skeleton className="h-4 w-3/4 bg-grey-100" />
        
        {/* Meta Skeleton */}
        <div className="flex items-center justify-end gap-4 mt-2">
          <Skeleton className="h-4 w-20 bg-grey-100" />
          <Skeleton className="h-4 w-24 bg-grey-100" />
        </div>
      </div>
    </div>
  );
}

export function BlogContentSkeleton() {
  return (
    <section className="flex w-full items-center justify-center bg-background-50 py-12">
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
        {/* Header with filters skeleton */}
        <div className="flex flex-col gap-8 mb-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            {/* Filters Skeleton */}
            <div className="flex flex-wrap items-center gap-5">
              <Skeleton className="w-[216px] h-12 bg-grey-100 rounded-[10px]" />
              <Skeleton className="w-[216px] h-12 bg-grey-100 rounded-[10px]" />
              <Skeleton className="w-full lg:w-[280px] h-12 bg-grey-100 rounded-[10px]" />
            </div>
            
            {/* Title Skeleton */}
            <Skeleton className="h-8 w-40 bg-grey-100" />
          </div>
        </div>

        {/* Blog Posts Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-x-6 gap-y-12 mb-12">
          {[...Array(6)].map((_, index) => (
            <BlogCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

