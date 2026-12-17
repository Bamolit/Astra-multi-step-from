import React from "react";
import { User } from "lucide-react";
import { Input } from "@/components/stepper/ui/input";

export const NameInPut = () => {
  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 mt-6">
        <div className="flex flex-col gap-1.5 w-full sm:flex-1">
          <label htmlFor="firstName" className="text-sm font-medium text-[#CAD5E2]">
            First name
          </label>
          <div className="relative w-full">
            <User className="w-4 h-4 text-[#45556C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input id="firstName" name="firstName" type="text" autoComplete="off" required placeholder="e.g. Alex" className="w-full h-11 pl-10  border-[#CAD5E2] border text-white" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 w-full sm:flex-1">
          <label htmlFor="lastName" className="text-sm font-medium text-[#CAD5E2]">
            Last name
          </label>
          <div className="relative w-full">
            <User className="w-4 h-4 text-[#45556C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input id="lastName" name="lastName" type="text" autoComplete="off" required placeholder="e.g. Morgan" className="w-full h-11 pl-10  border-[#CAD5E2] border text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};
