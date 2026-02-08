import React from 'react';
import { Building2, Scan, Shield, Armchair, Zap, Camera, CheckCircle } from 'lucide-react';
import { facilities } from '../data/mock';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const Facilities = () => {
  const iconMap = {
    Building2, ScanLine: Scan, Shield, Armchair, Zap, Camera
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      {/* Hero Section */}
      <section className="px-4 mb-20">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            World-Class <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Facilities</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Experience dental care in a state-of-the-art facility equipped with the latest technology 
            and designed for your comfort and safety.
          </p>
        </div>
      </section>

      {/* Facilities Image Gallery */}
      <section className="px-4 mb-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 relative overflow-hidden rounded-2xl shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1642844819197-5f5f21b89ff8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWN8ZW58MHx8fHwxNzcwNTMyMDM5fDA&ixlib=rb-4.1.0&q=85"
                alt="Modern Treatment Room"
                className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <div className="p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">Modern Treatment Rooms</h3>
                  <p className="text-cyan-100">Comfortable and fully equipped spaces</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
              <img
                src="https://images.pexels.com/photos/9957423/pexels-photo-9957423.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Advanced Equipment"
                className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <div className="p-8 text-white">
                  <h3 className="text-xl font-bold mb-2">Advanced Equipment</h3>
                  <p className="text-cyan-100 text-sm">Latest technology</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1591283261401-c76eba2d369a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBlcXVpcG1lbnR8ZW58MHx8fHwxNzcwNTMyMDQ0fDA&ixlib=rb-4.1.0&q=85"
                alt="Sterilization Area"
                className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <div className="p-8 text-white">
                  <h3 className="text-xl font-bold mb-2">Sterilization Center</h3>
                  <p className="text-cyan-100 text-sm">International standards</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 relative overflow-hidden rounded-2xl shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1626878880028-0438b1403b3f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwzfHxkZW50YWwlMjBlcXVpcG1lbnR8ZW58MHx8fHwxNzcwNTMyMDQ0fDA&ixlib=rb-4.1.0&q=85"
                alt="Diagnostic Equipment"
                className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <div className="p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">Diagnostic Technology</h3>
                  <p className="text-cyan-100">Precision imaging and analysis</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities List */}
      <section className="px-4 mb-20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Advanced Facilities
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Equipped with cutting-edge technology to provide you with the best possible care
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility) => {
              const Icon = iconMap[facility.icon] || Building2;
              return (
                <div
                  key={facility.id}
                  className="group bg-gradient-to-br from-white to-cyan-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-cyan-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{facility.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{facility.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology & Infection Control */}
      <section className="px-4 py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                International-Standard Infection Control
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Your safety is our top priority. We maintain the highest standards of infection 
                control and sterilization protocols to ensure a safe and hygienic environment.
              </p>
              <div className="space-y-4">
                {[
                  'Automatic sterilization systems for all instruments',
                  'Single-use disposable items wherever applicable',
                  'Regular staff training on infection control protocols',
                  'Strict adherence to international safety standards',
                  'Air purification and sanitization systems',
                  'Continuous monitoring and quality checks'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl opacity-20 blur-2xl"></div>
              <img
                src="https://images.unsplash.com/photo-1616391182219-e080b4d1043a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwyfHxkZW50YWwlMjBlcXVpcG1lbnR8ZW58MHx8fHwxNzcwNTMyMDQ0fDA&ixlib=rb-4.1.0&q=85"
                alt="Infection Control"
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-4xl bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Visit Our Modern Facility
          </h2>
          <p className="text-xl mb-8 text-cyan-100">
            Experience world-class dental care in a comfortable and safe environment
          </p>
          <Link to="/contact">
            <Button className="px-10 py-6 bg-white text-cyan-600 hover:bg-gray-100 font-bold rounded-lg shadow-lg text-lg hover:scale-105 transition-all duration-300">
              Schedule a Visit
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Facilities;
