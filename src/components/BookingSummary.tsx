import React from 'react';
import { Flight, Passenger } from '../types';
import { Plane, Calendar, User, MapPin, CheckCircle2, Download, Share2 } from 'lucide-react';
import { motion } from 'motion/react';

interface BookingSummaryProps {
  flight: Flight;
  passenger: Passenger;
  seat: string;
}

export default function BookingSummary({ flight, passenger, seat }: BookingSummaryProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-6">
          <CheckCircle2 className="text-emerald-600 w-10 h-10" />
        </div>
        <h1 className="text-4xl font-bold font-display text-slate-900 mb-2">Booking Confirmed!</h1>
        <p className="text-slate-500 text-lg">Your adventure to {flight.arrivalCity} starts here.</p>
        <p className="text-brand-600 font-bold mt-2">Booking ID: #SG-{Math.floor(Math.random() * 900000 + 100000)}</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Ticket Card */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
            <div className="bg-brand-600 p-8 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Plane className="w-8 h-8" />
                <span className="text-2xl font-bold font-display">Boarding Pass</span>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold uppercase tracking-widest opacity-70">Flight</p>
                <p className="text-xl font-bold">{flight.flightNumber}</p>
              </div>
            </div>

            <div className="p-8">
              <div className="flex justify-between items-center mb-12">
                <div>
                  <p className="text-4xl font-bold text-slate-900">{flight.departureCode}</p>
                  <p className="text-sm font-bold text-slate-400">{flight.departureCity}</p>
                </div>
                <div className="flex-1 flex flex-col items-center px-8">
                  <Plane className="text-brand-500 rotate-90 mb-2" size={24} />
                  <div className="w-full h-[2px] bg-slate-100 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-500"></div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-slate-900">{flight.arrivalCode}</p>
                  <p className="text-sm font-bold text-slate-400">{flight.arrivalCity}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-dashed border-slate-200">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Passenger</p>
                  <p className="font-bold text-slate-800">{passenger.firstName} {passenger.lastName}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Date</p>
                  <p className="font-bold text-slate-800">June 15, 2024</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Gate</p>
                  <p className="font-bold text-slate-800">B12</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Seat</p>
                  <p className="font-bold text-brand-600 text-lg">{seat}</p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center">
                    {/* Mock QR Code */}
                    <div className="grid grid-cols-4 gap-1">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div key={i} className={`w-2 h-2 ${Math.random() > 0.5 ? 'bg-slate-800' : 'bg-transparent'}`}></div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Boarding Time</p>
                    <p className="font-bold text-slate-800">07:45 AM</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-50 text-slate-700 font-bold hover:bg-slate-100 transition-colors">
                    <Download size={18} />
                    Download
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-brand-50 text-brand-600 font-bold hover:bg-brand-100 transition-colors">
                    <Share2 size={18} />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-200/50">
            <h3 className="font-bold text-lg mb-4">Travel Information</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Terminal</p>
                  <p className="text-sm font-bold text-slate-700">Terminal 5, Heathrow</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Check-in Closes</p>
                  <p className="text-sm font-bold text-slate-700">07:30 AM, June 15</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
                  <User size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Baggage Allowance</p>
                  <p className="text-sm font-bold text-slate-700">23kg Check-in, 7kg Cabin</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-emerald-600 rounded-3xl p-6 text-white">
            <h4 className="font-bold mb-2">Travel Insurance Active</h4>
            <p className="text-emerald-100 text-sm mb-4">You're covered for medical emergencies and trip cancellations.</p>
            <button className="text-sm font-bold underline">View Policy Details</button>
          </div>
        </div>
      </div>
    </div>
  );
}
