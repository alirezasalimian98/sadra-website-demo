import { Skeleton } from "@/components/ui/skeleton";

export function CustomSkeleton() {
  return (
    <div className="flex justify-start  gap-4">
      <Skeleton className="h-[84px] w-[84px] rounded-full bg-grey-100" />
      <div className="flex flex-col space-y-5 mt-2 ">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-3.5 w-[343px] bg-grey-100" />
          <Skeleton className="h-3.5 w-[253px] bg-grey-100" />
          <Skeleton className="h-3.5 w-[167px] bg-grey-100" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-[42px] w-[138px] bg-grey-100 rounded-[10px]" />
          <Skeleton className="h-[42px] w-[138px] bg-grey-100 rounded-[10px]" />
        </div>
      </div>
    </div>
  );
}
