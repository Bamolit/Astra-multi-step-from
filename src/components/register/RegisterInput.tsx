import { FirstForm } from "./FirstForm";
import { SecondForm } from "./SecondForm";
import { LastForm } from "./LastForm";
import { Success } from "./Success";

type RegisterInputProps = {
  step: 0 | 1 | 2 | 3;
};

export const RegisterInput = ({ step }: RegisterInputProps) => {
  if (step === 0) return <FirstForm step={1} />;
  if (step === 1) return <SecondForm step={2} />;
  if (step === 2) return <LastForm step={3} />;
  return <Success />;
};
