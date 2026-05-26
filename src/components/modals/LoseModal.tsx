"use client";

import { ModalShell } from "@/components/modals/ModalShell";
import type { ModalPayload } from "@/types/game";

interface LoseModalProps {
  open: boolean;
  payload: ModalPayload;
  onClose: () => void;
}

/**
 * 未中奖鼓励弹窗
 */
export function LoseModal({ open, payload, onClose }: LoseModalProps) {
  return (
    <ModalShell open={open} title="再接再厉" onClose={onClose} accent="blue">
      <p className="text-lg">很遗憾，本次未中奖</p>
      <p className="mt-3 text-sm text-gray-600">
        {payload.message ?? "继续扫码闯关，大奖离你更近一步！"}
      </p>
    </ModalShell>
  );
}
