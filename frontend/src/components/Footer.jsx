import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react';
import { clinicInfo } from '../data/mock';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">JSR</span>
              </div>
              <div>
                <h3 className="text-lg font-bold leading-tight">DR.JSR DENTAL</h3>
                <p className="text-xs text-cyan-400">HEALTH SPECIALITY</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Your trusted partner for comprehensive dental care in Hyderabad. 
              Advanced technology, experienced professionals, and patient-centric approach.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-cyan-600 rounded-lg flex items-center justify-center transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors duration-300">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-cyan-400">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-cyan-400">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-300 text-sm">Laser Treatments</li>
              <li className="text-gray-300 text-sm">Orthodontics</li>
              <li className="text-gray-300 text-sm">Root Canal Treatment</li>
              <li className="text-gray-300 text-sm">Dental Implants</li>
              <li className="text-gray-300 text-sm">Cosmetic Dentistry</li>
              <li className="text-gray-300 text-sm">Pediatric Dentistry</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-cyan-400">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                <div className="text-sm text-gray-300">
                  <p>{clinicInfo.address.street},</p>
                  <p>{clinicInfo.address.landmark},</p>
                  <p>{clinicInfo.address.area}, {clinicInfo.address.city}</p>
                  <p>{clinicInfo.address.state} - {clinicInfo.address.pincode}</p>
                </div>
              </div>
              <a href={`tel:${clinicInfo.phone}`} className="flex items-center space-x-3 text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                <Phone className="w-5 h-5 text-cyan-400" />
                <span className="text-sm">{clinicInfo.phone}</span>
              </a>
              <a href={`mailto:${clinicInfo.email}`} className="flex items-center space-x-3 text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                <Mail className="w-5 h-5 text-cyan-400" />
                <span className="text-sm">{clinicInfo.email}</span>
              </a>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-cyan-400" />
                <div className="text-sm text-gray-300">
                  <p>{clinicInfo.hours.open} - {clinicInfo.hours.close}</p>
                  <p>{clinicInfo.hours.days}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © {new Date().getFullYear()} DR.JSR Dental Health Speciality. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link to="#" className="hover:text-cyan-400 transition-colors duration-300">Privacy Policy</Link>
              <Link to="#" className="hover:text-cyan-400 transition-colors duration-300">Terms of Service</Link>
              <Link to="#" className="hover:text-cyan-400 transition-colors duration-300">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
