// CTA component
import React from 'react';
import Button from '../common/Button';

const CTA = () => {
  return (
    <section className="cta">
      <h2>Ready to Get Started?</h2>
      <p>Join now and find your perfect match</p>
      <Button variant="primary" size="large">
        Sign Up Free
      </Button>
    </section>
  );
};

export default CTA;
