"use client";

import { cn } from "@/lib/cn";

interface ModalShellProps {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  accent?: "gold" | "blue" | "orange";
}

const accentMap = {
  gold: "from-amber-400 to-orange-500",
  blue: "from-sky-400 to-indigo-500",
  orange: "from-orange-400 to-red-500",
};

/**
 * 统一弹窗外壳
 */
export function ModalShell({
  open,
  title,
  children,
  onClose,
  accent = "gold",
}: ModalShellProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-sm overflow-hidden rounded-3xl bg-gradient-to-b from-white via-orange-50 to-amber-50 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/60">
        <div
          className={cn(
            "px-4 py-3 text-center text-lg font-bold text-white shadow-md",
            accentMap[accent]
          )}
        >
          {title}
        </div>
        <div className="px-5 py-6 text-center text-gray-700">{children}</div>
        <div className="px-5 pb-5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-12 w-full rounded-2xl border border-orange-200 bg-white/90 text-base font-semibold text-orange-700 shadow-sm transition active:scale-[0.98]"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
}
