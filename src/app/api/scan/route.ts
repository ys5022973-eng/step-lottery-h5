import { NextResponse } from "next/server";
import { DEFAULT_USER_ID } from "@/lib/constants";
import {
  getUserRecord,
  resetDailyIfNeeded,
  setUserRecord,
} from "@/lib/mockDb";
import { isRateLimited } from "@/lib/rateLimit";
import {
  calcCurrentSteps,
  getTriggeredPool,
} from "@/lib/stateMachine";

const DAILY_LIMIT = Number(process.env.MOCK_DAILY_SCAN_LIMIT ?? 50);

/**
 * POST /api/scan — 模拟扫码并更新步数
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const userId =
      (body as { userId?: string }).userId ??
      request.headers.get("x-user-id") ??
      DEFAULT_USER_ID;

    if (isRateLimited(userId)) {
      return NextResponse.json(
        { error: "操作过于频繁，请稍后再试" },
        { status: 429 }
      );
    }

    let record = resetDailyIfNeeded(getUserRecord(userId));

    if (record.dailyCount >= DAILY_LIMIT) {
      return NextResponse.json(
        { error: "今日扫码次数已达上限" },
        { status: 429 }
      );
    }

    record = {
      ...record,
      totalScans: record.totalScans + 1,
      dailyCount: record.dailyCount + 1,
    };
    setUserRecord(userId, record);

    const currentSteps = calcCurrentSteps(record.totalScans);
    const triggeredPool = getTriggeredPool(
      currentSteps,
      record.totalScans
    );

    return NextResponse.json({
      totalScans: record.totalScans,
      currentSteps,
      triggeredPool,
      shouldDraw: triggeredPool !== null,
    });
  } catch {
    return NextResponse.json(
      { error: "扫码服务异常" },
      { status: 500 }
    );
  }
}
