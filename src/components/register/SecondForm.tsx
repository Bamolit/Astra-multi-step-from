import type { FormStep } from "@/components/stepper/Stepper";
import { PasswordInput } from "../input/PasswordInput";
import { ProfileImageInput } from "../input/ProfileImageInput";
type SecondFormProps = {
  step: FormStep;
};

export const SecondForm = ({ step }: SecondFormProps) => {
  return (
    <div>
      <div className="text-white text-sm mt-3">STEP 2 OF 3</div>
      <div className="text-white font-semibold text-2xl sm:text-[30px] mt-3">Keep it just yours.</div>
      <div className="text-white text-sm mt-3 mb-6">A strong password for everything that’s ahead.</div>
      <PasswordInput />
      <ProfileImageInput />
    </div>
  );
};
