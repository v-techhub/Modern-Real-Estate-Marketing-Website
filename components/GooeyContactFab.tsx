"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MessageSquareText, Phone, X } from "lucide-react";

interface GooeyContactFabProps {
  onOpenEmailModal: () => void;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.28 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function GooeyContactFab({ onOpenEmailModal }: GooeyContactFabProps) {
  const [open, setOpen] = useState(false);

  const actions = [
    {
      id: "call",
      label: "Call advisor",
      icon: Phone,
      offsetY: -66,
      href: "tel:+14155550198",
      onClick: undefined,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      icon: WhatsAppIcon,
      offsetY: -124,
      href: "https://wa.me/14155550198",
      onClick: undefined,
    },
    {
      id: "email",
      label: "Email concierge",
      icon: Mail,
      offsetY: -182,
      href: undefined,
      onClick: () => {
        setOpen(false);
        onOpenEmailModal();
      },
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      {/* SVG Gooey Metaball Filter */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <filter id="gooey-fab-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Crisp Tooltip Labels */}
      <div className="pointer-events-none relative">
        {actions.map((action, idx) => (
          <motion.span
            key={action.id}
            initial={false}
            animate={
              open
                ? { opacity: 1, x: 0, y: action.offsetY }
                : { opacity: 0, x: 10, y: 0 }
            }
            transition={{
              duration: 0.22,
              delay: open ? 0.05 + idx * 0.03 : 0,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="absolute right-16 bottom-2.5 whitespace-nowrap rounded-[4px] bg-[#141414] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
          >
            {action.label}
          </motion.span>
        ))}
      </div>

      {/* Gooey Liquid Action Cluster */}
      <div
        className="relative h-13 w-13"
        style={{ filter: "url(#gooey-fab-filter)" }}
      >
        {actions.map((action, idx) => {
          const Icon = action.icon;
          const sharedClass =
            "btn-press absolute inset-0 flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-[#141414] text-white shadow-lg hover:bg-[#27272A]";

          return (
            <motion.div
              key={action.id}
              initial={false}
              animate={
                open
                  ? { y: action.offsetY, scale: 1, opacity: 1 }
                  : { y: 0, scale: 0.65, opacity: 0 }
              }
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 22,
                delay: open ? idx * 0.035 : 0,
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {action.href ? (
                <a
                  href={action.href}
                  target={action.id === "whatsapp" ? "_blank" : undefined}
                  rel={action.id === "whatsapp" ? "noreferrer" : undefined}
                  aria-label={action.label}
                  className={sharedClass}
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={action.onClick}
                  aria-label={action.label}
                  className={sharedClass}
                >
                  <Icon className="h-4.5 w-4.5" />
                </button>
              )}
            </motion.div>
          );
        })}

        {/* Main Trigger Orb */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close contact actions" : "Reach out to Horizon Estate"}
          className="btn-press relative z-10 flex h-13 w-13 items-center justify-center rounded-full bg-[#141414] text-white shadow-xl hover:bg-[#27272A]"
        >
          <motion.span
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="flex items-center justify-center"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <MessageSquareText className="h-5 w-5" />
            )}
          </motion.span>
        </button>
      </div>
    </div>
  );
}
