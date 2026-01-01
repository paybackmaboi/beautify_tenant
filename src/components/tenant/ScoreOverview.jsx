// ScoreOverview component
import React from 'react';

const ScoreOverview = ({ score }) => {
  return (
    <div className="score-overview">
      <h3>Your Tenant Score</h3>
      <div className="score-display">
        <span className="score-value">{score}</span>
        <span className="score-label">/ 100</span>
      </div>
      <div className="score-details">
        <p>Based on your financial history and references</p>
      </div>
    </div>
  );
};

export default ScoreOverview;
