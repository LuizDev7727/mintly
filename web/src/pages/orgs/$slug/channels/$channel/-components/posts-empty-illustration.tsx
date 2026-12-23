import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { EASE_OUT } from "@/lib/ease";

const IDLE = { repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } as const;

export function PostsEmptyIllustration() {
  const reduce = useReducedMotion();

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
    <div className="relative h-36 w-56 overflow-hidden" aria-hidden="true">
      {/* Back card */}
      <motion.div {...enter(0)} className="absolute inset-x-12 top-0">
        <motion.div
          animate={reduce ? undefined : { x: [-3, 3] }}
          transition={{ ...IDLE, duration: 3.4 }}
          className="h-6 rounded-t-lg border border-border/50 bg-muted/60 dark:bg-muted/30"
        />
      </motion.div>
      {/* Middle card */}
      <motion.div {...enter(0.1)} className="absolute inset-x-9 top-3">
        <motion.div
          animate={reduce ? undefined : { x: [3, -3] }}
          transition={{ ...IDLE, duration: 3 }}
          className="h-6 rounded-t-lg border border-border/60 bg-muted/80 dark:bg-muted/50"
        />
      </motion.div>
      {/* Front post card */}
      <motion.div
        {...enter(0.2)}
        className="absolute inset-x-6 top-6 flex flex-col gap-2.5 rounded-lg border border-border bg-background p-2.5 shadow-sm"
      >
        <div className="relative flex aspect-video w-full items-center justify-center rounded-md bg-muted">
          <motion.div
            animate={reduce ? undefined : { scale: [1, 1.12] }}
            transition={{ ...IDLE, duration: 1.4 }}
            className="flex size-7 items-center justify-center rounded-full bg-background/80 text-muted-foreground"
          >
            <Play className="size-3 fill-current" />
          </motion.div>
        </div>
        <div className="flex flex-col gap-1.5 px-0.5">
          <motion.div
            animate={reduce ? undefined : { opacity: [1, 0.5] }}
            transition={{ ...IDLE, duration: 1.4 }}
            className="h-2.5 w-3/4 rounded bg-muted"
          />
          <motion.div
            animate={reduce ? undefined : { opacity: [0.7, 0.35] }}
            transition={{ ...IDLE, duration: 1.4, delay: 0.3 }}
            className="h-2 w-1/2 rounded bg-muted"
          />
        </div>
      </motion.div>
      {/* Fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-b from-background/0 via-background/60 to-background" />
    </div>
  );
}
