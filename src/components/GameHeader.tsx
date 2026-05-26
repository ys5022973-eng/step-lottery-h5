"use client";

interface GameHeaderProps {
  totalScans: number;
  currentSteps: number;
}

/**
 * 顶部状态展示（调试/用户感知）
 */
export function GameHeader({ totalScans, currentSteps }: GameHeaderProps) {
  return (
    <header className="text-center text-white">
      <h1 className="text-xl font-bold tracking-wide">
        一物一码 · 步数闯关抽奖
      </h1>
      <p className="mt-2 text-sm text-white/80">
        累计扫码 <span className="font-semibold text-amber-200">{totalScans}</span>{" "}
        次 · 本周期{" "}
        <span className="font-semibold text-amber-200">{currentSteps}</span> 步
      </p>
    </header>
  );
}
