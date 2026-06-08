import React, { useState, useEffect } from 'react';
import { useFetch } from '../hooks';

export default function Vehicles() {
  const vehiclesAPI = useFetch('/vehicles');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [formData, setFormData] = useState({
    plate_number: '',
    brand: '',
    model: '',
    year: '',
    vehicle_type: '',
    purchase_price: '',
    status: 'available'
  });

  useEffect(() => {
    fetchVehicles();
  }, [searchTerm, filterStatus]);

  const fetchVehicles = async () => {
    const params = {};
    if (searchTerm) params.search = searchTerm;
    if (filterStatus) params.status = filterStatus;
    await vehiclesAPI.fetch(params);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await vehiclesAPI.update(editingId, formData);
        alert('Vehicle updated successfully');
      } else {
        await vehiclesAPI.create(formData);
        alert('Vehicle created successfully');
      }
      resetForm();
      await fetchVehicles();
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleEdit = (vehicle) => {
    setFormData(vehicle);
    setEditingId(vehicle.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        await vehiclesAPI.delete(id);
        alert('Vehicle deleted successfully');
        await fetchVehicles();
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      plate_number: '',
      brand: '',
      model: '',
      year: '',
      vehicle_type: '',
      purchase_price: '',
      status: 'available'
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Vehicles Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          {showForm ? 'Cancel' : 'Add Vehicle'}
        </button>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by plate, brand, or model..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
        >
          <option value="">All Status</option>
          <option value="available">Available</option>
          <option value="rented">Rented</option>
          <option value="maintenance">Maintenance</option>
          <option value="sold">Sold</option>
        </select>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="plate_number"
              placeholder="Plate Number"
              value={formData.plate_number}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="text"
              name="brand"
              placeholder="Brand"
              value={formData.brand}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="text"
              name="model"
              placeholder="Model"
              value={formData.model}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="number"
              name="year"
              placeholder="Year"
              value={formData.year}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="text"
              name="vehicle_type"
              placeholder="Vehicle Type (e.g., SUV, Sedan)"
              value={formData.vehicle_type}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="number"
              step="0.01"
              name="purchase_price"
              placeholder="Purchase Price"
              value={formData.purchase_price}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            {editingId && (
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="available">Available</option>
                <option value="rented">Rented</option>
                <option value="maintenance">Maintenance</option>
                <option value="sold">Sold</option>
              </select>
            )}
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 md:col-span-2"
            >
              {editingId ? 'Update Vehicle' : 'Create Vehicle'}
            </button>
          </form>
        </div>
      )}

      {/* Table */}
      {vehiclesAPI.loading ? (
        <p className="text-center">Loading...</p>
      ) : vehiclesAPI.data.length === 0 ? (
        <p className="text-center text-gray-500">No vehicles found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2">Plate</th>
                <th className="border border-gray-300 px-4 py-2">Brand</th>
                <th className="border border-gray-300 px-4 py-2">Model</th>
                <th className="border border-gray-300 px-4 py-2">Year</th>
                <th className="border border-gray-300 px-4 py-2">Type</th>
                <th className="border border-gray-300 px-4 py-2">Price</th>
                <th className="border border-gray-300 px-4 py-2">Status</th>
                <th className="border border-gray-300 px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehiclesAPI.data.map(vehicle => (
                <tr key={vehicle.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">{vehicle.plate_number}</td>
                  <td className="border border-gray-300 px-4 py-2">{vehicle.brand}</td>
                  <td className="border border-gray-300 px-4 py-2">{vehicle.model}</td>
                  <td className="border border-gray-300 px-4 py-2">{vehicle.year}</td>
                  <td className="border border-gray-300 px-4 py-2">{vehicle.vehicle_type}</td>
                  <td className="border border-gray-300 px-4 py-2">${vehicle.purchase_price}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className={`px-2 py-1 rounded text-sm ${
                      vehicle.status === 'available' ? 'bg-green-200' :
                      vehicle.status === 'rented' ? 'bg-blue-200' :
                      vehicle.status === 'maintenance' ? 'bg-yellow-200' :
                      'bg-gray-200'
                    }`}>
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <button
                      onClick={() => handleEdit(vehicle)}
                      className="bg-blue-500 text-white px-3 py-1 rounded mr-2 hover:bg-blue-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(vehicle.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
