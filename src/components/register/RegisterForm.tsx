"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Stepper, type FormStep } from "@/components/stepper/Stepper";
import { RegisterActions } from "@/components/register/RegisterActions";
import { FirstForm } from "@/components/register/FirstForm";
import { SecondForm } from "./SecondForm";
import { LastForm } from "./LastForm";

export const RegisterForm = () => {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  const handleBack = () => {
    const previousStep = step === 2 ? 1 : 0;
    setStep(previousStep);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextStep = step === 0 ? 1 : step === 1 ? 2 : 3;
    setStep(nextStep);
  };

  const displayStep = Math.min(step + 1, 3) as FormStep;

  return (
    <Card className="relative w-full min-h-117.5 max-w-136 gap-0 rounded-[20px] border-[#ddc2ff5c] bg-[#34253F]/35 py-0 backdrop-blur-xl backdrop-saturate-150">
      <CardContent className="p-4 sm:p-6">
        <form className="flex w-full flex-col" onSubmit={handleSubmit}>
          <Stepper step={displayStep} />
          {step === 0 && <FirstForm step={1} />}
          {step === 1 && <SecondForm step={2} />}
          {step === 2 && <LastForm step={3} />}
          <RegisterActions step={step} onBack={handleBack} />
        </form>
      </CardContent>
    </Card>
  );
};
