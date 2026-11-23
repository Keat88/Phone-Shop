import { CheckCircle2, Info, X } from "lucide-react";
import { useStore } from "../../context/store-context";

const Toasts = () => {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      className="fixed bottom-5 right-5 z-[120] flex flex-col gap-2 max-w-[calc(100vw-2.5rem)]"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="flex items-center gap-3 bg-ink text-page text-sm font-medium pl-4 pr-2 py-3 rounded-xl shadow-lift animate-toast-in"
        >
          {t.type === "info" ? (
            <Info className="w-4 h-4 text-sky-400 flex-shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          )}
          <span className="line-clamp-2">{t.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss notification"
            className="p-1.5 rounded-full text-page/60 hover:text-page transition-colors cursor-pointer flex-shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toasts;
