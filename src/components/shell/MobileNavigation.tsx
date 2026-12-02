"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/ui/icons";
import type { NavItem } from "./nav";

const FOCUSABLE = 'a[href], button:not([disabled])';

export function MobileNavigation({
  items,
  labels,
}: {
  items: NavItem[];
  labels: { open: string; close: string; nav: string };
}) {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    const desktopBreakpoint = window.matchMedia("(min-width: 64.5rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    desktopBreakpoint.addEventListener("change", closeOnDesktop);
    return () =>
      desktopBreakpoint.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const nodes = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((node) => node.offsetParent !== null);

      if (nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const preventBackgroundScroll = (event: WheelEvent | TouchEvent) => {
      if (event.target instanceof Node && panel?.contains(event.target)) return;
      event.preventDefault();
    };

    document.addEventListener("wheel", preventBackgroundScroll, {
      passive: false,
    });
    document.addEventListener("touchmove", preventBackgroundScroll, {
      passive: false,
    });

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("wheel", preventBackgroundScroll);
      document.removeEventListener("touchmove", preventBackgroundScroll);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? labels.close : labels.open}
        onClick={() => (open ? close() : setOpen(true))}
        className="header-menu-trigger size-10 items-center justify-center rounded-xl text-foreground/80 transition-colors hover:bg-accent/5 hover:text-accent"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <button
        type="button"
        aria-label={labels.close}
        aria-hidden={!open}
        tabIndex={-1}
        disabled={!open}
        data-open={open}
        onClick={close}
        className="mobile-navigation-backdrop absolute inset-x-0 top-full z-20 h-[calc(100dvh-var(--az-header-height))] bg-background/35 backdrop-blur-[2px]"
      />

      <motion.div
        id="mobile-navigation"
        ref={panelRef}
        aria-hidden={!open}
        inert={!open}
        data-open={open}
        className="mobile-navigation-panel absolute inset-x-0 top-full z-30 h-[calc(100dvh-var(--az-header-height))] w-full border-t border-foreground/10 bg-background/95 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl"
        initial={false}
        animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 440, damping: 38, mass: 0.8 }
        }
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <nav aria-label={labels.nav} className="container-page py-3">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="mobile-nav-link flex items-center justify-between border-b border-foreground/10 px-3 py-2 text-sm font-medium text-foreground/85 hover:bg-accent/5 hover:text-accent"
                >
                  {item.label}
                  <ArrowUpRightIcon className="size-4 shrink-0 text-accent/55" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </motion.div>
    </>
  );
}
