import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="text-2xl font-bold">
             SwiftWheels
          </Link>

          <div className="hidden md:flex space-x-6">
            <Link to="/dashboard" className="hover:text-indigo-200 transition font-medium">
              Dashboard
            </Link>
            <Link to="/vehicles" className="hover:text-indigo-200 transition font-medium">
              Vehicles
            </Link>
            <Link to="/customers" className="hover:text-indigo-200 transition font-medium">
              Customers
            </Link>
            <Link to="/promotions" className="hover:text-indigo-200 transition font-medium">
              Promotions
            </Link>
            <Link to="/reports" className="hover:text-indigo-200 transition font-medium">
              Reports
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-sm">Welcome, <strong>{user?.username}</strong></span>
              <button
                onClick={handleLogout}
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition font-medium"
              >
                Logout
              </button>
            </div>

            <button
              onClick={() => setShowMenu(!showMenu)}
              className="md:hidden text-2xl"
            >
              ☰
            </button>
          </div>
        </div>

        {showMenu && (
          <div className="md:hidden pb-4 space-y-2">
           <Link
  to="/dashboard"
  className="block px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition duration-200"
>
  Dashboard
</Link>

            <Link to="/vehicles" className="block py-2 hover:text-indigo-200">
              Vehicles
            </Link>
            <Link to="/customers" className="block py-2 hover:text-indigo-200">
              Customers
            </Link>
            <Link to="/promotions" className="block py-2 hover:text-indigo-200">
              Promotions
            </Link>
            <Link to="/reports" className="block py-2 hover:text-indigo-200">
              Reports
            </Link>
            <p className="py-2 text-sm">Welcome, <strong>{user?.username}</strong></p>
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition font-medium text-left"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
