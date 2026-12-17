import React from "react";
import { Input } from "@/components/ui/input";
import { Lock } from "lucide-react";

<div className="w-full max-w-127">
  <label htmlFor="password" className="block text-sm font-semibold mt-3 text-white">
    Password
  </label>
  <div className="relative mt-1.5 w-full">
    <Lock className="w-4 h-4 text-[#45556C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
    <Input id="password" type="password" placeholder="Create a strong password" className="w-full h-11 pl-10 border border-[#CAD5E2] bg-[#34253F] text-white" />
  </div>

  <label htmlFor="confirmPassword" className="block text-sm font-semibold mt-3 text-white">
    Confirm Password
  </label>
  <div className="relative mt-1.5 w-full">
    <Lock className="w-4 h-4 text-[#45556C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
    <Input id="confirmPassword" type="password" placeholder="Enter your password again" className="w-full h-11 pl-10 border border-[#CAD5E2] bg-[#34253F] text-white" />
  </div>
</div>;
export const PasswordInput = () => {
  return (
    <div className="w-full max-w-127">
      <label htmlFor="password" className="block text-sm font-semibold mt-3 text-white">
        Password
      </label>
      <div className="relative mt-1.5 w-full">
        <Lock className="w-4 h-4 text-[#45556C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <Input id="password" type="password" placeholder="Create a strong password" className="w-full h-11 pl-10 border border-[#CAD5E2]  text-white" />
      </div>

      <label htmlFor="confirmPassword" className="block text-sm font-semibold mt-3 text-white">
        Confirm Password
      </label>
      <div className="relative mt-1.5 w-full">
        <Lock className="w-4 h-4 text-[#45556C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <Input id="confirmPassword" type="password" placeholder="Enter your password again" className="w-full h-11 pl-10 border border-[#CAD5E2]  text-white" />
      </div>
    </div>
  );
};
