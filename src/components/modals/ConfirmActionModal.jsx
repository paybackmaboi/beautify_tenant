// ConfirmActionModal component
import React from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';

const ConfirmActionModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p>{message}</p>
      <div className="modal-actions">
        <Button onClick={onClose} variant="secondary">
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="primary">
          Confirm
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmActionModal;
