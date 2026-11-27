"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * ScrollAnimations — mounts GSAP ScrollTrigger reveal animations globally.
 * Hero is explicitly excluded; all other sections animate on scroll-in.
 * Uses gsap.context() for automatic cleanup on unmount.
 */
export default function ScrollAnimations() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // ── Generic fade-up for section headings ─────────────────────────────
      gsap.utils.toArray<HTMLElement>("[data-gsap='heading']").forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
      });

      // ── Staggered card grids ──────────────────────────────────────────────
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='card-grid']")
        .forEach((grid) => {
          const cards = grid.querySelectorAll<HTMLElement>("[data-gsap='card']");
          if (!cards.length) return;
          gsap.from(cards, {
            y: 60,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: grid,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          });
        });

      // ── Fade-left panels ──────────────────────────────────────────────────
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='fade-left']")
        .forEach((el) => {
          gsap.from(el, {
            x: -50,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          });
        });

      // ── Fade-right panels ─────────────────────────────────────────────────
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='fade-right']")
        .forEach((el) => {
          gsap.from(el, {
            x: 50,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          });
        });

      // ── Scale-in elements ─────────────────────────────────────────────────
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='scale-in']")
        .forEach((el) => {
          gsap.from(el, {
            scale: 0.92,
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.2)",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          });
        });

      // ── Progress bars (stat bars) ─────────────────────────────────────────
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='stat-bar']")
        .forEach((bar) => {
          const target = bar.dataset.target ?? "100";
          gsap.from(bar, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          });
          // Optionally animate a counter if the bar has a sibling [data-counter]
          const counter = bar
            .closest("[data-gsap-group]")
            ?.querySelector<HTMLElement>("[data-counter]");
          if (counter) {
            const end = parseFloat(target);
            const counterState = { val: 0 };
            gsap.from(counterState, {
              val: end,
              duration: 1.1,
              ease: "power2.out",
              onUpdate: () => {
                counter.textContent = Math.round(counterState.val).toString();
              },
              scrollTrigger: {
                trigger: bar,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            });
          }
        });

      // ── Staggered list items ──────────────────────────────────────────────
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='stagger-list']")
        .forEach((list) => {
          const items = list.querySelectorAll<HTMLElement>("li, [data-gsap='list-item']");
          if (!items.length) return;
          gsap.from(items, {
            y: 24,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: list,
              start: "top 87%",
              toggleActions: "play none none none",
            },
          });
        });

      // ── Horizontal marquee line ───────────────────────────────────────────
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='marquee-line']")
        .forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            duration: 1.0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          });
        });

      // ── Section divider lines ─────────────────────────────────────────────
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='line']")
        .forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          });
        });
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", handleLoad);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", handleLoad);
      ctx.revert();
    };
  }, []);

  return null;
}
