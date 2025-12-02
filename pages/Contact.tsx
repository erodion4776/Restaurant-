import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_PHONE } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-neutral-950 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl font-serif text-white">Contact Us</h1>
          <p className="text-gray-400">We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <MapPin className="text-gold-500 w-8 h-8" />
                <h3 className="text-white font-bold uppercase tracking-widest">Location</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  123 Culinary Avenue,<br/>
                  Metropolis, NY 10012,<br/>
                  United States
                </p>
              </div>
              <div className="space-y-4">
                <Phone className="text-gold-500 w-8 h-8" />
                <h3 className="text-white font-bold uppercase tracking-widest">Phone</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {CONTACT_PHONE}<br/>
                  +1 (555) 987-6543
                </p>
              </div>
              <div className="space-y-4">
                <Mail className="text-gold-500 w-8 h-8" />
                <h3 className="text-white font-bold uppercase tracking-widest">Email</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {CONTACT_EMAIL}<br/>
                  press@lumieredining.com
                </p>
              </div>
              <div className="space-y-4">
                <Clock className="text-gold-500 w-8 h-8" />
                <h3 className="text-white font-bold uppercase tracking-widest">Hours</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Mon-Thu: 5pm - 10pm<br/>
                  Fri-Sat: 5pm - 11pm<br/>
                  Sun: 11am - 9:30pm
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-neutral-900 rounded-sm relative overflow-hidden group">
               {/* Embed Google Map would go here */}
               <img src="https://picsum.photos/800/400?grayscale" alt="Map Location" className="w-full h-full object-cover opacity-50" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <button className="px-6 py-2 bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-gold-500 hover:text-white transition-colors">
                   Get Directions
                 </button>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-neutral-900 p-8 md:p-12 rounded-sm border border-neutral-800">
            <h3 className="text-2xl font-serif text-white mb-6">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Name</label>
                  <input type="text" className="w-full bg-neutral-800 border-b border-neutral-700 p-3 text-white focus:border-gold-500 focus:outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Email</label>
                  <input type="email" className="w-full bg-neutral-800 border-b border-neutral-700 p-3 text-white focus:border-gold-500 focus:outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Subject</label>
                <input type="text" className="w-full bg-neutral-800 border-b border-neutral-700 p-3 text-white focus:border-gold-500 focus:outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Message</label>
                <textarea rows={5} className="w-full bg-neutral-800 border-b border-neutral-700 p-3 text-white focus:border-gold-500 focus:outline-none transition-colors"></textarea>
              </div>
              <button className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest hover:bg-gold-500 hover:text-white transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
