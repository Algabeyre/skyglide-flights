import React from 'react';
import { Plane, User, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-lg">
              <Plane className="text-white h-6 w-6" />
            </div>
            <span className="text-xl font-bold font-display text-brand-900">SkyGlide</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Flights</a>
            <a href="#" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Hotels</a>
            <a href="#" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Packages</a>
            <a href="#" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Check-in</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="flex items-center gap-2 text-slate-700 font-medium hover:text-brand-600 transition-colors">
              <User size={20} />
              <span>Sign In</span>
            </button>
            <button className="bg-brand-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200">
              Register
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 text-slate-600 font-medium">Flights</a>
            <a href="#" className="block px-3 py-2 text-slate-600 font-medium">Hotels</a>
            <a href="#" className="block px-3 py-2 text-slate-600 font-medium">Packages</a>
            <a href="#" className="block px-3 py-2 text-slate-600 font-medium">Check-in</a>
            <hr className="my-2 border-slate-100" />
            <button className="w-full text-left px-3 py-2 text-brand-600 font-semibold">Sign In</button>
            <button className="w-full text-left px-3 py-2 text-brand-600 font-semibold">Register</button>
          </div>
        </div>
      )}
    </nav>
  );
}
