"use client";

import { useState } from "react";
import { ModalShell } from "@/components/modals/ModalShell";
import { useGameStore } from "@/stores/gameStore";
import type { DrawResponse } from "@/types/game";

interface DrawModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * 抽奖弹窗：达到步数门槛后触发，点击后发起抽奖请求
 */
export function DrawModal({ open, onClose }: DrawModalProps) {
  const {
    modalPayload,
    userId,
    totalScans,
    setDrawing,
    setError,
    applyDrawResult,
  } = useGameStore();
  const [loading, setLoading] = useState(false);

  const handleDraw = async () => {
    const pool = modalPayload.pool;
    if (!pool || loading) return;

    setLoading(true);
    setDrawing(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const res = await fetch("/api/lottery/draw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          pool,
          totalScans,
          gps: { denied: true },
        }),
      });

      const data = (await res.json()) as DrawResponse & { error?: string };

      if (!res.ok) {
        setError(data.error ?? "抽奖失败");
        return;
      }

      applyDrawResult(data);
    } catch {
      setError("网络异常，请稍后重试");
    } finally {
      setLoading(false);
      setDrawing(false);
    }
  };

  return (
    <ModalShell open={open} title="恭喜解锁抽奖机会" onClose={onClose} accent="orange">
      <div className="space-y-4 text-center">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-3xl shadow-lg ${loading ? "animate-bounce" : ""}`}
        >
          {loading ? "⏳" : "🏆"}
        </div>
        <div className="space-y-2">
          <p className="text-base font-semibold text-gray-900">
            {loading ? "宝箱正在开启中..." : "当前已达到 5 步，马上抽奖试试手气！"}
          </p>
          <p className="text-sm leading-6 text-gray-600">
            {loading ? "请稍候，幸运正在生成结果。" : "点击下方按钮即可立即开奖，看看今天能收获什么惊喜。"}
          </p>
        </div>
        <button
          type="button"
          onClick={handleDraw}
          disabled={loading}
          className="relative min-h-12 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-base font-bold text-white shadow-lg shadow-orange-200 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-90"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-3">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              宝箱正在开启...
            </span>
          ) : (
            "立即抽奖"
          )}
          {loading && (
            <span className="absolute inset-x-0 bottom-0 h-1 bg-white/30 animate-pulse" />
          )}
        </button>
      </div>
    </ModalShell>
  );
}
