// src/components/PropertyCard.js
import React from "react";

const PropertyCard = ({ property, onView }) => {
  return (
    <div className="card">
      <img src={property.image} alt={property.name} />
      <h3>{property.name}</h3>
      <p>{property.type} | {property.location}</p>
      <p>₹{property.price}</p>
      <p>{property.description.substring(0, 50)}...</p>
      <button onClick={() => onView(property)}>View</button>
    </div>
  );
};

export default PropertyCard;
