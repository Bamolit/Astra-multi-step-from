"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/stepper/ui/card";
import { Stepper, type FormStep } from "@/components/stepper/Stepper";
import { RegisterActions } from "@/components/register/RegisterActions";
import { RegisterInput } from "@/components/register/RegisterInput";
import { Lock } from "lucide-react";

export const RegisterForm = () => {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showValidationErrors, setShowValidationErrors] = useState(false);

  const handleBack = () => {
    const previousStep = step === 2 ? 1 : 0;
    setShowValidationErrors(false);
    setStep(previousStep);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");

    const form = event.currentTarget;
    const activeStep = form.querySelector<HTMLElement>(`[data-register-step="${step}"]`);
    if (!activeStep) return;

    const inputs = Array.from(activeStep.querySelectorAll<HTMLInputElement>("input"));
    const dateOfBirth = form.elements.namedItem("dateOfBirth");
    if (step === 2 && dateOfBirth instanceof HTMLInputElement && !dateOfBirth.value) {
      setShowValidationErrors(true);
      setSubmitError("Please select your date of birth.");
      return;
    }

    if (step === 1) {
      const password = activeStep.querySelector<HTMLInputElement>("#password");
      const confirmPassword = activeStep.querySelector<HTMLInputElement>("#confirmPassword");
      if (password && confirmPassword && password.value !== confirmPassword.value) {
        setShowValidationErrors(true);
        confirmPassword.setCustomValidity("Passwords do not match.");
        return;
      }
      confirmPassword?.setCustomValidity("");
    }

    const invalidInput = inputs.find((input) => input.type !== "file" && input.type !== "hidden" && !input.checkValidity());
    if (invalidInput) {
      setShowValidationErrors(true);
      return;
    }

    if (step < 2) {
      setShowValidationErrors(false);
      setStep((currentStep) => (currentStep + 1) as 1 | 2);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        body: new FormData(form),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Could not save your registration. Please try again.");
      }

      setStep(3);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not save your registration. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayStep = Math.min(step + 1, 3) as FormStep;

  return (
    <Card className="relative flex h-[620px] w-full max-w-136 flex-col gap-0 rounded-[20px] border-[#ddc2ff5c] bg-[#34253F]/35 py-0 backdrop-blur-xl backdrop-saturate-150">
      <CardContent className="flex h-full flex-col p-4 sm:p-6">
        <form
          className="register-form flex h-full w-full flex-col"
          data-show-validation-errors={showValidationErrors}
          onInput={(event) => {
            if (step !== 1 || !showValidationErrors) return;
            const password = event.currentTarget.querySelector<HTMLInputElement>("#password");
            const confirmPassword = event.currentTarget.querySelector<HTMLInputElement>("#confirmPassword");
            confirmPassword?.setCustomValidity(password?.value !== confirmPassword?.value ? "Passwords do not match." : "");
          }}
          onSubmit={handleSubmit}
          noValidate
        >
          <Stepper step={displayStep} />

          <div className="flex flex-1 flex-col">
            <RegisterInput step={step} showValidationErrors={showValidationErrors} />
          </div>

          {step < 3 && (
            <div className="mt-auto pt-3">
              <RegisterActions step={step} onBack={handleBack} isSubmitting={isSubmitting} />
              {submitError && (
                <p role="alert" className="mt-2 text-center text-sm text-red-200">
                  {submitError}
                </p>
              )}
              <div className="mt-2 flex items-center justify-center gap-2 text-sm text-white">
                <Lock size={12} />
                Progress is saved when you click Continue
              </div>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
};
