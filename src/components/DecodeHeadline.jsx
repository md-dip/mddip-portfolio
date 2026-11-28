import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/util";

const GLYPHS = "ABCDEFGHJKLNOPRSTUVXYZ";

function scramble(el, to, dur = 900) {
  return new Promise((resolve) => {
    if (!el) return resolve();
    if (prefersReducedMotion()) {
      el.textContent = to;
      return resolve();
    }
    const len = Math.max(el.textContent.length, to.length);
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      let out = "";
      for (let i = 0; i < len; i++) {
        const ch = to[i] || "";
        const done = p > (i / len) * 0.7 + 0.3 * Math.random() * p;
        out += done || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (p < 1) requestAnimationFrame(step);
      else {
        el.textContent = to;
        resolve();
      }
    };
    requestAnimationFrame(step);
  });
}

/**
 * "I ship <rotating word> not just code." with a decode-on-load effect.
 * The headline height is locked to the tallest word so nothing below it jumps.
 */
export default function DecodeHeadline({ words }) {
  const h1 = useRef(null);
  const line1 = useRef(null);
  const lead = useRef(null);
  const rot = useRef(null);
  const tail = useRef(null);

  useEffect(() => {
    const list = words && words.length ? words : ["products,"];
    const reduced = prefersReducedMotion();
    const timers = [];
    let alive = true;

    // Keep line count and height stable while words change
    const lock = () => {
      const el = h1.current;
      if (!el || !rot.current) return;
      el.style.minHeight = "";
      el.classList.remove("split");
      const cur = rot.current.textContent;
      const curLead = lead.current.textContent;
      const curTail = tail.current.textContent;
      lead.current.textContent = "I ship ";
      tail.current.textContent = "not just code.";
      let fit = true;
      for (const w of list) {
        rot.current.textContent = w;
        if (line1.current.scrollWidth > el.clientWidth + 1) fit = false;
      }
      el.classList.toggle("split", !fit);
      let maxH = 0;
      for (const w of list) {
        rot.current.textContent = w;
        maxH = Math.max(maxH, el.offsetHeight);
      }
      rot.current.textContent = cur;
      lead.current.textContent = curLead;
      tail.current.textContent = curTail;
      el.style.minHeight = `${maxH}px`;
    };

    // Initial decode
    const parts = [
      [lead.current, "I ship "],
      [rot.current, list[0]],
      [tail.current, "not just code."],
    ];
    parts.forEach(([el, text], i) => {
      el.textContent = reduced ? text : text.replace(/\S/g, "·");
      timers.push(setTimeout(() => alive && scramble(el, text, 1100), 150 + i * 180));
    });

    document.fonts?.ready.then(() => alive && lock());
    lock();
    window.addEventListener("resize", lock);

    // Rotate words
    let i = 0;
    let interval;
    if (!reduced && list.length > 1) {
      timers.push(
        setTimeout(() => {
          interval = setInterval(async () => {
            i = (i + 1) % list.length;
            rot.current?.classList.add("flash");
            await scramble(rot.current, list[i], 700);
            rot.current?.classList.remove("flash");
          }, 2800);
        }, 1800)
      );
    }

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      clearInterval(interval);
      window.removeEventListener("resize", lock);
    };
  }, [words]);

  const first = words?.[0] || "products,";
  return (
    <h1 ref={h1} aria-label={`I ship ${first} not just code.`}>
      <span aria-hidden="true">
        <span className="l1" ref={line1}>
          {/* Text is written by the effect so React never fights the animation */}
          <span className="dc" ref={lead} />
          <span className="dc rot" ref={rot} />
        </span>
        <br />
        <span className="dc" ref={tail} />
      </span>
    </h1>
  );
}
