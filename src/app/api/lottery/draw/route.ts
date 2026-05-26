import { NextResponse } from "next/server";
import { runLotteryDraw } from "@/lib/lotteryEngine";
import { getUserRecord } from "@/lib/mockDb";
import { validateDrawPool } from "@/lib/stateMachine";
import type { DrawRequest, PrizePool } from "@/types/game";

/**
 * POST /api/lottery/draw — Mock 抽奖
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as DrawRequest;
    const { userId, pool, totalScans, gps } = body;

    if (!userId || !pool || totalScans === undefined) {
      return NextResponse.json(
        { error: "缺少必要参数" },
        { status: 400 }
      );
    }

    const record = getUserRecord(userId);
    if (record.totalScans !== totalScans) {
      return NextResponse.json(
        { error: "扫码次数不一致，请重新扫码" },
        { status: 400 }
      );
    }

    if (!validateDrawPool(pool as PrizePool, totalScans)) {
      return NextResponse.json(
        { error: "当前步数未触发该奖池" },
        { status: 400 }
      );
    }

    const result = runLotteryDraw(pool, totalScans, gps ?? { denied: true });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "抽奖服务异常" },
      { status: 500 }
    );
  }
}
