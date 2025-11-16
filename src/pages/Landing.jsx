// src/pages/Landing.jsx
// Pure frontend landing page with SME/User login navigation

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, User } from 'lucide-react';
import Button from '../components/Button';

function Landing() {
  const navigate = useNavigate();

  const handleSmeLogin = () => navigate('/login/sme');
  const handleUserLogin = () => navigate('/login/user');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col">
      {/* Header */}
      <header className="p-6">
        <div className="max-w-7xl mx-auto flex items-center">
          <div className="flex items-center space-x-2">
            <svg
              className="w-8 h-8 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span className="text-2xl font-bold text-gray-800">
              Assignment Tracker
            </span>
          </div>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
            {/* Title */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Welcome to Assignment Tracker
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                Choose your login type to get started.
              </p>
            </div>

            {/* Login Cards */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* SME Login */}
              <div
                onClick={handleSmeLogin}
                className="group cursor-pointer bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="bg-blue-600 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <Building2 className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900">SME Login</h2>
                  <p className="text-gray-600">
                    For mentors uploading assignments and managing trainees.
                  </p>

                  <div className="pt-4 w-full">
                    <Button variant="primary" size="lg" fullWidth onClick={handleSmeLogin}>
                      Sign In as SME
                    </Button>
                  </div>
                </div>
              </div>

              {/* User Login */}
              <div
                onClick={handleUserLogin}
                className="group cursor-pointer bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 border-2 border-green-200 hover:border-green-400 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="bg-green-600 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <User className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900">User Login</h2>
                  <p className="text-gray-600">
                    For trainees to submit assignment details.
                  </p>

                  <div className="pt-4 w-full">
                    <Button variant="secondary" size="lg" fullWidth onClick={handleUserLogin}>
                      Sign In as User
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="text-center pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Need help? Contact{' '}
                <a
                  href="mailto:ignitehelp@tcs.com"
                  className="text-blue-600 hover:underline"
                >
                  ignitehelp@tcs.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Landing;
