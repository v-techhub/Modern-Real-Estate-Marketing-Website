"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, X } from "lucide-react";
import { DistortionWave } from "./ui/distortion-wave";

interface ConsultationModalProps {
  open: boolean;
  subject: string | null;
  onClose: () => void;
}

export function ConsultationModal({
  open,
  subject,
  onClose,
}: ConsultationModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const submitBtnRef = useRef<HTMLButtonElement>(null);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Schedule a private consultation"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={handleClose}
    >
      <motion.div
        initial={{ opacity: 0, transform: "scale(0.95) translateY(8px)" }}
        animate={{ opacity: 1, transform: "scale(1) translateY(0px)" }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-[12px] bg-white shadow-2xl border border-black/10"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="btn-press absolute right-4 top-4 z-30 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F3F3] text-[#141414] hover:bg-[#E4E4E7]"
        >
          <X className="h-4 w-4" />
        </button>

        <DistortionWave
          revealed={submitted}
          type="vertical"
          source={submitBtnRef}
          className="bg-white"
          revealedContent={
            <div className="flex h-full flex-col items-center justify-center bg-white p-8 text-center">
              <CheckCircle2 className="h-11 w-11 text-emerald-600" />
              <h3 className="mt-3.5 text-[20px] font-normal tracking-tight text-[#141414]">
                Consultation requested
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#78787D]">
                Thank you, {name || "guest"}. A senior Horizon Estate advisor will
                reach out within 24 hours
                {subject ? ` regarding ${subject}` : ""}.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="btn-press mt-6 rounded-[4px] bg-[#141414] px-6 py-2.5 text-[12px] font-medium text-white hover:bg-[#27272A]"
              >
                Done
              </button>
            </div>
          }
        >
          <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6">
            <div>
              <h3 className="text-[20px] font-normal tracking-tight text-[#141414]">
                Get consultation
              </h3>
              <p className="mt-1 text-[12px] text-[#78787D]">
                {subject
                  ? `Private inquiry for ${subject}`
                  : "Speak directly with an architectural property advisor."}
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#52525B]">
                Full name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="mt-1 h-10 w-full rounded-[4px] border border-black/15 px-3 text-[13px] outline-none focus:border-[#141414]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#52525B]">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="mt-1 h-10 w-full rounded-[4px] border border-black/15 px-3 text-[13px] outline-none focus:border-[#141414]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#52525B]">
                Preferences (optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Target location, timeline, or viewing preference..."
                className="mt-1 w-full rounded-[4px] border border-black/15 p-3 text-[13px] outline-none focus:border-[#141414]"
              />
            </div>

            <button
              ref={submitBtnRef}
              type="submit"
              className="btn-press w-full rounded-[4px] bg-[#141414] py-2.5 text-[13px] font-medium text-white hover:bg-[#27272A]"
            >
              Request private call
            </button>
          </form>
        </DistortionWave>
      </motion.div>
    </div>
  );
}
