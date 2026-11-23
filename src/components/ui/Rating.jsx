import { Star } from "lucide-react";

const Rating = ({ value, reviews, size = "sm" }) => {
  const starClass = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`Rated ${value} out of 5 stars`}
    >
      <div className="flex" aria-hidden="true">
        {[...Array(5)].map((_, i) => {
          const fill = Math.max(0, Math.min(1, value - i));
          return (
            <span key={i} className={`relative inline-block ${starClass}`}>
              <Star className={`${starClass} fill-current text-line`} strokeWidth={0} />
              {fill > 0 && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fill * 100}%` }}
                >
                  <Star className={`${starClass} fill-current text-amber-400`} strokeWidth={0} />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {reviews !== undefined && (
        <span className="text-[11px] text-muted">({reviews})</span>
      )}
    </div>
  );
};

export default Rating;
