import { Mail } from "lucide-react";
import { Input } from "@/components/ui/input";

export const EmailInput = () => {
  return (
    <div className="mt-4 flex w-full flex-col gap-1.5">
      <label htmlFor="email" className="text-sm font-medium text-[#CAD5E2]">
        Email address
      </label>

      <div className="relative w-full">
        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#45556C]" />
        <Input id="email" type="email" placeholder="example@gmail.com" className="h-11 w-full border border-[#CAD5E2] pl-10 text-white" />
      </div>
    </div>
  );
};
