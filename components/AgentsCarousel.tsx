"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Star } from "lucide-react";
import { EXPERT_AGENTS } from "@/data/agents";
import { BlurFade } from "./motion/BlurFade";

export function AgentsCarousel() {
  const [startIdx, setStartIdx] = useState(0);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const orderedAgents = [
    ...EXPERT_AGENTS.slice(startIdx),
    ...EXPERT_AGENTS.slice(0, startIdx),
  ].slice(0, 4);

  const handlePrev = () => {
    setStartIdx((prev) => (prev - 1 + EXPERT_AGENTS.length) % EXPERT_AGENTS.length);
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev + 1) % EXPERT_AGENTS.length);
  };

  const handlePhoneAction = async (id: string, fullPhone: string) => {
    if (revealedId === id) {
      try {
        await navigator.clipboard.writeText(fullPhone);
        setCopiedId(id);
        window.setTimeout(() => setCopiedId(null), 1600);
      } catch {
        // Clipboard permission fallback
      }
      return;
    }
    setRevealedId(id);
  };

  return (
    <section
      id="agents"
      className="mx-auto w-full max-w-[1280px] px-6 py-10 lg:px-10 lg:py-14"
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[20px] font-normal tracking-[-0.02em] text-[#141414]">
          Expert agents
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous agent"
            className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E5E5E5] bg-white text-[#141414] hover:border-[#141414]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next agent"
            className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E5E5E5] bg-white text-[#141414] hover:border-[#141414]"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {orderedAgents.map((agent, idx) => {
          const isRevealed = revealedId === agent.id;
          const isCopied = copiedId === agent.id;
          return (
            <BlurFade key={agent.id} delay={idx * 0.05} yOffset={14}>
              <article className="group rounded-[8px] bg-[#F8F8F8] p-3 border border-[#ECECEC] transition-[border-color,box-shadow] duration-200 hover:border-[#D4D4D8] hover:shadow-[0_12px_28px_-16px_rgba(0,0,0,0.12)]">
                {/* Studio Portrait Frame */}
                <div className="relative aspect-square w-full overflow-hidden rounded-[6px] bg-white">
                  <img
                    src={agent.image}
                    alt={`${agent.name} — ${agent.role}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute left-2.5 top-2.5 text-[7px] font-bold uppercase leading-[1.05] tracking-[0.06em] text-[#141414]/75">
                    Horizon
                    <br />
                    Estate
                  </span>
                </div>

                <div className="pt-3 px-1 pb-1">
                  <h3 className="text-[14px] font-semibold text-[#141414]">
                    {agent.name}
                  </h3>
                  <p className="text-[11px] text-[#78787D]">{agent.role}</p>

                  <div className="mt-2.5 flex items-center gap-1 text-[11px]">
                    <span className="font-semibold text-[#141414]">
                      {agent.rating.toFixed(1)}
                    </span>
                    <Star className="h-3 w-3 fill-[#141414] text-[#141414]" />
                    <span className="text-[#78787D]">({agent.reviews} reviews)</span>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePhoneAction(agent.id, agent.phoneFull)}
                      className="btn-press flex-1 inline-flex items-center justify-center gap-1.5 rounded-[4px] bg-[#141414] px-3 py-2 text-[11px] font-medium text-white hover:bg-[#27272A]"
                    >
                      {isRevealed ? (
                        <>
                          {isCopied ? (
                            <Check className="h-3 w-3 text-emerald-400" />
                          ) : (
                            <Copy className="h-3 w-3 opacity-80" />
                          )}
                          {isCopied ? "Copied" : agent.phoneFull}
                        </>
                      ) : (
                        agent.phoneMasked
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePhoneAction(agent.id, agent.phoneFull)}
                      aria-label={`Reveal phone for ${agent.name}`}
                      className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E5E5E5] bg-white text-[#141414] hover:border-[#141414]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}
