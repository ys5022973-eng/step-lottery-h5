"use client";

import { useCallback } from "react";
import { cn } from "@/lib/cn";
import { useGameStore } from "@/stores/gameStore";
import type { ScanResponse } from "@/types/game";

/**
 * 模拟扫码按钮：调用扫码 API，达到门槛后打开抽奖弹窗
 */
export function ScanButton() {
  const {
    userId,
    isScanning,
    setScanning,
    setError,
    applyScanResult,
    openDrawModal,
  } = useGameStore();

  const handleScan = useCallback(async () => {
    if (isScanning) return;

    setScanning(true);
    setError(null);

    try {
      const scanRes = await fetch("/api/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-id": userId,
        },
        body: JSON.stringify({ userId }),
      });

      const scanData = (await scanRes.json()) as ScanResponse & {
        error?: string;
      };

      if (!scanRes.ok) {
        setError(scanData.error ?? "扫码失败");
        return;
      }

      applyScanResult(scanData);

      if (scanData.shouldDraw && scanData.triggeredPool) {
        openDrawModal(scanData.triggeredPool);
      }
    } catch {
      setError("网络异常，请稍后重试");
    } finally {
      setScanning(false);
    }
  }, [userId, isScanning, setScanning, setError, applyScanResult, openDrawModal]);

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleScan}
        disabled={isScanning}
        className={cn(
          "min-h-14 w-full rounded-2xl text-lg font-bold text-white shadow-lg transition active:scale-[0.98]",
          isScanning
            ? "cursor-not-allowed bg-gray-400"
            : "bg-gradient-to-r from-rose-500 to-orange-500"
        )}
      >
        {isScanning ? "处理中..." : "模拟扫码"}
      </button>
      <p className="text-center text-xs text-white/70">
        第 5 / 10 / 15 步将解锁奖池 A / B / C 并抽奖
      </p>
    </div>
  );
}
