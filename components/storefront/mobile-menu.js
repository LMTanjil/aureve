"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseIcon, MenuIcon } from "@/components/icons";

/**
 * Full-screen navigation below 1024px. Portalled to <body> because the sticky
 * header uses backdrop-filter, which would otherwise trap `position: fixed`.
 */
export function MobileMenu({ nav, secondary }) {
  const [open, setOpen] = useState(false);
  const openButton = useRef(null);
  const closeButton = useRef(null);

  useEffect(() => {
    if (!open) return;
    const trigger = openButton.current;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    // Close if the viewport grows into the desktop layout while open.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = (e) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      trigger?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={openButton}
        type="button"
        className="btn btn-ghost btn-icon btn-sm lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </button>

      {open &&
        createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-canvas"
          >
            <div className="container-page flex h-header shrink-0 items-center justify-between border-b border-line-soft">
              <span className="text-xl font-light uppercase tracking-eyebrow">Aureve</span>
              <button
                ref={closeButton}
                type="button"
                className="btn btn-ghost btn-icon btn-sm"
                aria-label="Close menu"
                onClick={close}
              >
                <CloseIcon />
              </button>
            </div>

            <nav aria-label="Main" className="container-page flex-1 py-8">
              <ul className="space-y-3">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="type-h3 link" onClick={close}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="container-page space-y-3 border-t border-line-soft py-8">
              {secondary.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-muted" onClick={close}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}
    </>
  );
}
