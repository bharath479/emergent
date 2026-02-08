import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { mockAppointmentBooking } from '../data/mock';

const AppointmentForm = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    message: ''
  });

  const services = [
    'General Checkup',
    'Teeth Cleaning',
    'Root Canal Treatment',
    'Dental Implants',
    'Orthodontics',
    'Cosmetic Dentistry',
    'Pediatric Dentistry',
    'Emergency Care'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await mockAppointmentBooking(formData);
      if (result.success) {
        toast.success('Appointment booked successfully! We will contact you shortly.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: '',
          service: '',
          message: ''
        });
        if (onSuccess) onSuccess();
      }
    } catch (error) {
      toast.error('Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-gray-700 font-medium">Full Name *</Label>
          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="pl-10 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500"
              placeholder="Enter your full name"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-700 font-medium">Email Address *</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="pl-10 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500"
              placeholder="your.email@example.com"
            />
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-gray-700 font-medium">Phone Number *</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              className="pl-10 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>
        </div>

        {/* Service */}
        <div className="space-y-2">
          <Label htmlFor="service" className="text-gray-700 font-medium">Service Required *</Label>
          <select
            id="service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service} value={service}>{service}</option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <Label htmlFor="date" className="text-gray-700 font-medium">Preferred Date *</Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              id="date"
              name="date"
              type="date"
              required
              value={formData.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              className="pl-10 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500"
            />
          </div>
        </div>

        {/* Time */}
        <div className="space-y-2">
          <Label htmlFor="time" className="text-gray-700 font-medium">Preferred Time *</Label>
          <div className="relative">
            <Clock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              id="time"
              name="time"
              type="time"
              required
              value={formData.time}
              onChange={handleChange}
              min="08:30"
              max="13:00"
              className="pl-10 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500"
            />
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message" className="text-gray-700 font-medium">Additional Information</Label>
        <div className="relative">
          <FileText className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <Textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="pl-10 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 resize-none"
            placeholder="Any specific concerns or requirements..."
          />
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
      >
        {loading ? 'Booking...' : 'Book Appointment'}
      </Button>

      <p className="text-sm text-gray-500 text-center">
        * Required fields. We will contact you within 24 hours to confirm your appointment.
      </p>
    </form>
  );
};

export default AppointmentForm;
