import React from 'react';
import { MapPin, Calendar, Users, Search, ArrowRightLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface SearchFormProps {
  onSearch: (data: any) => void;
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [from, setFrom] = React.useState('London (LHR)');
  const [to, setTo] = React.useState('New York (JFK)');
  const [date, setDate] = React.useState('2024-06-15');
  const [passengers, setPassengers] = React.useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ from, to, date, passengers });
  };

  return (
    <div className="w-full max-w-6xl mx-auto -mt-24 px-4 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 border border-slate-100"
      >
        <div className="flex flex-wrap gap-4 mb-6">
          <button className="px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 font-semibold text-sm border border-brand-100">Round Trip</button>
          <button className="px-4 py-1.5 rounded-full text-slate-500 font-medium text-sm hover:bg-slate-50">One Way</button>
          <button className="px-4 py-1.5 rounded-full text-slate-500 font-medium text-sm hover:bg-slate-50">Multi-city</button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative group">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 ml-1">From</label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
              <MapPin className="text-slate-400 mr-3 group-focus-within:text-brand-500" size={20} />
              <input 
                type="text" 
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="bg-transparent border-none focus:ring-0 w-full font-medium text-slate-700 placeholder:text-slate-300"
                placeholder="Departure City"
              />
            </div>
            <button type="button" className="absolute right-[-14px] top-[42px] z-20 bg-white border border-slate-200 p-1.5 rounded-full shadow-sm text-brand-500 hover:rotate-180 transition-transform duration-300 md:block hidden">
              <ArrowRightLeft size={14} />
            </button>
          </div>

          <div className="relative group">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 ml-1">To</label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
              <MapPin className="text-slate-400 mr-3 group-focus-within:text-brand-500" size={20} />
              <input 
                type="text" 
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="bg-transparent border-none focus:ring-0 w-full font-medium text-slate-700 placeholder:text-slate-300"
                placeholder="Arrival City"
              />
            </div>
          </div>

          <div className="relative group">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 ml-1">Departure</label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
              <Calendar className="text-slate-400 mr-3 group-focus-within:text-brand-500" size={20} />
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent border-none focus:ring-0 w-full font-medium text-slate-700"
              />
            </div>
          </div>

          <div className="relative group">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 ml-1">Passengers</label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
              <Users className="text-slate-400 mr-3 group-focus-within:text-brand-500" size={20} />
              <select 
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="bg-transparent border-none focus:ring-0 w-full font-medium text-slate-700"
              >
                <option value={1}>1 Adult</option>
                <option value={2}>2 Adults</option>
                <option value={3}>3 Adults</option>
                <option value={4}>4 Adults</option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-4 mt-4">
            <button 
              type="submit"
              className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-xl shadow-brand-200 flex items-center justify-center gap-3"
            >
              <Search size={24} />
              Search Flights
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
