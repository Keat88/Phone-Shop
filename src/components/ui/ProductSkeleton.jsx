const ProductSkeleton = () => (
  <div
    className="flex flex-col bg-surface border border-line rounded-2xl p-4 animate-pulse"
    aria-hidden="true"
  >
    <div className="w-full aspect-[4/3] mb-4 rounded-xl bg-elevated" />
    <div className="h-3 w-16 bg-elevated rounded mb-2" />
    <div className="h-4 w-3/4 bg-elevated rounded mb-2" />
    <div className="h-3 w-24 bg-elevated rounded mb-3" />
    <div className="h-5 w-20 bg-elevated rounded mb-4" />
    <div className="h-9 w-full bg-elevated rounded-xl" />
  </div>
);

export default ProductSkeleton;
