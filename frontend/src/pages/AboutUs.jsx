import React from 'react';
import { Award, Users, Heart, Target, CheckCircle } from 'lucide-react';
import { doctor, clinicInfo } from '../data/mock';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      {/* Hero Section */}
      <section className="px-4 mb-20">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Our Clinic</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Leading the way in dental excellence with over two decades of experience, 
              advanced technology, and a commitment to patient-centric care.
            </p>
          </div>
        </div>
      </section>

      {/* Clinic Overview */}
      <section className="px-4 mb-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl opacity-20 blur-2xl"></div>
              <img
                src="https://images.unsplash.com/photo-1642844819197-5f5f21b89ff8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWN8ZW58MHx8fHwxNzcwNTMyMDM5fDA&ixlib=rb-4.1.0&q=85"
                alt="Clinic Interior"
                className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Leading Dental Care Center in Hyderabad
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {clinicInfo.name} is a premier dental clinic located in the heart of Secunderabad, 
                dedicated to providing comprehensive oral healthcare services with a focus on 
                patient comfort and satisfaction.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our state-of-the-art facility combines advanced dental technology with a warm, 
                welcoming environment. We believe in personalized care, preventive dentistry, 
                and patient education to ensure optimal oral health outcomes.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-xl">
                  <Award className="w-10 h-10 text-cyan-600 mb-3" />
                  <h3 className="text-2xl font-bold text-gray-900">20+</h3>
                  <p className="text-gray-600">Years Experience</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl">
                  <Users className="w-10 h-10 text-green-600 mb-3" />
                  <h3 className="text-2xl font-bold text-gray-900">10,000+</h3>
                  <p className="text-gray-600">Happy Patients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Profile */}
      <section className="px-4 py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold">
                Expert Leadership
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {doctor.name}
              </h2>
              <p className="text-xl text-cyan-600 font-semibold">{doctor.qualification}</p>
              <div className="flex items-center gap-4 text-gray-700">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-cyan-600" />
                  <span className="font-semibold">{doctor.experience} of Practice</span>
                </div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <span>{doctor.specialization}</span>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">{doctor.bio}</p>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900">Core Expertise:</h3>
                <div className="space-y-3">
                  {doctor.expertise.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-lg">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl opacity-20 blur-2xl"></div>
              <img
                src="https://images.pexels.com/photos/6502635/pexels-photo-6502635.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt={doctor.name}
                className="relative rounded-2xl shadow-2xl w-full h-[550px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="px-4 py-20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Guiding principles that drive everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Patient-Centric Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Every treatment plan is personalized to meet individual patient needs, 
                ensuring comfort and optimal outcomes.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Clinical Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                Commitment to staying at the forefront of dental innovation and 
                maintaining the highest standards of care.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Professional Team</h3>
              <p className="text-gray-600 leading-relaxed">
                Skilled dental professionals working together to provide comprehensive 
                care in a supportive environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Patient-Centric Approach */}
      <section className="px-4 py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Our Patient-Centric Approach
          </h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Personalized Treatment Plans</h3>
              <p className="text-gray-600">
                We understand that every patient is unique. Our team takes the time to listen, 
                assess, and develop customized treatment plans tailored to your specific needs and goals.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Preventive Dentistry Focus</h3>
              <p className="text-gray-600">
                Prevention is at the heart of our practice. We emphasize regular checkups, 
                cleanings, and patient education to help you maintain optimal oral health.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Patient Education & Empowerment</h3>
              <p className="text-gray-600">
                We believe informed patients make better health decisions. Our team provides 
                clear explanations and guidance to help you understand your oral health.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Infection Control Excellence</h3>
              <p className="text-gray-600">
                Your safety is paramount. We follow international-standard sterilization protocols 
                and maintain stringent infection control measures throughout our facility.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
