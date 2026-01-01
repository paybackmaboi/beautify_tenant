// ApplicationStepper component
import React from 'react';

const ApplicationStepper = ({ currentStep }) => {
  const steps = [
    'Personal Info',
    'Employment',
    'Income',
    'References',
    'Documents',
  ];

  return (
    <div className="application-stepper">
      {steps.map((step, index) => (
        <div
          key={index}
          className={`step ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
        >
          {step}
        </div>
      ))}
    </div>
  );
};

export default ApplicationStepper;
