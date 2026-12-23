import { BatteryFull, Signal, Wifi } from "lucide-react";

export function PreviewStatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-8 pt-4 text-[15px] font-semibold text-white">
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <Signal className="size-4" />
        <Wifi className="size-4" />
        <BatteryFull className="size-5" />
      </span>
    </div>
  );
}
