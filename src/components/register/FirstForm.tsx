import { EmailInput } from "../input/EmailInput";
import { NameInPut } from "../input/NameInPut";
import type { FormStep } from "@/components/stepper/Stepper";

type FirstFormProps = {
  step: FormStep;
};
export const FirstForm = ({ step }: FirstFormProps) => {
  return (
    <div>
      <div className="text-white text-sm mt-2">STEP {step} OF 3</div>
      <div className="text-white font-semibold text-2xl sm:text-[30px] mt-2">Let's start with you</div>
      <div className="text-sm text-white mt-2">A few details to make this space your own</div>
      <NameInPut />
      <EmailInput />
      <div className="text-white text-sm mt-5">A little connection starts with the right address.</div>
      <div className="mt-4"></div>
    </div>
  );
};
