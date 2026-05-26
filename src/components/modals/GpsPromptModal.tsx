"use client";

import { ModalShell } from "@/components/modals/ModalShell";

interface GpsPromptModalProps {
  open: boolean;
  onClose: () => void;
  onRequestGps: () => void;
}

/**
 * GPS 未授权提示弹窗
 */
export function GpsPromptModal({
  open,
  onClose,
  onRequestGps,
}: GpsPromptModalProps) {
  return (
    <ModalShell
      open={open}
      title="需要定位授权"
      onClose={onClose}
      accent="orange"
    >
      <p className="text-sm leading-relaxed">
        开启定位可提升中奖倍率。若拒绝授权，仅可获得安慰奖。
      </p>
      <button
        type="button"
        onClick={onRequestGps}
        className="mt-4 min-h-12 w-full rounded-xl bg-orange-500 text-base font-medium text-white"
      >
        重新授权定位
      </button>
    </ModalShell>
  );
}
