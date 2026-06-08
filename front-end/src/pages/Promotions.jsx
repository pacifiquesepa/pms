import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export default function Promotions() {
  const [promotions, setPromotions] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    discount_type: 'fixed',
    discount_value: '',
    start_date: '',
    end_date: '',
    status: 'active'
  });
  const [assignData, setAssignData] = useState({
    promotion_id: '',
    vehicle_id: ''
  });

  useEffect(() => {
    fetchPromotions();
    fetchVehicles();
  }, []);

  const getToken = () => localStorage.getItem('token');

  const fetchPromotions = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/promotions`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setPromotions(response.data);
    } catch (error) {
      console.error('Error fetching promotions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchVehicles = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/vehicles`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setVehicles(response.data);
    } catch (error) {
      console.error('Error fetching vehicles:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAssignChange = (e) => {
    const { name, value } = e.target;
    setAssignData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_BASE_URL}/promotions/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${getToken()}` }
        });
        alert('Promotion updated successfully');
      } else {
        await axios.post(`${API_BASE_URL}/promotions`, formData, {
          headers: { Authorization: `Bearer ${getToken()}` }
        });
        alert('Promotion created successfully');
      }
      setFormData({
        title: '',
        description: '',
        discount_type: 'fixed',
        discount_value: '',
        start_date: '',
        end_date: '',
        status: 'active'
      });
      setEditingId(null);
      setShowForm(false);
      fetchPromotions();
    } catch (error) {
      alert(error.response?.data?.error || 'Error saving promotion');
    }
  };

  const handleAssignSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/promotion-vehicles`, assignData, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      alert('Promotion assigned to vehicle successfully');
      setAssignData({ promotion_id: '', vehicle_id: '' });
      setShowAssignForm(false);
    } catch (error) {
      alert(error.response?.data?.error || 'Error assigning promotion');
    }
  };

  const handleEdit = (promotion) => {
    setFormData(promotion);
    setEditingId(promotion.promotion_id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this promotion?')) {
      try {
        await axios.delete(`${API_BASE_URL}/promotions/${id}`, {
          headers: { Authorization: `Bearer ${getToken()}` }
        });
        alert('Promotion deleted successfully');
        fetchPromotions();
      } catch (error) {
        alert('Error deleting promotion');
      }
    }
  };

  const filteredPromotions = promotions.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Promotions</h1>
        <div className="space-x-2">
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({
                title: '',
                description: '',
                discount_type: 'fixed',
                discount_value: '',
                start_date: '',
                end_date: '',
                status: 'active'
              });
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            {showForm ? 'Cancel' : '+ Add Promotion'}
          </button>
          <button
            onClick={() => setShowAssignForm(!showAssignForm)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            {showAssignForm ? 'Cancel' : '🔗 Assign to Vehicle'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Promotion' : 'Add New Promotion'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="title"
              placeholder="Promotion Title"
              value={formData.title}
              onChange={handleChange}
              className="md:col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              className="md:col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 h-24"
            />
            <select
              name="discount_type"
              value={formData.discount_type}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="fixed">Fixed</option>
              <option value="percentage">Percentage</option>
              <option value="FLAT_RATE">Flat Rate</option>
              <option value="CASHBACK">Cashback</option>
              <option value="BUY_ONE_GET_ONE">Buy One Get One</option>
              <option value="bundle">Bundle</option>
              <option value="amount">Amount</option>
            </select>
            <input
              type="number"
              name="discount_value"
              placeholder="Discount Value"
              value={formData.discount_value}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
            <input
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
            <input
              type="date"
              name="end_date"
              value={formData.end_date}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="expired">Expired</option>
            </select>
            <button
              type="submit"
              className="md:col-span-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium"
            >
              {editingId ? 'Update Promotion' : 'Create Promotion'}
            </button>
          </form>
        </div>
      )}

      {showAssignForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Assign Promotion to Vehicle</h2>
          <form onSubmit={handleAssignSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              name="promotion_id"
              value={assignData.promotion_id}
              onChange={handleAssignChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              required
            >
              <option value="">Select Promotion</option>
              {promotions.map(p => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
            <select
              name="vehicle_id"
              value={assignData.vehicle_id}
              onChange={handleAssignChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              required
            >
              <option value="">Select Vehicle</option>
              {vehicles.map(v => (
                <option key={v.id} value={v.id}>
                  {v.brand} {v.model} ({v.plate_number})
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 font-medium"
            >
              Assign
            </button>
          </form>
        </div>
      )}

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search promotions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : filteredPromotions.length === 0 ? (
        <div className="text-center text-gray-500 py-8">No promotions found</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Title</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Type</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Value</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Start Date</th>
                <th className="border border-gray-300 px-4 py-2 text-left">End Date</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                <th className="border border-gray-300 px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPromotions.map(promotion => (
                <tr key={promotion.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2 font-medium">{promotion.title}</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">{promotion.description}</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">{promotion.discount_type}</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">{promotion.discount_value}</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">{new Date(promotion.start_date).toLocaleDateString()}</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">{new Date(promotion.end_date).toLocaleDateString()}</td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      promotion.status === 'active' ? 'bg-green-100 text-green-800' :
                      promotion.status === 'inactive' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {promotion.status}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(promotion)}
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(promotion.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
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
