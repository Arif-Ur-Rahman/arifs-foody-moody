import React, { useCallback, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { MdClose } from "react-icons/md";

/**
 * Accessible dialog, rendered into `document.body`.
 *
 * It portals out of the tree on purpose: several pages here sit inside
 * elements carrying a transform-animating class, and a transformed ancestor
 * becomes the containing block for `position: fixed` children — an overlay
 * left in place would be anchored to that card instead of the viewport. The
 * same rule is written out over the keyframes in `tailwind.config.js`.
 *
 * While open it takes the three things a dialog owes a keyboard user: focus
 * moves in, Tab is trapped inside the panel, and Escape closes and hands focus
 * back to whatever opened it. The page behind is scroll-locked so a flick on a
 * phone doesn't scroll the page under the overlay.
 */

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Modal = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidth = "max-w-[560px]",
}) => {
  const panelRef = useRef(null);
  // Whatever had focus before we stole it, so it can be given back on close.
  const openerRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return undefined;

    openerRef.current = document.activeElement;
    panelRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
      // The opener may have unmounted while the dialog was up.
      if (openerRef.current?.isConnected) openerRef.current.focus();
    };
  }, [open]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }

      if (e.key !== "Tab") return;

      const items = panelRef.current?.querySelectorAll(FOCUSABLE);
      if (!items?.length) return;

      const first = items[0];
      const last = items[items.length - 1];

      // Tab off either end wraps round rather than escaping to the page.
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm motion-safe:animate-fade-in sm:items-center sm:p-6"
      // `mousedown` rather than `click`: a click that starts on the panel and
      // ends on the backdrop (a sloppy drag while selecting text) would
      // otherwise close the dialog out from under the user.
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={`relative flex max-h-[92vh] w-full ${maxWidth} flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-richblack shadow-[0_30px_70px_-20px_rgba(0,0,0,0.95)] outline-none motion-safe:animate-pop-in sm:rounded-2xl`}
      >
        {/* Gold hairline along the top edge, the same accent the cards use. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-golden to-transparent"
        />

        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            {title && (
              <h2
                id={titleId}
                className="font-cormorant text-[26px] font-bold capitalize leading-tight tracking-[0.04em] text-golden"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 font-opensans text-sm text-graymuted">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="-mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-200 hover:border-golden hover:text-golden focus-visible:border-golden focus-visible:outline-none"
          >
            <MdClose size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {footer && (
          <div className="border-t border-white/10 px-6 py-4">{footer}</div>
        )}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
