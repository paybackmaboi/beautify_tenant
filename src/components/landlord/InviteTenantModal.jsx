// InviteTenantModal component
import React, { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';

const InviteTenantModal = ({ isOpen, onClose, onInvite }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onInvite(email);
    setEmail('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Invite Tenant">
      <form onSubmit={handleSubmit}>
        <Input
          label="Tenant Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" variant="primary">
          Send Invite
        </Button>
      </form>
    </Modal>
  );
};

export default InviteTenantModal;
