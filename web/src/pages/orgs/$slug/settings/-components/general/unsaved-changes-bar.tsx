import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { EASE_OUT } from "@/lib/ease";

type UnsavedChangesBarProps = {
  isVisible: boolean;
  isSaving: boolean;
  onCancel: () => void;
};

export function UnsavedChangesBar({
  isVisible,
  isSaving,
  onCancel,
}: UnsavedChangesBarProps) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
          className="sticky bottom-6 z-20 mt-auto"
        >
          <div
            role="status"
            className="flex items-center gap-3 rounded-xl border border-border bg-popover py-2.5 pr-2.5 pl-4 shadow-lg"
          >
            <Info className="size-4 shrink-0 text-muted-foreground" />
            <p className="flex-1 text-sm text-muted-foreground">
              Your changes haven&apos;t been saved
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isSaving}
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm" disabled={isSaving}>
              {isSaving && <Spinner />}
              Save changes
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
