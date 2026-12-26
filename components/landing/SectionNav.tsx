"use client";

import { useEffect, useRef, useState } from "react";
import {
  BriefcaseBusiness,
  FlaskConical,
  FolderOpen,
  Moon,
  PenLine,
  Smile,
  Sun,
} from "lucide-react";
import { useTheme } from "@/components/ui/ThemeProvider";

const SECTIONS = [
  { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "work", label: "Work", Icon: FolderOpen },
  { id: "writing", label: "Writing", Icon: PenLine },
  { id: "experiments", label: "Experiments", Icon: FlaskConical },
  { id: "personal", label: "Personal", Icon: Smile },
];

// the pill's size is fixed by its CSS (40px items, 2px gaps, 4px padding), so
// the lens filter and the morph can be worked out without measuring it.
const PILL = { w: 275, h: 48 };
const ITEM_STEP = 42;
const MORPH_MS = 420;
const ACTIVE_LINE = 140;

/* displacement map for the glass edge: red ramps across, blue ramps down, and
   a blurred neutral-grey core leaves the middle of the pill undistorted. */
const LENS_MAP =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${PILL.w}" height="${PILL.h}" viewBox="0 0 ${PILL.w} ${PILL.h}">` +
      `<defs><linearGradient id="x" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient>` +
      `<linearGradient id="y" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient>` +
      `<filter id="s" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="5.4"/></filter></defs>` +
      `<rect width="100%" height="100%" fill="#000"/><rect width="100%" height="100%" fill="url(#x)"/>` +
      `<rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/>` +
      `<rect x="14" y="10.08" width="${PILL.w - 28}" height="27.84" rx="13.92" fill="#808080" filter="url(#s)"/></svg>`
  );

// each channel bends by a slightly different amount, for a hint of dispersion
const LENS_CHANNELS = [
  { id: "r", scale: 32, matrix: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { id: "g", scale: 34, matrix: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { id: "b", scale: 36, matrix: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" },
];

function LensFilter() {
  return (
    <svg className="gnav-lens" aria-hidden="true" focusable="false">
      <filter
        id="gnav-lens"
        x="0"
        y="0"
        width={PILL.w}
        height={PILL.h}
        filterUnits="userSpaceOnUse"
        primitiveUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feImage href={LENS_MAP} x="0" y="0" width={PILL.w} height={PILL.h} preserveAspectRatio="none" result="map" />
        {LENS_CHANNELS.flatMap((c) => [
          <feDisplacementMap
            key={c.id + "-bend"}
            in="SourceGraphic"
            in2="map"
            scale={c.scale}
            xChannelSelector="R"
            yChannelSelector="B"
            result={c.id + "-bend"}
          />,
          <feColorMatrix key={c.id} in={c.id + "-bend"} type="matrix" values={c.matrix} result={c.id} />,
        ])}
        <feBlend in="r" in2="g" mode="screen" result="rg" />
        <feBlend in="rg" in2="b" mode="screen" />
      </filter>
    </svg>
  );
}

/* keyframes that shrink the top bar's box into the pill. the list gets the
   inverse scale at every step so the icons never look stretched. */
function morphFrames(bar: DOMRect) {
  const steps = 16;
  const pill: Keyframe[] = [];
  const list: Keyframe[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const e = 1 - Math.pow(1 - t, 3);
    const sx = 1 + (bar.width / PILL.w - 1) * (1 - e);
    const sy = 1 + (bar.height / PILL.h - 1) * (1 - e);
    const r = 18 + 6 * e;
    pill.push({
      offset: t,
      opacity: Math.min(1, t * 2),
      transform: `scale(${sx},${sy})`,
      borderRadius: `${r / sx}px / ${r / sy}px`,
    });
    list.push({
      offset: t,
      opacity: Math.max(0, (t - 0.35) / 0.65),
      transform: `scale(${1 / sx},${1 / sy}) translate3d(0,${7 * (1 - e)}px,0) scale(${0.9 + 0.1 * e})`,
    });
  }
  return { pill, list };
}

/* floating section nav — hidden while the top bar is in view, then takes its place */
export function SectionNav({ shown }: { shown: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState(0);
  const [liquid, setLiquid] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const wasShown = useRef(false);

  // only Chromium renders url() filters in backdrop-filter; Safari and Firefox
  // keep the plain frosted pill.
  useEffect(() => {
    setLiquid("chrome" in window && CSS.supports("backdrop-filter", "url(#gnav-lens)"));
  }, []);

  // the current section is the last one whose top has passed just below the nav.
  // kept close to where a jump lands (48px) so short sections highlight correctly
  useEffect(() => {
    const update = () => {
      let current = 0;
      SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_LINE) current = i;
      });
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const pill = pillRef.current;
    const list = listRef.current;
    if (!pill || !list || shown === wasShown.current) return;
    wasShown.current = shown;

    const settle = () => {
      pill.removeAttribute("data-morph");
      pill.style.opacity = shown ? "1" : "0";
      pill.style.visibility = shown ? "visible" : "hidden";
    };
    const bar = document.querySelector(".bar")?.getBoundingClientRect();
    if (!bar || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      settle();
      return;
    }

    // the lens is sized for the resting pill, so CSS swaps in a plain blur
    // while data-morph is set.
    pill.setAttribute("data-morph", "");
    pill.style.visibility = "visible";
    const frames = morphFrames(bar);
    const timing: KeyframeAnimationOptions = {
      duration: MORPH_MS,
      direction: shown ? "normal" : "reverse",
      fill: "both",
    };
    const animations = [pill.animate(frames.pill, timing), list.animate(frames.list, timing)];
    animations[0].onfinish = () => {
      settle();
      animations.forEach((a) => a.cancel());
    };
    return () => {
      animations.forEach((a) => a.cancel());
      settle();
    };
  }, [shown]);

  const nextTheme = theme === "dark" ? "Light" : "Dark";

  return (
    <nav className={"gnav" + (shown ? " is-shown" : "")} aria-label="Page sections" inert={!shown}>
      {liquid && <LensFilter />}
      <div
        ref={pillRef}
        className={"gnav-pill" + (liquid ? " is-liquid" : "")}
        style={
          liquid
            ? { backdropFilter: "url(#gnav-lens) blur(1.5px) saturate(1.5) contrast(.82) brightness(1.12)" }
            : undefined
        }
      >
        <ul className="gnav-list" ref={listRef}>
          <li
            className="gnav-disc"
            aria-hidden="true"
            role="presentation"
            style={{ transform: `translate3d(${active * ITEM_STEP}px,0,0)` }}
          />
          {SECTIONS.map(({ id, label, Icon }, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="gnav-item"
                aria-label={label}
                aria-current={i === active ? "location" : undefined}
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                <span className="gnav-tip" aria-hidden="true">{label}</span>
              </a>
            </li>
          ))}
          <li className="gnav-sep" aria-hidden="true" role="presentation" />
          <li>
            <button
              type="button"
              className="gnav-item"
              onClick={toggleTheme}
              aria-label={`Switch to ${nextTheme.toLowerCase()} mode`}
            >
              <span className="gnav-theme-icon" key={theme}>
                {theme === "dark" ? (
                  <Sun size={18} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
                )}
              </span>
              <span className="gnav-tip" aria-hidden="true">{nextTheme}</span>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
