"use client";

import { CYCLE_LENGTH, POOL_NODES } from "@/lib/constants";
import { cn } from "@/lib/cn";
import type { PrizePool } from "@/types/game";

interface ProgressBarProps {
  displaySteps: number;
}

const NODE_CONFIG: { pool: PrizePool; step: number; label: string }[] = [
  { pool: "A", step: POOL_NODES.A, label: "小奖" },
  { pool: "B", step: POOL_NODES.B, label: "中奖" },
  { pool: "C", step: POOL_NODES.C, label: "大奖" },
];

/**
 * 0-15 步进度条，在 5/10/15 节点展示宝箱
 */
export function ProgressBar({ displaySteps }: ProgressBarProps) {
  const percent = Math.min(100, (displaySteps / CYCLE_LENGTH) * 100);

  return (
    <div className="rounded-2xl bg-white/90 p-4 shadow-lg">
      <div className="mb-2 flex justify-between text-sm text-gray-600">
        <span>闯关进度</span>
        <span>
          {displaySteps} / {CYCLE_LENGTH} 步
        </span>
      </div>

      <div className="relative h-4 rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />

        {NODE_CONFIG.map(({ pool, step, label }) => {
          const position = (step / CYCLE_LENGTH) * 100;
          const unlocked = displaySteps >= step;
          const active = displaySteps === step;

          return (
            <div
              key={pool}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${position}%` }}
            >
              <div
                className={cn(
                  "flex flex-col items-center",
                  unlocked ? "opacity-100" : "opacity-50"
                )}
              >
                <span
                  className={cn(
                    "text-2xl leading-none",
                    active && "animate-bounce"
                  )}
                  title={`奖池 ${pool}`}
                >
                  {unlocked ? "🎁" : "📦"}
                </span>
                <span className="mt-1 whitespace-nowrap text-[10px] font-medium text-gray-600">
                  {step}步·{label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
