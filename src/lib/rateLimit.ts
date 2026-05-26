import { RATE_LIMIT_MS } from "@/lib/constants";

const lastRequestAt = new Map<string, number>();

/**
 * 检查用户是否在防连点窗口内
 * @param userId - 用户标识
 */
export function isRateLimited(userId: string): boolean {
  const last = lastRequestAt.get(userId);
  const now = Date.now();
  if (last !== undefined && now - last < RATE_LIMIT_MS) {
    return true;
  }
  lastRequestAt.set(userId, now);
  return false;
}
