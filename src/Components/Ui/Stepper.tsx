interface StepperProps {
  totalSteps: number;
  currentStep: number;
}

export const Stepper = ({ totalSteps, currentStep }: StepperProps) => {
  return (
    <div className="flex justify-center gap-2 mb-12">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`h-2 rounded-full transition-all duration-300 ${
            index === currentStep ? "w-10 bg-brand-pink" : "w-2 bg-gray-200"
          }`}
        />
      ))}
    </div>
  );
};