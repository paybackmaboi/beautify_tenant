// CompareApplicants component
import React from 'react';

const CompareApplicants = ({ applicants }) => {
  return (
    <div className="compare-applicants">
      <h3>Compare Applicants</h3>
      <div className="comparison-table">
        {applicants.map((applicant) => (
          <div key={applicant.id} className="applicant-column">
            <h4>{applicant.name}</h4>
            <p>Score: {applicant.score}</p>
            <p>Income: ${applicant.income}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompareApplicants;
