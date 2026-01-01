// TenantCard component
import React from 'react';
import Button from '../common/Button';

const TenantCard = ({ tenant }) => {
  return (
    <div className="tenant-card">
      <div className="tenant-info">
        <h4>{tenant.name}</h4>
        <p>Score: {tenant.score}</p>
      </div>
      <Button variant="primary" size="small">
        View Profile
      </Button>
    </div>
  );
};

export default TenantCard;
