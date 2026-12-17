import type { FormStep } from "@/components/stepper/Stepper";
import { PasswordInput } from "../input/PasswordInput";

type SecondFormProps = {
  step: FormStep;
};

export const SecondForm = ({ step }: SecondFormProps) => {
  return (
    <div className="flex flex-col">
      <div className="mt-3 text-sm text-white">STEP {step} OF 3</div>
      <div className="mt-2 text-2xl font-semibold text-white sm:text-[30px]">Keep it just yours.</div>
      <div className="mt-2 text-sm text-white">A strong password for everything that’s ahead.</div>

      <div className="mt-6 flex flex-col gap-4">
        <PasswordInput />
      </div>
    </div>
  );
};
