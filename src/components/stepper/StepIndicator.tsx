import { Check, LucideIcon } from "lucide-react";

type StepIndicatorProps = {
  label: string;
  icon: LucideIcon;
  step: number;
  number: number;
};

export const StepIndicator = ({ label, icon: Icon, number, step }: StepIndicatorProps) => {
  const isCompleted = step > number;
  const isActive = step === number;

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ease-in-out ${
          isCompleted || isActive ? "border-purple-400 bg-purple-400 text-black" : "border-[#CAD5E2]/40 bg-[#34253F] text-[#CAD5E2]"
        }`}
      >
        {isCompleted ? <Check size={14} /> : number}
      </div>

      <div className={`flex items-center gap-1.5 whitespace-nowrap text-xs ${isCompleted || isActive ? "text-white font-medium" : "text-[#CAD5E2]/70"}`}>
        <Icon size={13} className="shrink-0" />
        <span>{label}</span>
      </div>
    </div>
  );
};
