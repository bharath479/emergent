import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/mock';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const Testimonials = () => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      {/* Hero Section */}
      <section className="px-4 mb-20">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Patient <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Testimonials</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Hear what our satisfied patients have to say about their experience at our clinic
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="px-4 mb-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-8 rounded-2xl text-center shadow-lg">
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-cyan-100">Happy Patients</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 rounded-2xl text-center shadow-lg">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-green-100">Satisfaction Rate</div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-8 rounded-2xl text-center shadow-lg">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">5-Star Reviews</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-8 rounded-2xl text-center shadow-lg">
              <div className="text-4xl font-bold mb-2">20+</div>
              <div className="text-purple-100">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="px-4 mb-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gradient-to-br from-white to-cyan-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-cyan-100"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, index) => (
                      <Star key={index} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <Quote className="w-10 h-10 text-cyan-200" />
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.comment}"
                </p>
                <div className="border-t border-cyan-200 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-cyan-600">{testimonial.treatment}</p>
                    </div>
                    <span className="text-sm text-gray-500">{testimonial.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Experience Section */}
      <section className="px-4 py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Patients Choose Us
            </h2>
            <p className="text-lg text-gray-600">
              Consistently delivering exceptional dental care experiences
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Professional & Caring Staff',
                description: 'Our friendly team makes every visit comfortable and stress-free'
              },
              {
                title: 'Advanced Technology',
                description: 'Modern equipment for accurate diagnosis and effective treatment'
              },
              {
                title: 'Hygiene & Safety',
                description: 'International-standard infection control and sterilization'
              },
              {
                title: 'Personalized Care',
                description: 'Treatment plans tailored to your specific needs and goals'
              },
              {
                title: 'Transparent Pricing',
                description: 'Clear communication about costs with no hidden surprises'
              },
              {
                title: 'Comfortable Environment',
                description: 'Modern, clean facility designed for your comfort'
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-4xl bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Family of Happy Patients
          </h2>
          <p className="text-xl mb-8 text-cyan-100">
            Experience the care and professionalism that our patients rave about
          </p>
          <Link to="/contact">
            <Button className="px-10 py-6 bg-white text-cyan-600 hover:bg-gray-100 font-bold rounded-lg shadow-lg text-lg hover:scale-105 transition-all duration-300">
              Book Your Appointment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
