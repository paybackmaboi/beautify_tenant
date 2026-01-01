// EmploymentStep component
import React from 'react';
import Input from '../common/Input';
import Button from '../common/Button';

const EmploymentStep = ({ formData, onChange, onNext, onBack }) => {
  return (
    <div className="employment-step">
      <h3>Employment Information</h3>
      <Input
        label="Employer Name"
        name="employer"
        value={formData.employer}
        onChange={onChange}
        required
      />
      <Input
        label="Job Title"
        name="jobTitle"
        value={formData.jobTitle}
        onChange={onChange}
        required
      />
      <Input
        label="Years at Current Job"
        type="number"
        name="yearsEmployed"
        value={formData.yearsEmployed}
        onChange={onChange}
        required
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

export default EmploymentStep;
