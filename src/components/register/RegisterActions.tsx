import { Button } from "@/components/ui/button";
import { MoveLeft, MoveRight } from "lucide-react";

type RegisterActionsProps = {
  step: 0 | 1 | 2 | 3;
  onBack?: () => void;
};

export const RegisterActions = ({ step, onBack }: RegisterActionsProps) => {
  const isLastStep = step === 3;

  return (
    <div className="flex w-full items-center gap-3 mt-3 ">
      {step > 0 && (
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="w-[20%] h-11 flex items-center justify-center gap-2 rounded-lg border-purple-300/30 bg-transparent text-white hover:bg-purple-400/10 hover:text-white"
        >
          <MoveLeft size={16} />
          Back
        </Button>
      )}

      <Button type="submit" className={`${step > 0 ? "w-[80%]" : "w-full"} h-11 flex items-center justify-center gap-2 rounded-lg bg-purple-400 text-black font-medium hover:bg-purple-300`}>
        {isLastStep ? "Finish" : "Continue"}
        <MoveRight size={16} />
      </Button>
    </div>
  );
};
