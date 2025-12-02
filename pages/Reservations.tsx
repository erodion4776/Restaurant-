import React, { useState } from 'react';
import { ReservationData } from '../types';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';

const Reservations: React.FC = () => {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    requests: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    console.log("Reservation Submitted:", formData);
    
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo(0, 0);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-neutral-950 flex items-center justify-center px-4">
        <div className="bg-neutral-900 p-10 rounded-lg border border-gold-500/20 max-w-lg text-center space-y-6">
          <div className="flex justify-center text-green-500">
            <CheckCircle size={64} />
          </div>
          <h2 className="text-3xl font-serif text-white">Reservation Confirmed</h2>
          <p className="text-gray-400">
            Thank you, <span className="text-white font-bold">{formData.name}</span>. 
            We have received your booking request for <span className="text-white">{formData.guests} guests</span> on <span className="text-white">{formData.date}</span> at <span className="text-white">{formData.time}</span>.
          </p>
          <p className="text-sm text-gray-500">
            A confirmation email has been sent to {formData.email}.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="mt-4 px-8 py-3 bg-gold-500 text-white font-bold uppercase tracking-widest hover:bg-gold-600 transition-colors"
          >
            Make Another Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-neutral-950">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-5xl font-serif text-white">Book a Table</h1>
          <p className="text-gray-400">Reserve your spot for an unforgettable dining experience.</p>
        </div>

        <div className="bg-neutral-900 p-8 md:p-12 rounded-sm shadow-xl border-t-4 border-gold-500">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-neutral-800 border border-neutral-700 text-white p-4 focus:border-gold-500 focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-neutral-800 border border-neutral-700 text-white p-4 focus:border-gold-500 focus:outline-none transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold-500 font-bold">Email Address</label>
              <input 
                type="email" 
                name="email" 
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-neutral-800 border border-neutral-700 text-white p-4 focus:border-gold-500 focus:outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>

            {/* Date Time Guests */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2 relative">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                  <Calendar size={14} /> Date
                </label>
                <input 
                  type="date" 
                  name="date" 
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-neutral-800 border border-neutral-700 text-white p-4 focus:border-gold-500 focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                  <Clock size={14} /> Time
                </label>
                <select 
                  name="time" 
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full bg-neutral-800 border border-neutral-700 text-white p-4 focus:border-gold-500 focus:outline-none transition-colors appearance-none"
                >
                  <option value="">Select Time</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="17:30">5:30 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="18:30">6:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="19:30">7:30 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="20:30">8:30 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-bold flex items-center gap-2">
                  <Users size={14} /> Guests
                </label>
                <select 
                  name="guests" 
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-neutral-800 border border-neutral-700 text-white p-4 focus:border-gold-500 focus:outline-none transition-colors appearance-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, '8+'].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Special Requests */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold-500 font-bold">Special Requests</label>
              <textarea 
                name="requests" 
                value={formData.requests}
                onChange={handleChange}
                rows={4}
                className="w-full bg-neutral-800 border border-neutral-700 text-white p-4 focus:border-gold-500 focus:outline-none transition-colors"
                placeholder="Allergies, anniversaries, high chair needs..."
              />
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-gold-500 text-white font-bold uppercase tracking-widest hover:bg-gold-600 transition-colors shadow-lg shadow-gold-500/20"
            >
              Confirm Reservation
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Reservations;
