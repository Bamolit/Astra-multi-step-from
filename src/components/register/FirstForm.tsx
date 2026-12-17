import { EmailInput } from "../input/EmailInput";
import { NameInPut } from "../input/NameInPut";
import type { FormStep } from "@/components/stepper/Stepper";

type FirstFormProps = {
  step: FormStep;
};

export const FirstForm = ({ step }: FirstFormProps) => {
  return (
    <div className="flex flex-col">
      <div className="mt-3 text-sm text-white">STEP {step} OF 3</div>
      <div className="mt-2 text-2xl font-semibold text-white sm:text-[30px]">Let&apos;s start with you</div>
      <div className="mt-2 text-sm text-white">A few details to make this space your own</div>

      <div className="mt-6 flex flex-col gap-4">
        <NameInPut />
        <EmailInput />
      </div>

      <div className="mt-5 text-sm text-white">A little connection starts with the right address.</div>
    </div>
  );
};
