import React from 'react';
import { Youtube, Play, Users, BarChart3 } from 'lucide-react';

const Login = () => {
  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:4000/api/auth/google/start';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-16">
            <div className="flex justify-center mb-8">
              <Youtube className="h-16 w-16 text-red-600" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              YouTube Companion Dashboard
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Manage your YouTube videos, engage with comments, and organize your content 
              ideas all in one powerful dashboard.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <Play className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Video Management</h3>
              <p className="text-gray-600">
                Update titles, descriptions, and track video performance metrics
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <Users className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Comment Interaction</h3>
              <p className="text-gray-600">
                Respond to comments, manage discussions, and engage with your audience
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <BarChart3 className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Content Planning</h3>
              <p className="text-gray-600">
                Organize notes, track ideas, and monitor your content strategy
              </p>
            </div>
          </div>

          {/* Login Button */}
          <div className="bg-white rounded-lg p-8 shadow-xl max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-6">Get Started</h2>
            <button
              onClick={handleGoogleLogin}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Sign in with Google</span>
            </button>
            <p className="text-sm text-gray-500 mt-4">
              Secure authentication via Google OAuth. We'll access your YouTube data to provide dashboard features.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login; 