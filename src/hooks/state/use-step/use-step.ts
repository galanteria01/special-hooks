import { useCallback, useMemo, useState } from "react";

export interface UseStepActions {
  goToNextStep: () => void;
  goToPrevStep: () => void;
  reset: () => void;
  setStep: (step: number) => void;
  canGoToNextStep: boolean;
  canGoToPrevStep: boolean;
}

export default function useStep(
  maxStep: number
): [number, UseStepActions] {
  const [currentStep, setCurrentStep] = useState(1);

  const canGoToNextStep = currentStep + 1 <= maxStep;
  const canGoToPrevStep = currentStep - 1 >= 1;

  const setStep = useCallback(
    (step: number) => {
      const newStep = Math.min(Math.max(step, 1), maxStep);
      setCurrentStep(newStep);
    },
    [maxStep]
  );

  const goToNextStep = useCallback(() => {
    setCurrentStep((step) => (step + 1 <= maxStep ? step + 1 : step));
  }, [maxStep]);

  const goToPrevStep = useCallback(() => {
    setCurrentStep((step) => (step - 1 >= 1 ? step - 1 : step));
  }, []);

  const reset = useCallback(() => setCurrentStep(1), []);

  const actions = useMemo(
    () => ({
      goToNextStep,
      goToPrevStep,
      reset,
      setStep,
      canGoToNextStep,
      canGoToPrevStep,
    }),
    [
      goToNextStep,
      goToPrevStep,
      reset,
      setStep,
      canGoToNextStep,
      canGoToPrevStep,
    ]
  );

  return [currentStep, actions];
}
