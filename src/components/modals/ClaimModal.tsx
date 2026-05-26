"use client";

import { useEffect, useMemo, useState } from "react";
import { ModalShell } from "@/components/modals/ModalShell";
import { useGameStore } from "@/stores/gameStore";

interface ClaimModalProps {
  open: boolean;
  onClose: () => void;
}

type ClaimStep = "gps" | "form" | "success";

/**
 * 领奖信息弹窗：GPS 授权成功后收集信息
 */
export function ClaimModal({ open, onClose }: ClaimModalProps) {
  const { modalPayload, setError } = useGameStore();
  const [step, setStep] = useState<ClaimStep>("gps");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setStep("gps");
      setName("");
      setPhone("");
      setLocating(false);
      setSubmitting(false);
      setFieldError(null);
    }
  }, [open]);

  const title = useMemo(() => {
    if (step === "success") return "提交成功";
    if (step === "form") return "填写领奖信息";
    return "领取奖品";
  }, [step]);

  const handleAuthorizeGps = () => {
    setLocating(true);
    setError(null);
    setFieldError(null);

    if (!navigator.geolocation) {
      setError("当前设备不支持定位");
      setLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => {
        setStep("form");
        setLocating(false);
      },
      () => {
        setError("GPS 授权失败，请稍后重试");
        setLocating(false);
      },
      { timeout: 8000, maximumAge: 60000 }
    );
  };

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setFieldError("姓名不能为空");
      return;
    }

    if (!/^\d{11}$/.test(trimmedPhone)) {
      setFieldError("手机号必须是 11 位数字");
      return;
    }

    setFieldError(null);
    setSubmitting(true);

    window.setTimeout(() => {
      setSubmitting(false);
      setStep("success");
    }, 900);
  };

  const handleFinish = () => {
    onClose();
  };

  return (
    <ModalShell open={open} title={title} onClose={onClose} accent="gold">
      {step === "gps" ? (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl text-amber-600">
            📍
          </div>
          <div className="space-y-2">
            <p className="text-base font-semibold text-gray-900">
              奖品已解锁，请先授权 GPS 后继续填写领奖信息
            </p>
            <p className="text-sm leading-6 text-gray-600">
              {modalPayload.message ?? "中奖后需要定位授权才能进入领奖页面。"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAuthorizeGps}
            disabled={locating}
            className="min-h-12 w-full rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-base font-bold text-white shadow-lg shadow-orange-200 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {locating ? "正在授权..." : "立即领奖（需授权GPS）"}
          </button>
        </div>
      ) : step === "form" ? (
        <div className="space-y-4 text-left">
          <div className="space-y-1 text-center">
            <p className="text-sm text-gray-600">GPS 已授权，请填写领奖信息</p>
            <p className="text-xs text-gray-400">请确保信息真实有效，便于后续联系兑奖</p>
          </div>

          <label className="block space-y-2 text-sm font-medium text-gray-700">
            <span>姓名</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              placeholder="请输入姓名"
            />
          </label>

          <label className="block space-y-2 text-sm font-medium text-gray-700">
            <span>手机号</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="numeric"
              maxLength={11}
              className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              placeholder="请输入11位手机号"
            />
          </label>

          {fieldError && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {fieldError}
            </p>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="min-h-12 w-full rounded-2xl bg-gray-900 text-base font-bold text-white shadow-sm transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "提交中..." : "提交领奖信息"}
          </button>
        </div>
      ) : (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600 animate-[pop_0.45s_ease-out]">
            ✓
          </div>
          <div className="space-y-2">
            <p className="text-lg font-semibold text-gray-900">提交成功</p>
            <p className="text-sm leading-6 text-gray-600">
              感谢您的参与，领奖信息已提交成功，我们会尽快联系您完成发放。
            </p>
          </div>
          <button
            type="button"
            onClick={handleFinish}
            className="min-h-12 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-base font-bold text-white shadow-lg shadow-emerald-200 transition active:scale-[0.98]"
          >
            完成
          </button>
        </div>
      )}
    </ModalShell>
  );
}
