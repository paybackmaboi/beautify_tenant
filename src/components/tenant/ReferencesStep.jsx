// ReferencesStep component
import React from 'react';
import Input from '../common/Input';
import Button from '../common/Button';

const ReferencesStep = ({ formData, onChange, onNext, onBack }) => {
  return (
    <div className="references-step">
      <h3>References</h3>
      <Input
        label="Previous Landlord Name"
        name="previousLandlord"
        value={formData.previousLandlord}
        onChange={onChange}
      />
      <Input
        label="Previous Landlord Contact"
        name="previousLandlordContact"
        value={formData.previousLandlordContact}
        onChange={onChange}
      />
      <Input
        label="Personal Reference"
        name="personalReference"
        value={formData.personalReference}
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

export default ReferencesStep;
