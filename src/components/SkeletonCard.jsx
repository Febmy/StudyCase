const SkeletonCard = () => {
    return (
      <div className="bg-white rounded-lg overflow-hidden shadow-sm">
        {/* Image Skeleton */}
        <div className="skeleton h-64 w-full"></div>
        
        {/* Content Skeleton */}
        <div className="p-4 space-y-3">
          {/* Title */}
          <div className="skeleton h-4 w-3/4"></div>
          
          {/* Description */}
          <div className="space-y-2">
            <div className="skeleton h-3 w-full"></div>
            <div className="skeleton h-3 w-2/3"></div>
          </div>
          
          {/* Rating */}
          <div className="skeleton h-4 w-24"></div>
          
          {/* Price */}
          <div className="skeleton h-6 w-20"></div>
          
          {/* Button */}
          <div className="skeleton h-10 w-full rounded-md"></div>
        </div>
      </div>
    );
  };
  
  // Component untuk menampilkan multiple skeleton cards
  export const SkeletonGrid = ({ count = 12 }) => {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(count)].map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  };
  
  export default SkeletonCard;