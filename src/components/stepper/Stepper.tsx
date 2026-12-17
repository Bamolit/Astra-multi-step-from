import { STEPS } from "../../../constants/steps";
import { StepIndicator } from "./StepIndicator";
import { StepLine } from "./StepLine";

export type FormStep = 1 | 2 | 3;

type StepperProps = {
  step: FormStep;
};

export const Stepper = ({ step }: StepperProps) => {
  return (
    <div className="relative w-full">
      <div className="absolute left-8 right-8 top-4 z-0 flex h-0.5 -translate-y-1/2">
        <StepLine filled={step >= 2} />
        <StepLine filled={step >= 3} />
      </div>

      <div className="relative z-10 flex w-full justify-between">
        {STEPS.map(({ Icon, label }, index) => (
          <StepIndicator key={index} icon={Icon} label={label} number={index + 1} step={step} />
        ))}
      </div>
    </div>
  );
};
