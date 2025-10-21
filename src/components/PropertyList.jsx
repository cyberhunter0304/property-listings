// src/components/PropertyList.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import PropertyCard from "./PropertyCard";
import PropertyModal from "./PropertyModal";
import AddPropertyForm from "./AddPropertyForm";

const PropertyList = () => {
  const [properties, setProperties] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const fetchProperties = async () => {
    const res = await axios.get("http://localhost:5000/properties");
    setProperties(res.data);
    setFiltered(res.data);
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleView = property => {
    setSelectedProperty(property);
    setModalOpen(true);
  };

  const handleFilter = () => {
    let temp = properties.filter(p =>
      (typeFilter === "" || p.type.toLowerCase() === typeFilter.toLowerCase()) &&
      (p.name.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()))
    );
    setFiltered(temp);
  };

  useEffect(() => {
    handleFilter();
  }, [search, typeFilter, properties]);

  return (
    <div>
      <h1>Property Listings</h1>
      
      <div>
        <input placeholder="Search by name/location" value={search} onChange={e => setSearch(e.target.value)} />
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
        </select>
      </div>

      <AddPropertyForm onAdd={fetchProperties} />

      <div className="cards-container">
        {filtered.map(property => (
          <PropertyCard key={property.id} property={property} onView={handleView} />
        ))}
      </div>

      <PropertyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} property={selectedProperty} />
    </div>
  );
};

export default PropertyList;
