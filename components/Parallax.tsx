"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Sets --p on its element, in px. Children with the `parallax-layer` class and a --speed move by --p × --speed.
 *   anchor "center": --p is how far the element's centre is from the viewport's centre (0 when centred).
 *   anchor "top":    --p is minus the page's scroll (0 at load). Use it for the first section, so layers start where drawn.
 * Scrolling down makes --p fall, so a positive speed moves a layer faster than the page (it looks nearer) and a
 * negative speed slower (it looks farther). Off under prefers-reduced-motion; the CSS ignores --p there too.
 */
export function Parallax({
  children,
  className = "",
  anchor = "center",
}: {
  children: ReactNode;
  className?: string;
  anchor?: "center" | "top";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const offset = anchor === "top" ? -window.scrollY : r.top + r.height / 2 - window.innerHeight / 2;
      el.style.setProperty("--p", reduce.matches ? "0" : offset.toFixed(1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduce.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduce.removeEventListener("change", onScroll);
    };
  }, [anchor]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** A layer inside <Parallax>. Keep speeds small (about ±0.25) so the motion stays gentle. */
export function Layer({
  speed,
  children,
  className = "",
  as: Tag = "div",
  "aria-hidden": ariaHidden,
}: {
  speed: number;
  children?: ReactNode;
  className?: string;
  as?: "div" | "g";
  "aria-hidden"?: boolean;
}) {
  return (
    <Tag aria-hidden={ariaHidden} className={`parallax-layer ${className}`} style={{ "--speed": speed } as CSSProperties}>
      {children}
    </Tag>
  );
}
