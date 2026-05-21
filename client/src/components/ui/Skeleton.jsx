const Skeleton = ({ className = '', variant = 'text', width, height }) => {
  const variants = {
    text: 'h-4 rounded bg-gray-200 animate-pulse',
    circular: 'rounded-full bg-gray-200 animate-pulse',
    rectangular: 'rounded-lg bg-gray-200 animate-pulse',
  };

  const style = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      className={`${variants[variant]} ${className}`}
      style={style}
    />
  );
};

// Pre-built skeleton components
export const ProductCardSkeleton = () => (
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
    <Skeleton variant="rectangular" className="h-52" />
    <div className="p-5 space-y-3">
      <Skeleton variant="text" className="w-1/4" />
      <Skeleton variant="text" className="w-3/4" />
      <Skeleton variant="text" className="w-full" />
      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <Skeleton variant="text" className="w-16" />
        <Skeleton variant="rectangular" className="w-20 h-10 rounded-full" />
      </div>
    </div>
  </div>
);

export const GridSkeleton = ({ count = 6 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

export default Skeleton;
