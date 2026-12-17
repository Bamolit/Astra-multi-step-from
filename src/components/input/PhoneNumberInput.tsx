import { Phone } from "lucide-react";
import React from "react";
import { Input } from "@/components/stepper/ui/input";

export const PhoneNumberInput = () => {
  return (
    <div className="flex flex-col gap-1.5 w-full mt-3">
      <label htmlFor="phoneNumber" className="text-sm font-semibold text-white">
        Phone number
      </label>
      <div className="relative w-full">
        <Phone className="w-4 h-4 text-[#45556C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <Input id="phoneNumber" name="phoneNumber" type="tel" autoComplete="tel" required placeholder="99112233" className="w-full h-11 pl-10  border-[#CAD5E2] border text-white" />
      </div>
    </div>
  );
};
