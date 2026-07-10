"use client";

import * as React from "react";

import { id } from "date-fns/locale";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar, Label, Popover, PopoverContent, PopoverTrigger } from "@/components/ui";


interface DatePickerFieldProps {
  type: "checkIn" | "checkOut";
  value: string;
  onChange: (val: string) => void;
  helperDate?: string;
}

export const DatePickerField = React.memo(({ type, value, onChange, helperDate }: DatePickerFieldProps) => {
  const isCheckIn = type === "checkIn";
  const labelText = isCheckIn ? "Check-in" : "Check-out";
  
  const parsedDate = value ? new Date(value) : undefined;

  const isDisabled = React.useCallback((date: Date) => {
    const today = new Date(new Date().setHours(0, 0, 0, 0));
    if (isCheckIn) {
      return date < today;
    }

    const parsedHelper = helperDate ? new Date(helperDate) : undefined;

    // Checkout tidak boleh sebelum hari ini atau sebelum/sama dengan tanggal check-in
    return date < today || (parsedHelper ? date <= parsedHelper : false);
  }, [isCheckIn, helperDate]);

  return (
    <div className="relative flex flex-1 flex-col px-4 py-2 hover:bg-accent/40 rounded-2xl md:rounded-none transition-colors group">
      <Label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <CalendarIcon className="h-3.5 w-3.5 text-primary" />
        {labelText}
      </Label>
      <Popover>
        <PopoverTrigger
          className="cursor-pointer mt-0.5 h-7 w-full inline-flex items-center justify-start text-left text-sm font-medium bg-transparent hover:bg-transparent text-foreground focus-visible:outline-none focus-visible:ring-0"
          aria-label={parsedDate ? `Tanggal ${labelText}: ${format(parsedDate, "dd MMMM yyyy", { locale: id })}` : `Pilih tanggal ${labelText}`}
        >
          {parsedDate ? (
            format(parsedDate, "dd MMM yyyy", { locale: id })
          ) : (
            <span className="text-muted-foreground/70 font-normal">Pilih tanggal</span>
          )}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 rounded-2xl" align="start">
          <Calendar
            mode="single"
            selected={parsedDate}
            onSelect={(date) => onChange(date ? date.toISOString() : "")}
            disabled={isDisabled}
          />
        </PopoverContent>
      </Popover>
      <div className="hidden md:block absolute right-0 top-1/4 h-1/2 w-px bg-border group-hover:bg-transparent transition-colors" />
    </div>
  );
});

DatePickerField.displayName = "DatePickerField";