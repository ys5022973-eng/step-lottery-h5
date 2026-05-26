"use client";

import { ModalShell } from "@/components/modals/ModalShell";
import type { ModalPayload } from "@/types/game";

interface ResultModalProps {
  open: boolean;
  payload: ModalPayload;
  onClose: () => void;
  onClaim: () => void;
}

export function ResultModal({
  open,
  payload,
  onClose,
  onClaim,
}: ResultModalProps) {
  const won = Boolean(payload.prizeName && payload.pool);

  if (won) {
    return (
      <ModalShell open={open} title="WINNER" onClose={onClose} accent="gold">
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 text-3xl shadow-lg">
            🎁
          </div>
          <p className="text-2xl font-extrabold text-amber-700">
            {payload.prizeName ?? "神秘大奖"}
          </p>
          {payload.pool && (
            <p className="text-sm text-amber-700/80">奖池 {payload.pool}</p>
          )}
          <p className="text-sm leading-6 text-gray-700">
            {payload.message ?? "恭喜中奖，快去领奖吧！"}
          </p>
          <button
            type="button"
            onClick={onClaim}
            className="min-h-12 w-full rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-base font-bold text-white shadow-lg"
          >
            立即领奖（需授权GPS）
          </button>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell open={open} title="TRY AGAIN" onClose={onClose} accent="blue">
      <div className="space-y-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-200 text-3xl shadow-sm">
          😅
        </div>
        <p className="text-lg font-semibold text-gray-800">
          差一点就拿到啦，明天继续扫码解锁吧！
        </p>
        <p className="text-sm leading-6 text-gray-600">
          {payload.message ?? "再接再厉，下次好运就在前方。"}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="min-h-12 w-full rounded-2xl bg-gray-900 text-base font-semibold text-white shadow-sm"
        >
          我知道了
        </button>
      </div>
    </ModalShell>
  );
}
