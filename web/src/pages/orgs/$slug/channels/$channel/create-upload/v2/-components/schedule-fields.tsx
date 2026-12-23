import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import dayjs from "dayjs";
import { Calendar as CalendarIcon, Clock } from "lucide-react";

type ScheduleFieldsProps = {
  date: Date | null;
  time: string;
  error: string | null;
  onDateChange: (date: Date | null) => void;
  onTimeChange: (time: string) => void;
};

// De meia em meia hora, o suficiente para agendar sem digitar.
const TIME_OPTIONS = Array.from({ length: 48 }, (_, index) => {
  const hours = String(Math.floor(index / 2)).padStart(2, "0");
  return `${hours}:${index % 2 === 0 ? "00" : "30"}`;
});

export function ScheduleFields({
  date,
  time,
  error,
  onDateChange,
  onTimeChange,
}: ScheduleFieldsProps) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium">Schedule</p>
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              data-invalid={error !== null}
              className="justify-start font-normal data-[invalid=true]:border-destructive"
            >
              <CalendarIcon />
              {date ? dayjs(date).format("MMM D, YYYY") : "Pick a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date ?? undefined}
              onSelect={(selected) => onDateChange(selected ?? null)}
              disabled={{ before: new Date() }}
            />
          </PopoverContent>
        </Popover>

        <Select value={time} onValueChange={onTimeChange}>
          <SelectTrigger className="w-28">
            <Clock className="size-4 text-muted-foreground" />
            <span className="mr-auto">
              <SelectValue />
            </span>
          </SelectTrigger>
          <SelectContent className="max-h-60">
            {TIME_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
