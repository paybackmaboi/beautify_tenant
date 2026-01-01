// PersonalInfoStep component
import React from 'react';
import Input from '../common/Input';
import Button from '../common/Button';

const PersonalInfoStep = ({ formData, onChange, onNext }) => {
  return (
    <div className="personal-info-step">
      <h3>Personal Information</h3>
      <Input
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={onChange}
        required
      />
      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={onChange}
        required
      />
      <Input
        label="Phone"
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={onChange}
        required
      />
      <Button onClick={onNext} variant="primary">
        Next
      </Button>
    </div>
  );
};

export default PersonalInfoStep;
