/** 用户 Mock 数据记录 */
export interface UserRecord {
  totalScans: number;
  dailyDate: string;
  dailyCount: number;
}

const userRecords = new Map<string, UserRecord>();

/**
 * 获取或初始化用户记录
 * @param userId - 用户标识
 */
export function getUserRecord(userId: string): UserRecord {
  let record = userRecords.get(userId);
  if (!record) {
    record = { totalScans: 0, dailyDate: getTodayKey(), dailyCount: 0 };
    userRecords.set(userId, record);
  }
  return record;
}

/**
 * 更新用户记录
 * @param userId - 用户标识
 * @param record - 新记录
 */
export function setUserRecord(userId: string, record: UserRecord): void {
  userRecords.set(userId, record);
}

/** 获取当日日期键（YYYY-MM-DD） */
function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * 重置跨日计数
 * @param record - 用户记录
 */
export function resetDailyIfNeeded(record: UserRecord): UserRecord {
  const today = getTodayKey();
  if (record.dailyDate !== today) {
    return { ...record, dailyDate: today, dailyCount: 0 };
  }
  return record;
}
