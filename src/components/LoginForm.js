'use client';

import { useState } from 'react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('admin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Login failed');
        setLoading(false);
        return;
      }

      // Store token and role
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      setSuccess('Login successful! Redirecting...');

      // Redirect based on role
      setTimeout(() => {
        window.location.href = data.role === 'superadmin' ? '/dashboard/super' : '/dashboard/admin';
      }, 1000);
    } catch (err) {
      setError('Network error. Make sure backend is running on port 5000.');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-linear-to-br from-blue-600 to-blue-800">
      {/* Left Section - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 text-white">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold mb-6">Trivesa CRM</h1>
          <p className="text-xl text-blue-100 mb-8">
            Manage your HR consultancy with powerful tools designed for growth.
          </p>
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center mr-4">
                <span className="text-xl">✓</span>
              </div>
              <span className="text-lg">Easy Team Management</span>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center mr-4">
                <span className="text-xl">✓</span>
              </div>
              <span className="text-lg">Role-Based Access Control</span>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center mr-4">
                <span className="text-xl">✓</span>
              </div>
              <span className="text-lg">Real-Time Analytics</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="flex w-full lg:w-1/2 flex-col justify-center items-center px-6 sm:px-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600 mb-8">Sign in to your account to continue</p>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-700 text-sm">{success}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Role Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  I am signing in as
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setRole('admin')}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                      role === 'admin'
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('superadmin')}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                      role === 'superadmin'
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Super Admin
                  </button>
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-all shadow-lg hover:shadow-xl"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            {/* Demo Credentials Info */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-xs text-gray-600 text-center mb-3">
                For testing, use demo credentials:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-xs text-gray-700">
                <p><strong>Admin:</strong> admin@trivesa.com / password123</p>
                <p><strong>Super Admin:</strong> superadmin@trivesa.com / password123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}