// RoleSelector component
import React, { useState } from 'react';
import Button from '../common/Button';

const RoleSelector = ({ onSelect }) => {
  const [selectedRole, setSelectedRole] = useState(null);

  const handleSelect = (role) => {
    setSelectedRole(role);
    onSelect(role);
  };

  return (
    <div className="role-selector">
      <h3>Select Your Role</h3>
      <div className="role-options">
        <Button
          onClick={() => handleSelect('tenant')}
          variant={selectedRole === 'tenant' ? 'primary' : 'secondary'}
        >
          Tenant
        </Button>
        <Button
          onClick={() => handleSelect('landlord')}
          variant={selectedRole === 'landlord' ? 'primary' : 'secondary'}
        >
          Landlord
        </Button>
      </div>
    </div>
  );
};

export default RoleSelector;
