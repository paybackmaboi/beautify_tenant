// ApplicationPage component
import React from 'react';
import ApplicationStepper from '../components/tenant/ApplicationStepper';
import PersonalInfoStep from '../components/tenant/PersonalInfoStep';
import EmploymentStep from '../components/tenant/EmploymentStep';
import IncomeStep from '../components/tenant/IncomeStep';
import ReferencesStep from '../components/tenant/ReferencesStep';
import DocumentUpload from '../components/tenant/DocumentUpload';

const ApplicationPage = () => {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [formData, setFormData] = React.useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    console.log('Application submitted:', formData);
  };

  return (
    <div className="application-page">
      <h2>Rental Application</h2>
      <ApplicationStepper currentStep={currentStep} />

      {currentStep === 0 && (
        <PersonalInfoStep
          formData={formData}
          onChange={handleChange}
          onNext={handleNext}
        />
      )}

      {currentStep === 1 && (
        <EmploymentStep
          formData={formData}
          onChange={handleChange}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {currentStep === 2 && (
        <IncomeStep
          formData={formData}
          onChange={handleChange}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {currentStep === 3 && (
        <ReferencesStep
          formData={formData}
          onChange={handleChange}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {currentStep === 4 && (
        <DocumentUpload
          onUpload={() => {}}
          onBack={handleBack}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default ApplicationPage;
