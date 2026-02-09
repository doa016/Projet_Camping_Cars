import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { contactInfo } from '../data/mock';

const Header = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-3xl font-bold text-[#1A2B4A]">
            Voyager
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`text-[#1A2B4A] hover:text-[#FF6B00] transition-colors font-medium ${
                isActive('/') ? 'text-[#FF6B00]' : ''
              }`}
            >
              Accueil
            </Link>
            <Link 
              to="/vehicules" 
              className={`text-[#1A2B4A] hover:text-[#FF6B00] transition-colors font-medium ${
                isActive('/vehicules') ? 'text-[#FF6B00]' : ''
              }`}
            >
              Camping-cars
            </Link>
            <Link 
              to="/about" 
              className={`text-[#1A2B4A] hover:text-[#FF6B00] transition-colors font-medium ${
                isActive('/about') ? 'text-[#FF6B00]' : ''
              }`}
            >
              À propos
            </Link>
            <Link 
              to="/contact" 
              className={`text-[#1A2B4A] hover:text-[#FF6B00] transition-colors font-medium ${
                isActive('/contact') ? 'text-[#FF6B00]' : ''
              }`}
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold text-[#1A2B4A] mb-4">À propos de nous</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Une prevarnte miete-pur la ville diemant. Ameitore de compretemasse su toyances et ule novivedle maison.
            </p>
            <p className="text-gray-600 text-sm">
              Location de camping-cars de qualité pour vos aventures inoubliables.
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-2xl font-bold text-[#1A2B4A] mb-4">Nous contacter</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#FF6B00] flex-shrink-0" />
                <span className="text-gray-700">{contactInfo.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#FF6B00] flex-shrink-0" />
                <span className="text-gray-700">{contactInfo.phone}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#FF6B00] flex-shrink-0 mt-1" />
                <span className="text-gray-700">{contactInfo.address}</span>
              </div>
            </div>

            <div className="flex space-x-4 mt-6">
              <a href={contactInfo.social.facebook} className="w-10 h-10 bg-[#FF6B00] rounded-full flex items-center justify-center hover:bg-[#E55A00] transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href={contactInfo.social.instagram} className="w-10 h-10 bg-[#FF6B00] rounded-full flex items-center justify-center hover:bg-[#E55A00] transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href={contactInfo.social.twitter} className="w-10 h-10 bg-[#FF6B00] rounded-full flex items-center justify-center hover:bg-[#E55A00] transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-gray-600">
            &copy; {new Date().getFullYear()} Voyager. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Header, Footer };