import React from 'react';
import { Flight } from '../types';
import { Plane, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface FlightCardProps {
  flight: Flight;
  onSelect: (flight: Flight) => void;
  key?: React.Key;
}

export default function FlightCard({ flight, onSelect }: FlightCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl border border-slate-100 p-6 hover:shadow-xl transition-all group"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Airline Info */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          <img 
            src={flight.airlineLogo} 
            alt={flight.airline} 
            className="w-12 h-12 rounded-xl object-cover shadow-sm"
            referrerPolicy="no-referrer"
          />
          <div>
            <h3 className="font-bold text-slate-800">{flight.airline}</h3>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{flight.flightNumber}</p>
          </div>
        </div>

        {/* Flight Path */}
        <div className="flex-1 flex items-center justify-between gap-4 w-full">
          <div className="text-center md:text-left">
            <p className="text-2xl font-bold text-slate-900">{flight.departureTime}</p>
            <p className="text-sm font-bold text-brand-600">{flight.departureCode}</p>
            <p className="text-xs text-slate-400">{flight.departureCity}</p>
          </div>

          <div className="flex-1 flex flex-col items-center">
            <p className="text-xs text-slate-400 font-medium mb-2">{flight.duration}</p>
            <div className="w-full relative flex items-center justify-center">
              <div className="absolute w-full h-[2px] flight-path-line"></div>
              <div className="relative z-10 bg-white p-1 rounded-full border border-slate-200">
                <Plane size={16} className="text-brand-500 rotate-90" />
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-widest">
              {flight.stops === 0 ? 'Non-stop' : `${flight.stops} Stop`}
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-2xl font-bold text-slate-900">{flight.arrivalTime}</p>
            <p className="text-sm font-bold text-brand-600">{flight.arrivalCode}</p>
            <p className="text-xs text-slate-400">{flight.arrivalCity}</p>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex flex-row md:flex-col items-center justify-between md:justify-center gap-4 w-full md:w-auto md:pl-8 md:border-l border-slate-100">
          <div className="text-right">
            <p className="text-xs text-slate-400 font-medium">Price per person</p>
            <p className="text-3xl font-bold text-slate-900">${flight.price}</p>
          </div>
          <button 
            onClick={() => onSelect(flight)}
            className="bg-brand-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-100 group-hover:scale-105"
          >
            Select
          </button>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">
            <ShieldCheck size={14} />
            <span>Free Cancellation</span>
          </div>
          <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
            <Clock size={14} />
            <span>On-time: 98%</span>
          </div>
        </div>
        <p className="text-xs text-slate-400 font-medium">
          {flight.class} Class • Boeing 787
        </p>
      </div>
    </motion.div>
  );
}
