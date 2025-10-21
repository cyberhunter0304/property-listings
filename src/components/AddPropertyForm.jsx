// src/components/AddPropertyForm.js
import React, { useState } from "react";
import axios from "axios";

const AddPropertyForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    location: "",
    price: "",
    description: "",
    image: "https://via.placeholder.com/150"
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post("http://localhost:5000/properties", formData);
    onAdd();
    setFormData({
      name: "",
      type: "",
      location: "",
      price: "",
      description: "",
      image: "https://via.placeholder.com/150"
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
      <input name="type" value={formData.type} onChange={handleChange} placeholder="Type" required />
      <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" required />
      <input name="price" value={formData.price} onChange={handleChange} placeholder="Price" required />
      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" required />
      <button type="submit">Add Property</button>
    </form>
  );
};

export default AddPropertyForm;
