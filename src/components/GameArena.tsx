"use client";

import { GameHeader } from "@/components/GameHeader";
import { ProgressBar } from "@/components/ProgressBar";
import { ScanButton } from "@/components/ScanButton";
import { ClaimModal } from "@/components/modals/ClaimModal";
import { DrawModal } from "@/components/modals/DrawModal";
import { GpsPromptModal } from "@/components/modals/GpsPromptModal";
import { ResultModal } from "@/components/modals/ResultModal";
import { useGameStore } from "@/stores/gameStore";

/**
 * 主会场：进度条 + 扫码 + 弹窗
 */
export function GameArena() {
  const {
    totalScans,
    currentSteps,
    displaySteps,
    modal,
    modalPayload,
    errorMessage,
    closeModal,
    requestGps,
    openModal,
    openClaimModal,
    setError,
  } = useGameStore();

  return (
    <main className="flex min-h-dvh flex-col gap-6 px-4 py-8 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <GameHeader totalScans={totalScans} currentSteps={currentSteps} />
      <ProgressBar displaySteps={displaySteps} />
      <ScanButton />

      {errorMessage && (
        <p className="rounded-xl bg-red-500/90 px-4 py-3 text-center text-sm text-white">
          {errorMessage}
        </p>
      )}

      <button
        type="button"
        onClick={() => openModal("gps")}
        className="text-center text-xs text-white/60 underline"
      >
        定位授权说明
      </button>

      <DrawModal open={modal === "draw"} onClose={closeModal} />
      <ResultModal
        open={modal === "win" || modal === "lose"}
        payload={modalPayload}
        onClose={closeModal}
        onClaim={openClaimModal}
      />
      <ClaimModal open={modal === "claim"} onClose={closeModal} />
      <GpsPromptModal
        open={modal === "gps"}
        onClose={closeModal}
        onRequestGps={async () => {
          await requestGps();
          closeModal();
          setError(null);
        }}
      />
    </main>
  );
}
