// DocumentUpload component
import React from 'react';
import Button from '../common/Button';

const DocumentUpload = ({ onUpload, onBack, onSubmit }) => {
  return (
    <div className="document-upload">
      <h3>Upload Documents</h3>
      <div className="upload-area">
        <p>Drag and drop files here or click to browse</p>
        <Button onClick={onUpload} variant="secondary">
          Upload Files
        </Button>
      </div>
      <div className="step-actions">
        <Button onClick={onBack} variant="secondary">
          Back
        </Button>
        <Button onClick={onSubmit} variant="primary">
          Submit Application
        </Button>
      </div>
    </div>
  );
};

export default DocumentUpload;
