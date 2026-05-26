import type { PrizePool } from "@/types/game";

/** 单周期步数上限 */
export const CYCLE_LENGTH = 15;

/** 奖池触发节点（步数） */
export const POOL_NODES: Record<PrizePool, number> = {
  A: 5,
  B: 10,
  C: 15,
};

/** 固定扫码次数必中（Mock 策略桩） */
export const FIXED_WIN_SCANS = [3, 8];

/** 各奖池基础中奖概率 */
export const BASE_WIN_RATES: Record<PrizePool, number> = {
  A: 0.35,
  B: 0.2,
  C: 0.08,
};

/** 活跃时段倍率（10–22 点） */
export const PEAK_HOUR_MULTIPLIER = 1.2;

/** 活跃时段起止（24h） */
export const PEAK_HOUR_START = 10;
export const PEAK_HOUR_END = 22;

/** 安慰奖名称（GPS 拒绝时） */
export const CONSOLATION_PRIZE = "谢谢参与（安慰奖）";

/** 防连点间隔（毫秒） */
export const RATE_LIMIT_MS = 1000;

/** 默认 Mock 用户 ID */
export const DEFAULT_USER_ID = "mock-user-1";
