import { Star } from "lucide-react";

const Rating = ({ value, reviews, size = "sm" }) => {
  const starClass = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`Rated ${value} out of 5 stars`}
    >
      <div className="flex text-amber-400" aria-hidden="true">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`${starClass} ${
              i < value ? "fill-current" : "fill-current text-line"
            }`}
            strokeWidth={0}
          />
        ))}
      </div>
      {reviews !== undefined && (
        <span className="text-[11px] text-muted">({reviews})</span>
      )}
    </div>
  );
};

export default Rating;
