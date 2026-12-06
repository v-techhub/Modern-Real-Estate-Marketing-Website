"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { ConsultationModal } from "./ConsultationModal";
import { Footer } from "./Footer";
import { GooeyContactFab } from "./GooeyContactFab";
import { Navbar } from "./Navbar";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

interface SiteShellProps {
  children: (openConsultation: (subject?: string | null) => void) => React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationSubject, setConsultationSubject] = useState<string | null>(
    null
  );

  const openConsultation = (subject: string | null = null) => {
    setConsultationSubject(subject);
    setConsultationOpen(true);
  };

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar onOpenConsultation={() => openConsultation(null)} />

        <main className="flex-1">{children(openConsultation)}</main>

        <Footer />

        <GooeyContactFab
          onOpenEmailModal={() => openConsultation("Direct Concierge Inquiry")}
        />

        <AnimatePresence>
          {consultationOpen ? (
            <ConsultationModal
              key="consultation-modal"
              open={consultationOpen}
              subject={consultationSubject}
              onClose={() => setConsultationOpen(false)}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </SmoothScrollProvider>
  );
}
