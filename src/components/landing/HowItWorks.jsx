// HowItWorks component
import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: 'Sign Up',
      description: 'Create your account in minutes',
    },
    {
      number: 2,
      title: 'Complete Profile',
      description: 'Fill in your details and preferences',
    },
    {
      number: 3,
      title: 'Find Matches',
      description: 'Discover potential tenants or properties',
    },
  ];

  return (
    <section className="how-it-works">
      <h2>How It Works</h2>
      <div className="steps-container">
        {steps.map((step) => (
          <div key={step.number} className="step-card">
            <div className="step-number">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
