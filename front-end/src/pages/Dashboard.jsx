import { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export default function Dashboard({ user }) {
  const [stats, setStats] = useState({
    vehicles: 0,
    customers: 0,
    promotions: 0,
    activePromotions: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      const [vehiclesRes, customersRes, promotionsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/vehicles`, { headers }),
        axios.get(`${API_BASE_URL}/customers`, { headers }),
        axios.get(`${API_BASE_URL}/promotions`, { headers })
      ]);

      setStats({
        vehicles: vehiclesRes.data.length,
        customers: customersRes.data.length,
        promotions: promotionsRes.data.length,
        activePromotions: promotionsRes.data.filter(p => p.status === 'active').length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-indigo-600 font-semibold">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Welcome, {user?.username}!</h1>
        <p className="text-gray-600 mt-2">Promotion & Marketing System Dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Vehicles</p>
              <p className="text-3xl font-bold text-indigo-600 mt-2">{stats.vehicles}</p>
            </div>
            <div className="text-4xl text-indigo-100"></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Customers</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats.customers}</p>
            </div>
            <div className="text-4xl text-green-100"></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Promotions</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">{stats.promotions}</p>
            </div>
            <div className="text-4xl text-blue-100"></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Active Promotions</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">{stats.activePromotions}</p>
            </div>
            <div className="text-4xl text-orange-100"></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Start</h2>
        <p className="text-gray-600 mb-6">
          Navigate through the menu to manage vehicles, customers, and promotions. Generate reports to see comprehensive data about customer promotions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/vehicles" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition text-center font-medium">
            Manage Vehicles →
          </a>
          <a href="/customers" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition text-center font-medium">
            Manage Customers →
          </a>
          <a href="/promotions" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition text-center font-medium">
            Manage Promotions →
          </a>
        </div>
      </div>
    </div>
  );
}
