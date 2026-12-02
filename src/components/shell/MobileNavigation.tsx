"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/ui/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { NavigationIcon } from "./NavigationIcon";
import type { NavItem } from "./nav";

const FOCUSABLE = 'a[href], button:not([disabled])';

export function MobileNavigation({
  items,
  labels,
  direction,
}: {
  items: NavItem[];
  labels: { open: string; close: string; nav: string };
  direction: "rtl" | "ltr";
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
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? labels.close : labels.open}
              onClick={() => (open ? close() : setOpen(true))}
              className="header-menu-trigger size-10 items-center justify-center rounded-xl text-foreground/80 transition-colors hover:bg-accent/5 hover:text-accent"
            />
          }
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </TooltipTrigger>
        <TooltipContent side="bottom">
          {open ? labels.close : labels.open}
        </TooltipContent>
      </Tooltip>

      <button
        type="button"
        aria-label={labels.close}
        aria-hidden={!open}
        tabIndex={-1}
        disabled={!open}
        data-open={open}
        onClick={close}
        className="mobile-navigation-backdrop fixed inset-0 z-20 bg-background/35 backdrop-blur-[2px]"
      />

      <motion.div
        id="mobile-navigation"
        ref={panelRef}
        aria-hidden={!open}
        inert={!open}
        data-open={open}
        className="mobile-navigation-panel fixed inset-y-0 end-0 z-30 h-dvh w-[75vw] border-s border-foreground/10 bg-background/95 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl"
        initial={false}
        animate={
          open
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: direction === "rtl" ? "-100%" : "100%" }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 440, damping: 38, mass: 0.8 }
        }
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <nav aria-label={labels.nav} className="px-4 py-3 sm:px-6">
          <div className="mb-3 flex items-center justify-between border-b border-foreground/10 pb-3">
            <h2 className="text-xs font-semibold tracking-[0.12em] text-foreground/45 uppercase">
              {labels.nav}
            </h2>
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    aria-label={labels.close}
                    onClick={close}
                    className="grid size-10 place-items-center rounded-lg text-foreground/70 hover:bg-foreground/5 hover:text-accent"
                  />
                }
              >
                <CloseIcon />
              </TooltipTrigger>
              <TooltipContent>{labels.close}</TooltipContent>
            </Tooltip>
          </div>
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="mobile-nav-link flex min-h-12 items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium text-foreground/75 hover:bg-accent/8 hover:text-accent"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-foreground/10 bg-surface/70 text-accent/80">
                      <NavigationIcon id={item.id} className="size-[1.125rem]" />
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  <ArrowUpRightIcon className="size-4 shrink-0 text-foreground/35 rtl:rotate-[-90deg]" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </motion.div>
    </>
  );
}
