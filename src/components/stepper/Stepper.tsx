import { STEPS } from "../../../constants/steps";
import { StepIndicator } from "./StepIndicator";
import { StepLine } from "./StepLine";

export type FormStep = 1 | 2 | 3;

type StepperProps = {
  step: FormStep;
};

export const Stepper = ({ step }: StepperProps) => {
  const currentStep = step - 1;

  return (
    <div className="relative w-full">
      <div className="absolute top-4 left-7 right-4 flex h-0.5 z-0">
        <StepLine filled={currentStep >= 1} />
        <StepLine filled={currentStep >= 2} />
      </div>

      <div className="relative z-10 flex justify-between w-full">
        {STEPS.map(({ Icon, label }, index) => (
          <StepIndicator key={index} icon={Icon} label={label} number={index + 1} step={currentStep} />
        ))}
      </div>
    </div>
  );
};
