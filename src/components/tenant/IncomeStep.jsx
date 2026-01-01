// IncomeStep component
import React from 'react';
import Input from '../common/Input';
import Button from '../common/Button';

const IncomeStep = ({ formData, onChange, onNext, onBack }) => {
  return (
    <div className="income-step">
      <h3>Income Information</h3>
      <Input
        label="Monthly Income"
        type="number"
        name="monthlyIncome"
        value={formData.monthlyIncome}
        onChange={onChange}
        required
      />
      <Input
        label="Additional Income Sources"
        name="additionalIncome"
        value={formData.additionalIncome}
        onChange={onChange}
      />
      <div className="step-actions">
        <Button onClick={onBack} variant="secondary">
          Back
        </Button>
        <Button onClick={onNext} variant="primary">
          Next
        </Button>
      </div>
    </div>
  );
};

export default IncomeStep;
