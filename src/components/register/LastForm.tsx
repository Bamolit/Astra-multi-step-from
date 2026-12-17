import type { FormStep } from "@/components/stepper/Stepper";
import { PhoneNumberInput } from "../input/PhoneNumberInput";
import { ProfileImageInput } from "../input/ProfileImageInput";
import { DateOfBirthinpu } from "../input/DateOfBirthinpu";

type LastFormProps = {
  step: FormStep;
  showValidationErrors: boolean;
};

export const LastForm = ({ step, showValidationErrors }: LastFormProps) => {
  return (
    <div className="flex flex-col">
      <div className="mt-2 text-xs font-medium tracking-wide text-[#CAD5E2]">STEP {step} OF 3</div>
      <div className="mt-1 text-2xl font-semibold text-white sm:text-[28px]">Make yourself at home.</div>
      <div className="mt-1 text-sm text-[#CAD5E2]">The finishing touches. A little personality goes a long way.</div>

      <div className="mt-4 flex flex-col gap-3">
        <PhoneNumberInput />
        <DateOfBirthinpu showValidationError={showValidationErrors} />
        <ProfileImageInput />
      </div>
    </div>
  );
};
