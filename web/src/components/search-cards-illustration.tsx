import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/ease";

const IDLE = { repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } as const;

export function SearchCardsIllustration() {
  const reduce = useReducedMotion();

  // Entrada em cascata (y/opacity, uma vez); depois as camadas de trás
  // derivam em x, em fases opostas.
  function enter(delay: number) {
    return reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: EASE_OUT },
        };
  }

  return (
    <div className="relative h-32 w-56" aria-hidden="true">
      {/* Bottom card */}
      <motion.div
        {...enter(0)}
        className="absolute right-6 bottom-4 left-6"
      >
        <motion.div
          animate={reduce ? undefined : { x: [-3, 3] }}
          transition={{ ...IDLE, duration: 3.4 }}
          className="flex h-12 items-center gap-2.5 rounded-lg border border-border/40 bg-muted/50 px-3 dark:bg-muted/25"
        >
          <div className="aspect-video h-6 shrink-0 rounded-sm bg-muted-foreground/10" />
          <div className="flex flex-1 flex-col gap-1">
            <div className="h-2 w-full rounded bg-muted-foreground/10" />
            <div className="h-2 w-2/3 rounded bg-muted-foreground/8" />
          </div>
        </motion.div>
      </motion.div>
      {/* Middle card */}
      <motion.div
        {...enter(0.1)}
        className="absolute right-3 bottom-8 left-3"
      >
        <motion.div
          animate={reduce ? undefined : { x: [3, -3] }}
          transition={{ ...IDLE, duration: 3 }}
          className="flex h-12 items-center gap-2.5 rounded-lg border border-border/50 bg-muted/70 px-3 dark:bg-muted/40"
        >
          <div className="aspect-video h-6 shrink-0 rounded-sm bg-muted-foreground/12" />
          <div className="flex flex-1 flex-col gap-1">
            <div className="h-2 w-full rounded bg-muted-foreground/12" />
            <div className="h-2 w-3/4 rounded bg-muted-foreground/10" />
          </div>
        </motion.div>
      </motion.div>
      {/* Front card */}
      <motion.div
        {...enter(0.2)}
        className="absolute inset-x-0 bottom-12 flex h-14 items-center gap-3 rounded-lg border border-border bg-background px-3.5 shadow-sm"
      >
        <div className="aspect-video h-9 shrink-0 rounded-sm bg-muted" />
        <div className="flex flex-1 flex-col gap-1.5">
          <motion.div
            animate={reduce ? undefined : { opacity: [1, 0.5] }}
            transition={{ ...IDLE, duration: 1.4 }}
            className="h-3.5 w-4/5 rounded bg-muted"
          />
          <motion.div
            animate={reduce ? undefined : { opacity: [0.7, 0.35] }}
            transition={{ ...IDLE, duration: 1.4, delay: 0.3 }}
            className="h-3 w-3/5 rounded bg-muted"
          />
        </div>
      </motion.div>
      {/* Fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-b from-background/0 to-background" />
    </div>
  );
}
