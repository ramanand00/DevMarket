import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">DevMarket</h3>
            <p className="text-gray-400">
              Your trusted marketplace for buying and selling quality software projects.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition">Home</Link></li>
              <li><Link to="/projects" className="text-gray-400 hover:text-white transition">Projects</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/projects?category=mobile-apps" className="text-gray-400 hover:text-white transition">Mobile Apps</Link></li>
              <li><Link to="/projects?category=websites" className="text-gray-400 hover:text-white transition">Websites</Link></li>
              <li><Link to="/projects?category=react-native" className="text-gray-400 hover:text-white transition">React Native</Link></li>
              <li><Link to="/projects?category=php" className="text-gray-400 hover:text-white transition">PHP Projects</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@devmarket.com.np</li>
              <li>Phone: +977 9841000000</li>
              <li>Kathmandu, Nepal</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 DevMarket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);