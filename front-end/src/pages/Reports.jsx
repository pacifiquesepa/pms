import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export default function Reports() {
  const [reportType, setReportType] = useState('customer-promotions');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getToken = () => localStorage.getItem('token');

  const fetchReport = async (type) => {
    setLoading(true);
    try {
      const endpoint = type === 'customer-promotions' ? '/reports/customer-promotions' :
                      type === 'vehicle-promotions' ? '/reports/vehicle-promotions' :
                      type === 'performance' ? '/reports/promotion-performance' :
                      type === 'all-customers' ? '/reports/all-customers' :
                      '/reports/all-promotions';
      
      const response = await axios.get(`${API_BASE_URL}${endpoint}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setReportData(response.data);
    } catch (error) {
      console.error('Error fetching report:', error);
      alert('Error loading report');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport(reportType);
  }, [reportType]);

  const handlePrint = () => {
    window.print();
  };

  const renderReportTable = () => {
    if (!reportData?.data) return null;

    const data = reportData.data;
    if (data.length === 0) return <p className="text-gray-600">No data available</p>;

    const columns = Object.keys(data[0]);

    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gray-200">
            <tr>
              {columns.map(col => (
                <th key={col} className="border border-gray-300 px-4 py-2 text-left font-semibold">
                  {col.replace(/_/g, ' ').toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                {columns.map(col => (
                  <td key={col} className="border border-gray-300 px-4 py-2">
                    {typeof row[col] === 'boolean' ? (row[col] ? 'Yes' : 'No') :
                     row[col] instanceof Date ? new Date(row[col]).toLocaleDateString() :
                     row[col]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Reports</h1>
        <button
          onClick={handlePrint}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 font-medium print:hidden"
        >
          🖨️ Print Report
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">Select Report Type</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <button
            onClick={() => setReportType('customer-promotions')}
            className={`p-3 rounded-lg font-medium transition ${
              reportType === 'customer-promotions'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            Customer Promotions
          </button>
          <button
            onClick={() => setReportType('vehicle-promotions')}
            className={`p-3 rounded-lg font-medium transition ${
              reportType === 'vehicle-promotions'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            Vehicle Promotions
          </button>
          <button
            onClick={() => setReportType('performance')}
            className={`p-3 rounded-lg font-medium transition ${
              reportType === 'performance'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            Promotion Performance
          </button>
          <button
            onClick={() => setReportType('all-customers')}
            className={`p-3 rounded-lg font-medium transition ${
              reportType === 'all-customers'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            All Customers
          </button>
          <button
            onClick={() => setReportType('all-promotions')}
            className={`p-3 rounded-lg font-medium transition ${
              reportType === 'all-promotions'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            All Promotions
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-indigo-600 font-semibold">Loading report...</p>
        </div>
      ) : reportData ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">{reportData.reportTitle}</h2>
            <p className="text-gray-600 text-sm">
              Generated: {new Date(reportData.generatedAt).toLocaleString()}
            </p>
            {reportData.totalRecords && (
              <p className="text-gray-600 text-sm">Total Records: {reportData.totalRecords}</p>
            )}
            {reportData.totalCustomers && (
              <>
                <p className="text-gray-600 text-sm">Total Customers: {reportData.totalCustomers}</p>
                <p className="text-gray-600 text-sm">Active Customers: {reportData.activeCustomers}</p>
              </>
            )}
            {reportData.totalPromotions && (
              <>
                <p className="text-gray-600 text-sm">Total Promotions: {reportData.totalPromotions}</p>
                <p className="text-gray-600 text-sm">Active Promotions: {reportData.activePromotions}</p>
              </>
            )}
          </div>

          {renderReportTable()}
        </div>
      ) : null}
    </div>
  );
}
