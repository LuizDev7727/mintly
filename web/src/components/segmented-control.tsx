import type { LucideIcon } from "lucide-react";

type SegmentedControlOption<Value extends string> = {
  value: Value;
  label: string;
  icon: LucideIcon;
};

type SegmentedControlProps<Value extends string> = {
  label: string;
  value: Value;
  options: SegmentedControlOption<Value>[];
  // `origin` é o botão clicado, para quem precisa animar a partir dele (tema).
  onChange: (value: Value, origin: HTMLElement) => void;
};

export function SegmentedControl<Value extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps<Value>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center gap-0.5 rounded-full border bg-muted/40 p-0.5"
    >
      {options.map((option) => {
        const Icon = option.icon;

        return (
          <button
            key={option.value}
            type="button"
            aria-label={option.label}
            aria-pressed={value === option.value}
            data-active={value === option.value}
            onClick={(event) => onChange(option.value, event.currentTarget)}
            className="flex size-6 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground data-[active=true]:bg-background data-[active=true]:text-foreground data-[active=true]:shadow-sm"
          >
            <Icon className="size-3.5" />
          </button>
        );
      })}
    </div>
  );
}
