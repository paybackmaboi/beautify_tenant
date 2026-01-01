// Features component
import React from 'react';

const Features = () => {
  const features = [
    {
      title: 'Tenant Screening',
      description: 'Comprehensive background checks for peace of mind',
    },
    {
      title: 'Easy Applications',
      description: 'Streamlined application process for tenants',
    },
    {
      title: 'Secure Matching',
      description: 'Find the perfect match with our algorithm',
    },
  ];

  return (
    <section className="features">
      <h2>Our Features</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
