import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckSquare } from "lucide-react";
import { parseAsArrayOf, parseAsString, useQueryState } from "nuqs";
import { Button } from "@/components/ui/button";
import { EASE_OUT } from "@/lib/ease";
import { MoveToFolderButton } from "./move-to-folder-button";

export function PostsSelectionBar() {
  const reduce = useReducedMotion();

  const [postsSelected, setPostsSelected] = useQueryState(
    "rows",
    parseAsArrayOf(parseAsString).withDefault([]),
  );

  const hasSelection = postsSelected.length > 0;

  function handleClear() {
    setPostsSelected([]);
  }

  return (
    <AnimatePresence>
      {hasSelection && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
        >
          <div
            role="toolbar"
            aria-label="Selected posts actions"
            className="pointer-events-auto flex items-center gap-3 rounded-xl border border-border bg-popover py-2 pr-2 pl-4 shadow-lg"
          >
            <div className="flex items-center gap-2 text-sm font-medium">
              <CheckSquare className="size-4 text-muted-foreground" />
              <span>{postsSelected.length} selected</span>
            </div>
            <div className="h-5 w-px bg-border" />
            <div className="flex items-center gap-1">
              <MoveToFolderButton />
              <Button variant="ghost" size="sm" onClick={handleClear}>
                Clear
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
