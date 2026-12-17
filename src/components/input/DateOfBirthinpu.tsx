"use client";

import { useState } from "react";
import { format, subYears } from "date-fns";
import { CalendarCheck } from "lucide-react";
import { cn } from "cn";

import { Calendar } from "@/components/stepper/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/stepper/ui/popover";
import { Field, FieldDescription, FieldLabel } from "@/components/stepper/ui/field";

type DateOfBirthinpuProps = {
  showValidationError?: boolean;
};

export const DateOfBirthinpu = ({ showValidationError = false }: DateOfBirthinpuProps) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Date>();
  const maxDate = subYears(new Date(), 13);

  return (
    <Field className="gap-1.5">
      <FieldLabel className="text-sm font-medium text-[#CAD5E2]" htmlFor="date-of-birth">
        Date of birth
      </FieldLabel>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id="date-of-birth"
          type="button"
          aria-invalid={showValidationError && !selected}
          className={cn(
            "relative flex h-11 w-full items-center rounded-md border border-[#CAD5E2] bg-transparent pl-10 pr-3 text-left text-sm outline-none focus-visible:ring-1 focus-visible:ring-[#CAD5E2]/50",
            showValidationError && !selected && "border-red-400 ring-1 ring-red-400/50",
          )}
        >
          <CalendarCheck className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#45556C]" />
          <span className={selected ? "text-white" : "text-[#45556C]"}>{selected ? format(selected, "PPP") : "Choose your birthday"}</span>
        </PopoverTrigger>

        <PopoverContent className="w-auto border border-[#CAD5E2] bg-[#34253F] p-0" align="start">
          <Calendar
            className="text-white"
            mode="single"
            captionLayout="dropdown"
            startMonth={new Date(1900, 0)}
            endMonth={maxDate}
            disabled={(date) => date > maxDate}
            defaultMonth={selected ?? maxDate}
            selected={selected}
            onSelect={(date) => {
              setSelected(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>

      <input type="hidden" name="dateOfBirth" value={selected ? format(selected, "yyyy-MM-dd") : ""} />
      <FieldDescription className="text-xs font-medium text-[#CAD5E2]/80">You must be 13 or older to join.</FieldDescription>
    </Field>
  );
};
