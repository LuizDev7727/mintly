import { TriangleAlert } from "lucide-react";
import { Separator } from "@/components/ui/separator";

type DangerZoneProps = {
  title: string;
  description: string;
  warning: string;
  hint: string;
  children: React.ReactNode;
};

export function DangerZone({
  title,
  description,
  warning,
  hint,
  children,
}: DangerZoneProps) {
  return (
    <>
      <Separator />
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-destructive/10 text-destructive">
            <TriangleAlert className="size-4" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="text-sm font-medium">{warning}</p>
            <p className="text-sm text-muted-foreground">{hint}</p>
          </div>
          {children}
        </div>
      </section>
    </>
  );
}
