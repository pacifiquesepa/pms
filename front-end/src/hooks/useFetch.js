import { useState, useCallback } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const useFetch = (endpoint) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getToken = () => localStorage.getItem('token');

  const fetch = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${getToken()}`
        },
        params
      };
      const response = await axios.get(`${API_BASE_URL}${endpoint}`, config);
      setData(response.data);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to fetch data';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  const create = useCallback(async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      };
      const response = await axios.post(`${API_BASE_URL}${endpoint}`, payload, config);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to create';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  const update = useCallback(async (id, payload) => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      };
      const response = await axios.put(`${API_BASE_URL}${endpoint}/${id}`, payload, config);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to update';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  const delete_ = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      };
      const response = await axios.delete(`${API_BASE_URL}${endpoint}/${id}`, config);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to delete';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  return {
    data,
    loading,
    error,
    fetch,
    create,
    update,
    delete: delete_
  };
};
