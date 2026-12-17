import { Mail } from "lucide-react";
import { Input } from "@/components/stepper/ui/input";

type EmailInputProps = {
  value?: string;
  onChange?: (value: string) => void;
};

export const EmailInput = ({ value, onChange }: EmailInputProps) => {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <label htmlFor="email" className="text-sm font-medium text-[#CAD5E2]">
        Email address
      </label>

      <div className="relative w-full">
        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#45556C]" />
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="off"
          required
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder="example@gmail.com"
          className="h-11 w-full border border-[#CAD5E2] pl-10 text-white placeholder:text-[#45556C]"
        />
      </div>
    </div>
  );
};
