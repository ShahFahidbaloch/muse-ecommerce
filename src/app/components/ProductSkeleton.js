export default function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Image skeleton */}
      <div className="bg-gray-200 w-full aspect-[3/4] mb-4 rounded"></div>
      
      {/* Text skeletons */}
      <div className="space-y-2">
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
      </div>
    </div>
  );
}
