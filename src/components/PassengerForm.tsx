import React from 'react';
import { User, Mail, CreditCard, ShieldCheck } from 'lucide-react';

interface PassengerFormProps {
  onSubmit: (data: any) => void;
}

export default function PassengerForm({ onSubmit }: PassengerFormProps) {
  const [formData, setFormData] = React.useState({
    firstName: '',
    lastName: '',
    email: '',
    passportNumber: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-8">
      <h2 className="text-2xl font-bold font-display text-slate-900 mb-6">Passenger Information</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">First Name</label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
              <User className="text-slate-400 mr-3" size={20} />
              <input 
                required
                type="text" 
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                className="bg-transparent border-none focus:ring-0 w-full font-medium text-slate-700"
                placeholder="John"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Last Name</label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
              <User className="text-slate-400 mr-3" size={20} />
              <input 
                required
                type="text" 
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                className="bg-transparent border-none focus:ring-0 w-full font-medium text-slate-700"
                placeholder="Doe"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
            <Mail className="text-slate-400 mr-3" size={20} />
            <input 
              required
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="bg-transparent border-none focus:ring-0 w-full font-medium text-slate-700"
              placeholder="john.doe@example.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">Passport Number</label>
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
            <CreditCard className="text-slate-400 mr-3" size={20} />
            <input 
              required
              type="text" 
              value={formData.passportNumber}
              onChange={(e) => setFormData({...formData, passportNumber: e.target.value})}
              className="bg-transparent border-none focus:ring-0 w-full font-medium text-slate-700"
              placeholder="A12345678"
            />
          </div>
        </div>

        <div className="pt-4">
          <div className="p-4 bg-emerald-50 rounded-2xl flex items-center gap-3 mb-6">
            <ShieldCheck className="text-emerald-600" size={24} />
            <div>
              <p className="text-sm font-bold text-emerald-900">Secure Payment</p>
              <p className="text-xs text-emerald-700">Your data is encrypted and protected by industry standards.</p>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-xl shadow-brand-200"
          >
            Continue to Seat Selection
          </button>
        </div>
      </form>
    </div>
  );
}
