"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import type { PropertyListing } from "@/data/types";
import { AgentsCarousel } from "./AgentsCarousel";
import { ConsultationModal } from "./ConsultationModal";
import { CtaBanner } from "./CtaBanner";
import { Footer } from "./Footer";
import { GooeyContactFab } from "./GooeyContactFab";
import { HeroSection } from "./HeroSection";
import { InvestmentSection } from "./InvestmentSection";
import { Navbar } from "./Navbar";
import { PropertyExplorer } from "./PropertyExplorer";
import { PropertyModal } from "./PropertyModal";
import { ServicesShowcase } from "./ServicesShowcase";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

export function HomeShowcase() {
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(
    null
  );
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

        <main className="flex-1">
          <HeroSection onStartNow={() => openConsultation("Private Architectural Consultation")} />

          <PropertyExplorer onSelectProperty={setSelectedProperty} />

          <ServicesShowcase onGetConsultation={() => openConsultation("Property Services")} />

          <AgentsCarousel />

          <InvestmentSection onBookOffer={(title) => openConsultation(title)} />

          <CtaBanner onGetConsultation={() => openConsultation("Premium Portfolio")} />
        </main>

        <Footer />

        <GooeyContactFab
          onOpenEmailModal={() => openConsultation("Direct Concierge Inquiry")}
        />

        <AnimatePresence>
          {selectedProperty ? (
            <PropertyModal
              key="property-modal"
              property={selectedProperty}
              onClose={() => setSelectedProperty(null)}
              onBookViewing={(title) => openConsultation(title)}
            />
          ) : null}
        </AnimatePresence>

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
