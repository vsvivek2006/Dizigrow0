import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const whatsappUrl = "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20know%20more%20about%20your%20services.";

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
        {/* Jaipur-themed Vector Illustration */}
        <div className="mb-8">
          <div className="w-64 h-64 mx-auto bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center relative overflow-hidden">
            {/* Simplified Hawa Mahal representation */}
            <div className="relative">
              {/* Building structure */}
              <div className="w-32 h-40 bg-gradient-to-b from-orange-300 to-orange-400 rounded-t-3xl relative">
                {/* Windows pattern */}
                <div className="absolute inset-2 grid grid-cols-3 gap-1">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="bg-orange-500 rounded-full opacity-60"></div>
                  ))}
                </div>
                {/* Crown/top decoration */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-yellow-400 rounded-full"></div>
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-500 rounded-full"></div>
              </div>
              
              {/* Base */}
              <div className="w-36 h-8 bg-gradient-to-b from-orange-400 to-orange-500 rounded-b-lg -mt-2"></div>
            </div>
          </div>
        </div>

        {/* Error Content */}
        <h1 className="text-6xl md:text-8xl font-bold text-purple-600 mb-4">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Oops! Page Not Found
        </h2>
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          Looks like this page got lost in the digital bazaar! Let's get you back to 
          growing your business with DiziGrow.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Link
            to="/"
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center"
          >
            <Home className="mr-2 h-5 w-5" />
            Back to Home
          </Link>
          
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center"
          >
            WhatsApp Us
            <ArrowLeft className="ml-2 h-5 w-5 transform rotate-180" />
          </a>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          <Link
            to="/services"
            className="p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center group"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-purple-200 transition-colors">
              <span className="text-2xl">🚀</span>
            </div>
            <p className="font-medium text-gray-700">Services</p>
          </Link>

          <Link
            to="/portfolio"
            className="p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center group"
          >
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-yellow-200 transition-colors">
              <span className="text-2xl">📊</span>
            </div>
            <p className="font-medium text-gray-700">Portfolio</p>
          </Link>

          <Link
            to="/pricing"
            className="p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center group"
          >
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-green-200 transition-colors">
              <span className="text-2xl">💰</span>
            </div>
            <p className="font-medium text-gray-700">Pricing</p>
          </Link>

          <Link
            to="/contact"
            className="p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-200 transition-colors">
              <span className="text-2xl">📞</span>
            </div>
            <p className="font-medium text-gray-700">Contact</p>
          </Link>
        </div>

        {/* Fun fact about Jaipur */}
        <div className="mt-12 p-6 bg-white bg-opacity-50 rounded-2xl backdrop-blur-sm">
          <p className="text-gray-600 italic">
            "Just like the beautiful architecture of Jaipur's Hawa Mahal, we build digital 
            experiences that are both beautiful and functional. Let's create something amazing together!"
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;