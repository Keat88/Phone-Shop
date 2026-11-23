import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import useFocusTrap from "../../hooks/useFocusTrap";

const Drawer = ({ open, onClose, title, children, footer, side = "right" }) => {
  const panelRef = useRef(null);
  useFocusTrap(panelRef, open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const sideClasses =
    side === "right"
      ? `right-0 ${open ? "translate-x-0" : "translate-x-full"}`
      : `left-0 ${open ? "translate-x-0" : "-translate-x-full"}`;

  return (
    <div
      className={`fixed inset-0 z-[100] ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
      inert={!open ? true : undefined}
    >
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={`absolute top-0 h-full w-full max-w-md bg-surface shadow-lift flex flex-col transition-transform duration-300 ease-out focus:outline-none ${sideClasses}`}
      >
        <header className="flex items-center justify-between px-6 py-4 border-b border-line">
          <h2 className="text-base font-bold text-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="p-2 rounded-full text-muted hover:text-ink hover:bg-elevated transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>
        {footer && <footer className="border-t border-line px-6 py-4">{footer}</footer>}
      </aside>
    </div>
  );
};

export default Drawer;
