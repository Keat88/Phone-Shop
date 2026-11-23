import { useState } from "react";
import { Smartphone } from "lucide-react";

const SmartImage = ({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
  fetchPriority,
  ...rest
}) => {
  const [status, setStatus] = useState("loading");
  const [prevSrc, setPrevSrc] = useState(src);

  if (src !== prevSrc) {
    setPrevSrc(src);
    setStatus("loading");
  }

  return (
    <div className={`relative overflow-hidden bg-elevated ${className}`} {...rest}>
      {status === "loading" && (
        <div className="absolute inset-0 animate-pulse bg-line/50" aria-hidden="true" />
      )}
      {status === "error" ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted"
          role="img"
          aria-label={alt}
        >
          <Smartphone className="w-8 h-8" strokeWidth={1.5} aria-hidden="true" />
          <span className="text-[10px] font-bold uppercase tracking-widest">
            Mobile<span className="text-accent">X</span>
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`w-full h-full object-cover transition-all duration-500 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      )}
    </div>
  );
};

export default SmartImage;
