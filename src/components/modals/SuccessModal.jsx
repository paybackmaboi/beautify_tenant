// SuccessModal component
import React from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';

const SuccessModal = ({ isOpen, onClose, title, message }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p>{message}</p>
      <Button onClick={onClose} variant="primary">
        OK
      </Button>
    </Modal>
  );
};

export default SuccessModal;
