/** 奖池类型：A 小奖 / B 中奖 / C 终极大奖 */
export type PrizePool = "A" | "B" | "C";

/** 弹窗类型 */
export type ModalType = "win" | "lose" | "gps" | "draw" | "claim" | "error" | null;

/** GPS 上报状态 */
export interface GpsPayload {
  denied?: boolean;
  lat?: number;
  lng?: number;
}

/** 扫码 API 响应 */
export interface ScanResponse {
  totalScans: number;
  currentSteps: number;
  triggeredPool: PrizePool | null;
  shouldDraw: boolean;
}

/** 抽奖 API 请求体 */
export interface DrawRequest {
  userId: string;
  pool: PrizePool;
  totalScans: number;
  gps: GpsPayload;
}

/** 抽奖 API 响应 */
export interface DrawResponse {
  won: boolean;
  prizeName: string;
  pool: PrizePool;
  message: string;
  isConsolationOnly?: boolean;
}

/** 弹窗载荷 */
export interface ModalPayload {
  prizeName?: string;
  message?: string;
  pool?: PrizePool;
}

/** 客户端游戏状态 */
export interface GameState {
  userId: string;
  totalScans: number;
  currentSteps: number;
  displaySteps: number;
  isScanning: boolean;
  isDrawing: boolean;
  lastPool: PrizePool | null;
  gpsDenied: boolean;
  gpsCoords: { lat: number; lng: number } | null;
  modal: ModalType;
  modalPayload: ModalPayload;
  errorMessage: string | null;
}
