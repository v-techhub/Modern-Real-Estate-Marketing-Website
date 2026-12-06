import type { ServiceStep } from "./types";

export const SERVICE_STEPS: ServiceStep[] = [
  {
    id: "requirements",
    label: "Request & requirements",
    title: "Request & requirements",
    description:
      "Share your architectural preferences, target locations, and investment horizon. A dedicated advisor structures your brief in under 24 hours.",
    image: "/images/properties/serenity-tower.jpg",
    floorplanCaption: "Site Brief & Zoning Blueprint",
  },
  {
    id: "selection",
    label: "Property selection",
    title: "Property selection",
    description:
      "Agent provides a tailored list of verified listings. Includes photos, 3D tours, and offline/online viewings.",
    image: "/images/services-villa.jpg",
    floorplanCaption: "Ground & Terrace Architectural Plan",
  },
  {
    id: "legal",
    label: "Legal support",
    title: "Legal support",
    description:
      "Full cross-border due diligence, title verification, escrow structuring, and tax-optimized closing handled by senior real estate counsel.",
    image: "/images/properties/comporta-beach.jpg",
    floorplanCaption: "Cadastral & Title Survey",
  },
  {
    id: "key-transfer",
    label: "Key transfer",
    title: "Key transfer",
    description:
      "Seamless handover of keys, smart-home credentials, and optional turnkey property management so your residence is ready from day one.",
    image: "/images/hero-villa-twilight.jpg",
    floorplanCaption: "Smart Systems & Handover Spec",
  },
];
