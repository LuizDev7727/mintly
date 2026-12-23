import { useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { SegmentedControl } from "./segmented-control";

const TRANSITION_DURATION = 400;

type ThemeOption = "light" | "dark" | "system";

const THEME_OPTIONS = [
  { value: "light", label: "Light theme", icon: SunIcon },
  { value: "dark", label: "Dark theme", icon: MoonIcon },
  { value: "system", label: "System theme", icon: MonitorIcon },
] as const;

// All coordinates are percentages of the snapshot reference box: Chrome renders
// absolute px clip-path coordinates on ::view-transition-new(root) unscaled on
// fractional display scales for the first transition after load, so px values
// can land at the wrong position.
function getCircleClipPaths(
  cx: number,
  cy: number,
  maxRadius: number,
  viewportWidth: number,
  viewportHeight: number,
): [string, string] {
  const toX = (x: number) => `${(x / viewportWidth) * 100}%`;
  const toY = (y: number) => `${(y / viewportHeight) * 100}%`;
  const point = (x: number, y: number) => `${toX(x)} ${toY(y)}`;
  // circle() percentage radii resolve against hypot(w, h) / sqrt(2) of the reference box.
  const toRadius = (r: number) =>
    `${(r / (Math.hypot(viewportWidth, viewportHeight) / Math.SQRT2)) * 100}%`;

  return [
    `circle(0% at ${point(cx, cy)})`,
    `circle(${toRadius(maxRadius)} at ${point(cx, cy)})`,
  ];
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isTransitioningRef = useRef(false);

  const handleThemeChange = useCallback(
    (nextTheme: ThemeOption, origin: HTMLElement) => {
      if (
        nextTheme === theme ||
        isTransitioningRef.current ||
        document.documentElement.dataset.themeVt === "active"
      ) {
        return;
      }

      if (typeof document.startViewTransition !== "function") {
        setTheme(nextTheme);
        return;
      }

      // innerWidth/innerHeight (not visualViewport): percentages must resolve
      // against the snapshot reference box, which includes classic scrollbars.
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      const { top, left, width, height } = origin.getBoundingClientRect();
      const x = left + width / 2;
      const y = top + height / 2;

      const maxRadius = Math.hypot(
        Math.max(x, viewportWidth - x),
        Math.max(y, viewportHeight - y),
      );

      const clipPath = getCircleClipPaths(
        x,
        y,
        maxRadius,
        viewportWidth,
        viewportHeight,
      );

      const root = document.documentElement;
      root.dataset.themeVt = "active";
      root.style.setProperty(
        "--theme-toggle-vt-duration",
        `${TRANSITION_DURATION}ms`,
      );
      // Pin the collapsed clip-path via CSS so the browser doesn't paint the
      // new theme unclipped between snapshot and the ready.then() JS animation.
      root.style.setProperty("--theme-vt-clip-from", clipPath[0]);

      const cleanup = () => {
        isTransitioningRef.current = false;
        delete root.dataset.themeVt;
        root.style.removeProperty("--theme-toggle-vt-duration");
        root.style.removeProperty("--theme-vt-clip-from");
      };

      isTransitioningRef.current = true;
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(nextTheme));
      });

      transition?.finished?.finally(cleanup).catch(() => {});

      transition?.ready
        ?.then(() => {
          document.documentElement.animate(
            { clipPath },
            {
              duration: TRANSITION_DURATION,
              easing: "ease-in-out",
              fill: "forwards",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    },
    [theme, setTheme],
  );

  return (
    <SegmentedControl
      label="Theme"
      value={theme}
      options={[...THEME_OPTIONS]}
      onChange={handleThemeChange}
    />
  );
}
