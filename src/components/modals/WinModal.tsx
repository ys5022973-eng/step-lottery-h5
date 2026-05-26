"use client";

import { ModalShell } from "@/components/modals/ModalShell";
import type { ModalPayload } from "@/types/game";

interface WinModalProps {
  open: boolean;
  payload: ModalPayload;
  onClose: () => void;
}

/**
 * 中奖结果弹窗
 */
export function WinModal({ open, payload, onClose }: WinModalProps) {
  return (
    <ModalShell open={open} title="恭喜中奖" onClose={onClose} accent="gold">
      <p className="text-2xl font-bold text-amber-600">
        {payload.prizeName ?? "神秘奖品"}
      </p>
      {payload.pool && (
        <p className="mt-2 text-sm text-gray-500">奖池 {payload.pool}</p>
      )}
      {payload.message && (
        <p className="mt-3 text-sm text-gray-600">{payload.message}</p>
      )}
    </ModalShell>
  );
}
