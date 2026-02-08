import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';
import { clinicInfo, mockContactSubmission } from '../data/mock';
import AppointmentForm from '../components/AppointmentForm';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleContactChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value
    });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await mockContactSubmission(contactData);
      if (result.success) {
        toast.success('Message sent successfully! We will get back to you soon.');
        setContactData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
      }
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppClick = () => {
    const phoneNumber = clinicInfo.phone.replace(/\D/g, '');
    window.open(`https://wa.me/${phoneNumber}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      {/* Hero Section */}
      <section className="px-4 mb-20">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Touch</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Book your appointment or reach out to us with any questions. We're here to help!
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="px-4 mb-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href={`tel:${clinicInfo.phone}`}
              className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold mb-2">Call Us</h3>
              <p className="text-cyan-100 text-sm">{clinicInfo.phone}</p>
            </a>

            <a
              href={`mailto:${clinicInfo.email}`}
              className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold mb-2">Email Us</h3>
              <p className="text-green-100 text-sm">{clinicInfo.email}</p>
            </a>

            <button
              onClick={handleWhatsAppClick}
              className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group text-left"
            >
              <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold mb-2">WhatsApp</h3>
              <p className="text-blue-100 text-sm">Chat with us</p>
            </button>

            <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-8 rounded-2xl shadow-lg">
              <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold mb-2">Working Hours</h3>
              <p className="text-purple-100 text-sm">{clinicInfo.hours.open} - {clinicInfo.hours.close}</p>
              <p className="text-purple-100 text-sm">{clinicInfo.hours.days}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Forms Section */}
      <section className="px-4 mb-20">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="appointment" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
              <TabsTrigger value="appointment" className="text-lg">Book Appointment</TabsTrigger>
              <TabsTrigger value="contact" className="text-lg">Send Message</TabsTrigger>
            </TabsList>

            <TabsContent value="appointment">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 md:p-12 rounded-3xl shadow-xl">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Book Your Appointment</h2>
                  <p className="text-gray-600">Fill in the details below and we'll confirm your appointment shortly</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <AppointmentForm />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="contact">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 md:p-12 rounded-3xl shadow-xl">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
                  <p className="text-gray-600">Have a question? We'd love to hear from you</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="contact-name" className="text-gray-700 font-medium">Your Name *</Label>
                        <Input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={contactData.name}
                          onChange={handleContactChange}
                          className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contact-email" className="text-gray-700 font-medium">Email Address *</Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={contactData.email}
                          onChange={handleContactChange}
                          className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-phone" className="text-gray-700 font-medium">Phone Number *</Label>
                      <Input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={contactData.phone}
                        onChange={handleContactChange}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-message" className="text-gray-700 font-medium">Your Message *</Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        required
                        value={contactData.message}
                        onChange={handleContactChange}
                        rows={6}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500 resize-none"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      {loading ? 'Sending...' : (
                        <>
                          Send Message
                          <Send className="ml-2 w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Map & Address Section */}
      <section className="px-4 mb-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Address Info */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-10 rounded-3xl shadow-xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Visit Our Clinic</h3>
                  <div className="text-gray-700 space-y-1 text-lg">
                    <p className="font-semibold">{clinicInfo.name}</p>
                    <p>{clinicInfo.address.street},</p>
                    <p>{clinicInfo.address.landmark},</p>
                    <p>{clinicInfo.address.area},</p>
                    <p>{clinicInfo.address.city}, {clinicInfo.address.state}</p>
                    <p>{clinicInfo.address.pincode}, {clinicInfo.address.country}</p>
                  </div>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Surya+Towers+Malkajgiri+Secunderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                  Get Directions
                  <MapPin className="ml-2 w-5 h-5" />
                </Button>
              </a>
            </div>

            {/* Map */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] lg:h-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2!2d78.5!3d17.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI0JzAwLjAiTiA3OMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
