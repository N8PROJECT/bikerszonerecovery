"use client";

import { useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";

export default function TemplateInteractions({ children }: { children: ReactNode }) {
  useEffect(() => {
    const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
    const nav = document.querySelector<HTMLElement>("#main-navigation");
    if (!toggle || !nav) return;

    const desktop = window.matchMedia("(min-width: 992px)");
    document.documentElement.classList.add("menu-ready");
    toggle.hidden = false;

    const setMenu = (open: boolean, focusToggle = false) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      if (focusToggle) toggle.focus();
    };
    const onToggle = () => setMenu(toggle.getAttribute("aria-expanded") !== "true");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setMenu(false, true);
    };
    const onDocumentClick = (event: MouseEvent) => {
      if (toggle.getAttribute("aria-expanded") === "true" && !toggle.contains(event.target as Node) && !nav.contains(event.target as Node)) setMenu(false);
    };
    const onNavClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (link && !desktop.matches) {
        setMenu(false);
        document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
      }
    };
    const onBreakpoint = () => setMenu(false, !desktop.matches && nav.contains(document.activeElement));

    toggle.addEventListener("click", onToggle);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocumentClick);
    nav.addEventListener("click", onNavClick);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      toggle.removeEventListener("click", onToggle);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocumentClick);
      nav.removeEventListener("click", onNavClick);
      desktop.removeEventListener("change", onBreakpoint);
      document.documentElement.classList.remove("menu-ready");
    };
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      {children}
    </motion.div>
  );
}
