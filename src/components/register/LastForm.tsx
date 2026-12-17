import type { FormStep } from "@/components/stepper/Stepper";
import { PhoneNumberInput } from "../input/PhoneNumberInput";
import { ProfileImageInput } from "../input/ProfileImageInput";
import { DateOfBirthinpu } from "../input/DateOfBirthinpu";

type LastFormProps = {
  step: FormStep;
};
export const LastForm = ({ step }: LastFormProps) => {
  return (
    <div>
      <div className="text-white text-sm mt-3">STEP 3 OF 3</div>
      <div className="text-white font-semibold text-2xl sm:text-[30px] mt-3">Make yourself at home.</div>
      <div className="text-white text-sm mt-3">The finishing touches. A little personality goes a long way.</div>
      <PhoneNumberInput />
      <DateOfBirthinpu />
      <ProfileImageInput />
    </div>
  );
};
