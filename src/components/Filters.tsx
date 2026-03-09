import React from 'react';
import { Filter, DollarSign, Clock, Plane } from 'lucide-react';

interface FiltersProps {
  onFilterChange: (filters: any) => void;
}

export default function Filters({ onFilterChange }: FiltersProps) {
  const [maxPrice, setMaxPrice] = React.useState(1000);
  const [stops, setStops] = React.useState<number | null>(null);

  return (
    <div className="space-y-8 sticky top-24">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-display flex items-center gap-2">
          <Filter size={20} className="text-brand-600" />
          Filters
        </h2>
        <button className="text-sm text-brand-600 font-semibold hover:underline">Reset</button>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-700 flex items-center gap-2">
          <DollarSign size={16} />
          Price Range
        </h3>
        <input 
          type="range" 
          min="100" 
          max="2000" 
          step="50"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
        />
        <div className="flex justify-between text-sm font-bold text-slate-500">
          <span>$100</span>
          <span className="text-brand-600">${maxPrice}</span>
          <span>$2000+</span>
        </div>
      </div>

      {/* Stops */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-700 flex items-center gap-2">
          <Clock size={16} />
          Stops
        </h3>
        <div className="space-y-2">
          {[
            { id: 'non-stop', label: 'Non-stop', value: 0 },
            { id: '1-stop', label: '1 Stop', value: 1 },
            { id: '2-stops', label: '2+ Stops', value: 2 },
          ].map((option) => (
            <label key={option.id} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="radio" 
                name="stops" 
                className="w-5 h-5 border-2 border-slate-300 rounded-full checked:bg-brand-600 checked:border-brand-600 transition-all cursor-pointer"
                onChange={() => setStops(option.value)}
              />
              <span className="text-slate-600 group-hover:text-brand-600 transition-colors font-medium">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Airlines */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-700 flex items-center gap-2">
          <Plane size={16} />
          Airlines
        </h3>
        <div className="space-y-2">
          {['SkyGlide Airways', 'Oceanic Air', 'Global Connect', 'EuroWing'].map((airline) => (
            <label key={airline} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 border-2 border-slate-300 rounded-lg checked:bg-brand-600 checked:border-brand-600 transition-all cursor-pointer"
              />
              <span className="text-slate-600 group-hover:text-brand-600 transition-colors font-medium">{airline}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Promo Card */}
      <div className="bg-brand-900 rounded-3xl p-6 text-white relative overflow-hidden group">
        <div className="relative z-10">
          <h4 className="font-bold text-lg mb-2">SkyGlide Premium</h4>
          <p className="text-brand-200 text-sm mb-4">Get 15% off on your first international booking.</p>
          <button className="bg-white text-brand-900 px-4 py-2 rounded-xl font-bold text-sm hover:bg-brand-50 transition-colors">
            Learn More
          </button>
        </div>
        <Plane className="absolute -right-4 -bottom-4 text-white/10 w-32 h-32 rotate-12 group-hover:scale-110 transition-transform" />
      </div>
    </div>
  );
}
