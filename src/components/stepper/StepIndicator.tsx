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
        className={`
          relative z-10 flex items-center justify-center
          w-8 h-8 rounded-full border
          transition-all duration-300 ease-in-out
          ${isCompleted || isActive ? "bg-purple-400 border-purple-400 text-black" : "bg-white border-gray-300 text-gray-600"}
        `}
      >
        {isCompleted ? <Check size={14} /> : number}
      </div>

      <div className="flex items-center gap-1.5 whitespace-nowrap text-xs">
        <Icon size={13} className="text-slate-500 shrink-0" />
        <span>{label}</span>
      </div>
    </div>
  );
};
