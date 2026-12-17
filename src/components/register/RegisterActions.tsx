import { Button } from "@/components/stepper/ui/button";
import { MoveLeft, MoveRight } from "lucide-react";

type RegisterActionsProps = {
  step: 0 | 1 | 2 | 3;
  onBack?: () => void;
  isSubmitting?: boolean;
};

export const RegisterActions = ({ step, onBack, isSubmitting = false }: RegisterActionsProps) => {
  const isLastStep = step === 2;

  return (
    <div className="mt-3 flex w-full items-center gap-3">
      {step > 0 && (
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border-purple-300/30 bg-transparent px-4 text-white hover:bg-purple-400/10 hover:text-white sm:px-5"
        >
          <MoveLeft size={16} />
          <span>Back</span>
        </Button>
      )}

      <Button type="submit" disabled={isSubmitting} className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-purple-400 px-5 font-medium text-black hover:bg-purple-300">
        <span>{isSubmitting ? "Saving..." : isLastStep ? "Finish" : "Continue"}</span>
        <MoveRight size={16} />
      </Button>
    </div>
  );
};
