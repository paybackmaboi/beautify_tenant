// ApplicationReview component
import React from 'react';
import Button from '../common/Button';

const ApplicationReview = ({ application }) => {
  return (
    <div className="application-review">
      <h3>Application Review</h3>
      <div className="application-details">
        <p>Applicant: {application.applicantName}</p>
        <p>Score: {application.score}</p>
        <Button variant="primary">
          Approve
        </Button>
        <Button variant="secondary">
          Reject
        </Button>
      </div>
    </div>
  );
};

export default ApplicationReview;
