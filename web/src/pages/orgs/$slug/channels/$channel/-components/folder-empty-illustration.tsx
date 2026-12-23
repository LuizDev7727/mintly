import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/ease";

const IDLE = { repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } as const;

export function FolderEmptyIllustration() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? undefined : { opacity: 0, y: 12 }}
      animate={reduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="relative h-32 w-52"
      aria-hidden="true"
    >
      {/* Folder tab */}
      <div className="absolute top-3 left-0 h-6 w-20 rounded-t-lg border border-b-0 border-border bg-muted" />
      {/* Folder back */}
      <div className="absolute inset-x-0 top-8 bottom-0 rounded-lg rounded-tl-none border border-border bg-muted/60 dark:bg-muted/30" />
      {/* Placeholder slot (dashed), waiting for a post */}
      <motion.div
        animate={reduce ? undefined : { opacity: [1, 0.4], x: [-3, 3] }}
        transition={{ ...IDLE, duration: 2.2 }}
        className="absolute inset-x-6 top-5 flex h-16 items-center gap-3 rounded-lg border border-dashed border-muted-foreground/30 bg-background/60 px-3"
      >
        <div className="aspect-video h-9 shrink-0 rounded-sm bg-muted" />
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="h-2.5 w-3/4 rounded bg-muted" />
          <div className="h-2 w-1/2 rounded bg-muted" />
        </div>
      </motion.div>
      {/* Folder front */}
      <div className="absolute inset-x-0 top-[4.75rem] bottom-0 rounded-lg border border-border bg-background shadow-sm" />
      {/* Fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-linear-to-b from-background/0 to-background" />
    </motion.div>
  );
}
