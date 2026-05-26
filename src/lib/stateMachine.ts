import { CYCLE_LENGTH } from "@/lib/constants";
import type { PrizePool } from "@/types/game";

/**
 * 计算当前周期步数
 * @param totalScans - 历史总有效扫码次数
 */
export function calcCurrentSteps(totalScans: number): number {
  return totalScans % CYCLE_LENGTH;
}

/**
 * 根据当前步数判定触发的奖池
 * @param steps - currentSteps
 * @param totalScans - 历史总扫码次数
 */
export function getTriggeredPool(
  steps: number,
  totalScans: number
): PrizePool | null {
  if (totalScans <= 0) return null;
  if (steps === 5) return "A";
  if (steps === 10) return "B";
  if (steps === 0) return "C";
  return null;
}

/**
 * 计算进度条展示步数（奖池 C 触发后视觉归零）
 * @param currentSteps - 当前周期步数
 * @param justFinishedCycle - 是否刚完成 15 步周期
 */
export function getDisplaySteps(
  currentSteps: number,
  justFinishedCycle: boolean
): number {
  if (justFinishedCycle) return 0;
  return currentSteps;
}

/**
 * 校验抽奖请求与状态机是否一致
 * @param pool - 请求的奖池
 * @param totalScans - 用户总扫码次数
 */
export function validateDrawPool(
  pool: PrizePool,
  totalScans: number
): boolean {
  const steps = calcCurrentSteps(totalScans);
  return getTriggeredPool(steps, totalScans) === pool;
}
