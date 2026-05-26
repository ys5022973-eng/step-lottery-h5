"use client";

import { create } from "zustand";
import { DEFAULT_USER_ID } from "@/lib/constants";
import {
  calcCurrentSteps,
  getDisplaySteps,
  getTriggeredPool,
} from "@/lib/stateMachine";
import type {
  DrawResponse,
  ModalPayload,
  ModalType,
  PrizePool,
  ScanResponse,
} from "@/types/game";

interface GameStore extends GameStoreState {
  applyScanResult: (payload: ScanResponse) => void;
  applyDrawResult: (payload: DrawResponse) => void;
  openDrawModal: (pool: PrizePool) => void;
  openClaimModal: () => void;
  openModal: (type: ModalType, payload?: ModalPayload) => void;
  closeModal: () => void;
  setScanning: (value: boolean) => void;
  setDrawing: (value: boolean) => void;
  setError: (message: string | null) => void;
  requestGps: () => Promise<void>;
  getGpsPayload: () => {
    denied?: boolean;
    lat?: number;
    lng?: number;
  };
}

interface GameStoreState {
  userId: string;
  totalScans: number;
  currentSteps: number;
  displaySteps: number;
  justFinishedCycle: boolean;
  isScanning: boolean;
  isDrawing: boolean;
  lastPool: PrizePool | null;
  gpsDenied: boolean;
  gpsCoords: { lat: number; lng: number } | null;
  modal: ModalType;
  modalPayload: ModalPayload;
  errorMessage: string | null;
}

export const useGameStore = create<GameStore>((set, get) => ({
  userId: DEFAULT_USER_ID,
  totalScans: 0,
  currentSteps: 0,
  displaySteps: 0,
  justFinishedCycle: false,
  isScanning: false,
  isDrawing: false,
  lastPool: null,
  gpsDenied: false,
  gpsCoords: null,
  modal: null,
  modalPayload: {},
  errorMessage: null,

  applyScanResult: (payload) => {
    const triggered = payload.triggeredPool;
    const justFinishedCycle = triggered === "C";
    const displaySteps = getDisplaySteps(
      payload.currentSteps,
      justFinishedCycle
    );

    set({
      totalScans: payload.totalScans,
      currentSteps: payload.currentSteps,
      displaySteps,
      justFinishedCycle,
      lastPool: triggered,
      modal: triggered ? "draw" : null,
      modalPayload: triggered
        ? { pool: triggered, message: "已达到抽奖条件，请立即抽奖" }
        : {},
    });
  },

  applyDrawResult: (payload) => {
    if (payload.isConsolationOnly) {
      set({
        modal: "win",
        modalPayload: {
          prizeName: payload.prizeName,
          message: payload.message,
          pool: payload.pool,
        },
      });
      return;
    }

    if (payload.won) {
      set({
        modal: "win",
        modalPayload: {
          prizeName: payload.prizeName,
          message: payload.message,
          pool: payload.pool,
        },
      });
    } else {
      set({
        modal: "lose",
        modalPayload: {
          message: payload.message,
          pool: payload.pool,
        },
      });
    }
  },

  openDrawModal: (pool) =>
    set({
      modal: "draw",
      modalPayload: { pool, message: "已达到抽奖条件，请立即抽奖" },
    }),

  openClaimModal: () =>
    set({
      modal: "claim",
      modalPayload: {},
    }),

  openModal: (type, payload = {}) => set({ modal: type, modalPayload: payload }),

  closeModal: () => {
    const { justFinishedCycle } = get();
    set({
      modal: null,
      modalPayload: {},
      justFinishedCycle: false,
      displaySteps: justFinishedCycle
        ? 0
        : getDisplaySteps(get().currentSteps, false),
    });
  },

  setScanning: (value) => set({ isScanning: value }),
  setDrawing: (value) => set({ isDrawing: value }),
  setError: (message) => set({ errorMessage: message }),

  requestGps: () =>
    new Promise((resolve) => {
      if (!navigator.geolocation) {
        set({ gpsDenied: true, gpsCoords: null });
        resolve();
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          set({
            gpsDenied: false,
            gpsCoords: {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            },
          });
          resolve();
        },
        () => {
          set({ gpsDenied: true, gpsCoords: null });
          resolve();
        },
        { timeout: 8000, maximumAge: 60000 }
      );
    }),

  getGpsPayload: () => {
    const { gpsDenied, gpsCoords } = get();
    if (gpsDenied) return { denied: true };
    if (gpsCoords) return { lat: gpsCoords.lat, lng: gpsCoords.lng };
    return { denied: true };
  },
}));

/** 同步本地展示步数（不经过 API 时调试用） */
export function syncStepsFromTotal(totalScans: number) {
  const steps = calcCurrentSteps(totalScans);
  const pool = getTriggeredPool(steps, totalScans);
  useGameStore.setState({
    totalScans,
    currentSteps: steps,
    displaySteps: getDisplaySteps(steps, pool === "C"),
    justFinishedCycle: pool === "C",
  });
}
