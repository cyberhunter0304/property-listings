// src/components/PropertyModal.js
import React from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

const PropertyModal = ({ isOpen, onClose, property }) => {
  if (!property) return null;

  return (
    <Modal isOpen={isOpen} onRequestClose={onClose}>
      <h2>{property.name}</h2>
      <img src={property.image} alt={property.name} />
      <p>Type: {property.type}</p>
      <p>Location: {property.location}</p>
      <p>Price: ₹{property.price}</p>
      <p>{property.description}</p>
      <button onClick={onClose}>Close</button>
    </Modal>
  );
};

export default PropertyModal;
