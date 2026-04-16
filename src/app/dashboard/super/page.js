'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SuperAdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token || role !== 'superadmin') {
      router.push('/');
      return;
    }

    // Simulate user data fetch
    setUser({ email: 'superadmin@trivesa.com', role: 'superadmin' });
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl font-semibold text-gray-700">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-purple-600">Trivesa CRM - Super Admin Panel</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Welcome, Super Admin! 👑</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">5</div>
              <p className="text-blue-100">Total Admins</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">150</div>
              <p className="text-green-100">Total Employees</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">12</div>
              <p className="text-purple-100">Active Projects</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">28</div>
              <p className="text-orange-100">Open Positions</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Super Admin Privileges:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Manage all Admins</li>
              <li>✓ Full Employee Management</li>
              <li>✓ System Configuration & Settings</li>
              <li>✓ Advanced Reports & Analytics</li>
              <li>✓ Audit Logs & Activity Tracking</li>
              <li>✓ User Roles & Permissions</li>
            </ul>
          </div>

          <p className="text-gray-600 italic">
            More features and admin management tools coming soon...
          </p>
        </div>

        <div className="mt-8 p-4 bg-purple-50 border border-purple-200 rounded-lg">
          <p className="text-purple-800">
            <strong>Note:</strong> You are logged in as <strong>{user?.email}</strong> (Super Admin) - Full system access
          </p>
        </div>
      </div>
    </div>
  );
}