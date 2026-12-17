import { CircleCheck } from "lucide-react";
import { Button } from "@/components/stepper/ui/button";

type SuccessProps = {
  onContinue?: () => void;
};

export const Success = ({ onContinue }: SuccessProps) => {
  return (
    <div className="flex h-full min-h-[380px] flex-col items-center justify-center gap-3 px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-purple-300/30 bg-purple-400/20 text-purple-300">
        <CircleCheck className="h-9 w-9" />
      </div>

      <h2 className="mt-1 text-2xl font-semibold text-white">You&apos;re all set</h2>
      <p className="max-w-xs text-sm text-[#CAD5E2]">Your profile has been created</p>

      {onContinue && (
        <Button type="button" onClick={onContinue} className="mt-4 h-11 w-full max-w-60 rounded-lg bg-purple-400 font-medium text-black hover:bg-purple-300">
          Browse Movies
        </Button>
      )}
    </div>
  );
};
