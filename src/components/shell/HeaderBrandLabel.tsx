"use client";

import { useEffect, useState } from "react";
import FocusBlurResolve from "@/components/smoothui/focus-blur-resolve";

export function HeaderBrandLabel() {
  const [centered, setCentered] = useState(false);

  useEffect(() => {
    const label = document.querySelector<HTMLElement>(".header-brand__label");
    const header = label?.closest<HTMLElement>(".site-header");
    if (!label || !header) return;

    const updateCenterShift = () => {
      const labelRect = label.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      const transform = new DOMMatrixReadOnly(
        getComputedStyle(label).transform,
      );
      const baseCenter = labelRect.left + labelRect.width / 2 - transform.m41;
      const headerCenter = headerRect.left + headerRect.width / 2;

      label.style.setProperty(
        "--header-brand-label-shift",
        `${headerCenter - baseCenter}px`,
      );
    };

    let previousY = window.scrollY;
    updateCenterShift();

    const handleScroll = () => {
      const currentY = window.scrollY;
      const menuTrigger = document.querySelector<HTMLElement>(
        ".header-menu-trigger",
      );
      const hasVisibleMenu =
        menuTrigger !== null &&
        getComputedStyle(menuTrigger).display !== "none" &&
        menuTrigger.getClientRects().length > 0;

      if (!hasVisibleMenu) {
        setCentered(false);
      } else if (currentY > previousY) {
        setCentered(true);
      } else if (currentY < previousY && currentY <= 1) {
        setCentered(false);
      }

      previousY = currentY;
    };

    window.addEventListener("resize", updateCenterShift, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", updateCenterShift);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <span className="header-brand__label" data-centered={centered}>
      <FocusBlurResolve delay={1000}>AZARK</FocusBlurResolve>
    </span>
  );
}