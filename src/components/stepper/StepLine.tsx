import { cn } from "@/lib/utils";

type StepLineProps = {
  filled: boolean;
};

export const StepLine = ({ filled }: StepLineProps) => {
  return <div className={cn("flex-1 h-0.5 transition-colors duration-500 ease-in-out", filled ? "bg-purple-400" : "bg-gray-300")}></div>;
};
