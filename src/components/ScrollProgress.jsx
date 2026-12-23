import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function smoothScrollToY(targetY, durationMs = 560) {
  const prefersReduced =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  if (prefersReduced) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY;
  const delta = targetY - startY;
  if (Math.abs(delta) < 2) return;

  const startTime = performance.now();

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    window.scrollTo(0, startY + delta * easeOutCubic(progress));
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [pulses, setPulses] = useState([]);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      const nearBottom = docHeight > 0 && scrollTop >= docHeight - 160;
      setProgress(pct);
      setShowTop(scrollTop > 480 && !nearBottom);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleAnchorClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      const anchor = target?.closest?.('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      if (hash === "#top") {
        event.preventDefault();
        smoothScrollToY(0);
        window.history.replaceState(null, "", "#top");
        return;
      }

      const el = document.getElementById(hash.slice(1));
      if (!el) return;

      event.preventDefault();
      const headerOffset = 72;
      const top = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - headerOffset
      );
      smoothScrollToY(top);
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced) return;

    let nextId = 1;
    const timers = [];

    const handlePointerDown = (event) => {
      const target = event.target;
      const interactive = target?.closest?.("a[href], button:not(:disabled)");
      if (!interactive) return;

      const id = nextId++;
      setPulses((prev) => [
        ...prev.slice(-3),
        { id, x: event.clientX, y: event.clientY },
      ]);

      const timer = setTimeout(() => {
        setPulses((prev) => prev.filter((p) => p.id !== id));
      }, 450);
      timers.push(timer);
    };

    document.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      for (const t of timers) clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));
    if (elements.length === 0) return;

    const revealVisibleNow = () => {
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.setAttribute("data-reveal", "visible");
        }
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      for (const el of elements) el.setAttribute("data-reveal", "visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.06 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    revealVisibleNow();
    window.addEventListener("scroll", revealVisibleNow, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealVisibleNow);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
      >
        {pulses.map((pulse) => (
          <span
            key={pulse.id}
            className="click-pulse-ring absolute h-10 w-10 rounded-full border-2 border-indigo-500/60 bg-indigo-500/15"
            style={{ left: pulse.x, top: pulse.y }}
          />
        ))}
      </div>

      {showTop && (
        <a
          href="#top"
          aria-label="Back to top"
          title="Back to top"
          className="fixed right-4 bottom-20 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/95 text-foreground shadow-md backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-indigo-400 sm:right-6"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </>
  );
}
