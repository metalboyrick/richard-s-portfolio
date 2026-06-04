"use client";

import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { LINKS } from "@/content/i18n";

const ITEMS = [
  { icon: FaGithub, url: LINKS.github, label: "GitHub" },
  { icon: FaLinkedin, url: LINKS.linkedin, label: "LinkedIn" },
  { icon: FaWhatsapp, url: LINKS.whatsapp, label: "WhatsApp" },
  { icon: Mail, url: LINKS.mail, label: "Email" },
];

/** Fixed vertical social rail (desktop only). Real anchors w/ accessible names. */
export function Sidebar() {
  return (
    <motion.aside
      aria-label="Social links"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="fixed bottom-0 left-6 z-50 hidden flex-col items-center gap-5 lg:flex"
    >
      <ul className="flex flex-col gap-4">
        {ITEMS.map((it) => (
          <li key={it.label}>
            <a
              href={it.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={it.label}
              data-cursor="hover"
              className="block text-[var(--color-muted)] transition-all hover:-translate-y-1 hover:text-[var(--color-primary)] dark:hover:text-[var(--color-primary-light)]"
            >
              <it.icon size={20} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      <div className="h-24 w-px bg-[var(--color-muted)]/30" />
    </motion.aside>
  );
}
