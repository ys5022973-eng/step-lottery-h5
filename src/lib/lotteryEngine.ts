import {
  BASE_WIN_RATES,
  CONSOLATION_PRIZE,
  FIXED_WIN_SCANS,
  PEAK_HOUR_END,
  PEAK_HOUR_MULTIPLIER,
  PEAK_HOUR_START,
} from "@/lib/constants";
import type { DrawResponse, GpsPayload, PrizePool } from "@/types/game";

const PRIZE_TABLE: Record<PrizePool, string[]> = {
  A: ["5元红包", "10积分", "优惠券"],
  B: ["50元红包", "精美礼品", "100积分"],
  C: ["iPhone 大奖", "千元购物卡", "黄金吊坠"],
};

/**
 * 计算时段倍率
 * @param hour - 当前小时（0-23）
 */
export function getTimeMultiplier(hour: number): number {
  if (hour >= PEAK_HOUR_START && hour < PEAK_HOUR_END) {
    return PEAK_HOUR_MULTIPLIER;
  }
  return 1;
}

/**
 * 计算地域倍率（GPS 拒绝时为 0）
 * @param gps - GPS 载荷
 */
export function getRegionMultiplier(gps: GpsPayload): number {
  if (gps.denied) return 0;
  if (gps.lat !== undefined && gps.lng !== undefined) return 1;
  return 0.5;
}

/**
 * 执行 Mock 抽奖
 * @param pool - 奖池
 * @param totalScans - 总扫码次数
 * @param gps - GPS 状态
 */
export function runLotteryDraw(
  pool: PrizePool,
  totalScans: number,
  gps: GpsPayload
): DrawResponse {
  const regionMultiplier = getRegionMultiplier(gps);
  const timeMultiplier = getTimeMultiplier(new Date().getHours());
  const baseRate = BASE_WIN_RATES[pool];

  if (regionMultiplier === 0) {
    return {
      won: true,
      prizeName: CONSOLATION_PRIZE,
      pool,
      message: "未授权定位，仅可获得安慰奖",
      isConsolationOnly: true,
    };
  }

  if (FIXED_WIN_SCANS.includes(totalScans)) {
    const prizeName = pickPrize(pool);
    return {
      won: true,
      prizeName,
      pool,
      message: `第 ${totalScans} 次扫码固定必中`,
    };
  }

  const finalRate = Math.min(
    1,
    baseRate * timeMultiplier * regionMultiplier
  );
  const won = Math.random() < finalRate;
  const prizeName = won ? pickPrize(pool) : CONSOLATION_PRIZE;

  return {
    won,
    prizeName,
    pool,
    message: won
      ? `恭喜中奖！综合概率 ${(finalRate * 100).toFixed(1)}%`
      : "再接再厉，下次一定中",
  };
}

/**
 * 从奖池随机选取奖品名
 * @param pool - 奖池
 */
function pickPrize(pool: PrizePool): string {
  const list = PRIZE_TABLE[pool];
  return list[Math.floor(Math.random() * list.length)];
}
