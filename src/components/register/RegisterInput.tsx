import { FirstForm } from "./FirstForm";
import { SecondForm } from "./SecondForm";
import { LastForm } from "./LastForm";
import { Success } from "./Success";

type RegisterInputProps = {
  step: 0 | 1 | 2 | 3;
  showValidationErrors: boolean;
};

export const RegisterInput = ({ step, showValidationErrors }: RegisterInputProps) => {
  if (step === 3) return <Success />;

  return (
    <>
      <div data-register-step="0" hidden={step !== 0}>
        <FirstForm step={1} />
      </div>
      <div data-register-step="1" hidden={step !== 1}>
        <SecondForm step={2} />
      </div>
      {step === 2 && (
        <div data-register-step="2">
          <LastForm step={3} showValidationErrors={showValidationErrors} />
        </div>
      )}
    </>
  );
};
