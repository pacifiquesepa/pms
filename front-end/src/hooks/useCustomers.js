import { useState, useCallback } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const useCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getToken = () => localStorage.getItem('token');

  const fetchCustomers = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${getToken()}`
        },
        params
      };
      const response = await axios.get(`${API_BASE_URL}/customers`, config);
      setCustomers(response.data);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to fetch customers';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createCustomer = useCallback(async (customerData) => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      };
      const response = await axios.post(`${API_BASE_URL}/customers`, customerData, config);
      setCustomers(prev => [...prev, { ...customerData, customer_id: response.data.customerId }]);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to create customer';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCustomer = useCallback(async (customerId, customerData) => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      };
      const response = await axios.put(`${API_BASE_URL}/customers/${customerId}`, customerData, config);
      setCustomers(prev => prev.map(c => c.customer_id === customerId ? { ...c, ...customerData } : c));
      return response.data;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to update customer';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCustomer = useCallback(async (customerId) => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      };
      const response = await axios.delete(`${API_BASE_URL}/customers/${customerId}`, config);
      setCustomers(prev => prev.filter(c => c.customer_id !== customerId));
      return response.data;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to delete customer';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    customers,
    loading,
    error,
    fetchCustomers,
    createCustomer,
    updateCustomer,
    deleteCustomer
  };
};
