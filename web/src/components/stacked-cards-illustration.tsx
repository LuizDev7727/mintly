import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/ease";

const IDLE = { repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } as const;

export function StackedCardsIllustration() {
  const reduce = useReducedMotion();

  // As camadas se abrem em leque na entrada (y/opacity, uma vez) e depois
  // respiram em x, em fases opostas.
  function enter(delay: number) {
    return reduce
      ? {}
      : {
          initial: { opacity: 0, y: -10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: EASE_OUT },
        };
  }

  return (
    <div className="relative h-24 w-52" aria-hidden="true">
      {/* Back card */}
      <motion.div {...enter(0)} className="absolute inset-x-6 top-0">
        <motion.div
          animate={reduce ? undefined : { x: [-3, 3] }}
          transition={{ ...IDLE, duration: 3.4 }}
          className="h-6 rounded-t-lg border border-border/50 bg-muted/60 dark:bg-muted/30"
        />
      </motion.div>
      {/* Middle card */}
      <motion.div {...enter(0.1)} className="absolute inset-x-3 top-3">
        <motion.div
          animate={reduce ? undefined : { x: [3, -3] }}
          transition={{ ...IDLE, duration: 3 }}
          className="h-6 rounded-t-lg border border-border/60 bg-muted/80 dark:bg-muted/50"
        />
      </motion.div>
      {/* Front card */}
      <motion.div
        {...enter(0.2)}
        className="absolute inset-x-0 top-6 flex h-16 items-center gap-3 rounded-lg border border-border bg-background px-4 shadow-sm"
      >
        <div className="aspect-video h-9 shrink-0 rounded-sm bg-muted" />
        <div className="flex flex-1 flex-col gap-1.5">
          <motion.div
            animate={reduce ? undefined : { opacity: [1, 0.5] }}
            transition={{ ...IDLE, duration: 1.4 }}
            className="h-3.5 w-3/4 rounded bg-muted"
          />
          <motion.div
            animate={reduce ? undefined : { opacity: [0.7, 0.35] }}
            transition={{ ...IDLE, duration: 1.4, delay: 0.3 }}
            className="h-3 w-1/2 rounded bg-muted"
          />
        </div>
      </motion.div>
      {/* Fade overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-linear-to-b from-background/0 via-background/60 to-background" />
    </div>
  );
}
