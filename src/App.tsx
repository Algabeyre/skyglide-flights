import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plane, ChevronRight, ArrowLeft } from 'lucide-react';
import Navbar from './components/Navbar';
import SearchForm from './components/SearchForm';
import FlightCard from './components/FlightCard';
import Filters from './components/Filters';
import SeatMap from './components/SeatMap';
import PassengerForm from './components/PassengerForm';
import BookingSummary from './components/BookingSummary';
import { Flight, MOCK_FLIGHTS, Passenger } from './types';

type AppStep = 'search' | 'results' | 'passenger' | 'seat' | 'summary';

export default function App() {
  const [step, setStep] = React.useState<AppStep>('search');
  const [selectedFlight, setSelectedFlight] = React.useState<Flight | null>(null);
  const [passenger, setPassenger] = React.useState<Passenger | null>(null);
  const [selectedSeat, setSelectedSeat] = React.useState<string | null>(null);
  const [flights, setFlights] = React.useState<Flight[]>(MOCK_FLIGHTS);

  const handleSearch = (data: any) => {
    // In a real app, we'd fetch flights here
    setStep('results');
  };

  const handleFlightSelect = (flight: Flight) => {
    setSelectedFlight(flight);
    setStep('passenger');
  };

  const handlePassengerSubmit = (data: Passenger) => {
    setPassenger(data);
    setStep('seat');
  };

  const handleSeatSelect = (seat: string) => {
    setSelectedSeat(seat);
  };

  const handleConfirmBooking = () => {
    if (selectedSeat) {
      setStep('summary');
    }
  };

  const goBack = () => {
    if (step === 'results') setStep('search');
    if (step === 'passenger') setStep('results');
    if (step === 'seat') setStep('passenger');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Navbar />

      <AnimatePresence mode="wait">
        {step === 'search' && (
          <motion.div
            key="search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section */}
            <div className="bg-brand-900 pt-20 pb-40 px-4 relative overflow-hidden">
              <div className="max-w-7xl mx-auto relative z-10 text-center">
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-4xl md:text-6xl font-bold font-display text-white mb-6"
                >
                  Where will your next <br />
                  <span className="text-brand-400">adventure</span> take you?
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-brand-200 text-lg md:text-xl max-w-2xl mx-auto"
                >
                  Discover the world with SkyGlide. Premium flights at unbeatable prices.
                </motion.p>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-brand-400 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-600 rounded-full blur-3xl"></div>
              </div>
            </div>

            <SearchForm onSearch={handleSearch} />

            {/* Featured Destinations */}
            <div className="max-w-7xl mx-auto px-4 mt-24">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-3xl font-bold font-display text-slate-900">Popular Destinations</h2>
                  <p className="text-slate-500">Handpicked locations for your next trip</p>
                </div>
                <button className="text-brand-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
                  View all <ChevronRight size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { city: 'Paris', country: 'France', price: 299, img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80' },
                  { city: 'Tokyo', country: 'Japan', price: 850, img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80' },
                  { city: 'Bali', country: 'Indonesia', price: 620, img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80' },
                ].map((dest, i) => (
                  <motion.div 
                    key={dest.city}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group cursor-pointer"
                  >
                    <div className="relative h-80 rounded-[32px] overflow-hidden mb-4">
                      <img 
                        src={dest.img} 
                        alt={dest.city} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute bottom-6 left-6 text-white">
                        <p className="text-sm font-medium opacity-80">{dest.country}</p>
                        <h3 className="text-2xl font-bold">{dest.city}</h3>
                      </div>
                      <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm font-bold border border-white/30">
                        From ${dest.price}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-7xl mx-auto px-4 py-12"
          >
            <button 
              onClick={goBack}
              className="flex items-center gap-2 text-slate-500 font-bold mb-8 hover:text-brand-600 transition-colors"
            >
              <ArrowLeft size={20} />
              Back to Search
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              <aside className="lg:col-span-1">
                <Filters onFilterChange={() => {}} />
              </aside>

              <main className="lg:col-span-3 space-y-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold font-display text-slate-900">
                    {flights.length} Flights Found
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-400 font-bold">Sort by:</span>
                    <select className="bg-transparent border-none text-sm font-bold text-brand-600 focus:ring-0 cursor-pointer">
                      <option>Cheapest First</option>
                      <option>Fastest First</option>
                      <option>Best Experience</option>
                    </select>
                  </div>
                </div>

                {flights.map((flight) => (
                  <FlightCard 
                    key={flight.id} 
                    flight={flight} 
                    onSelect={handleFlightSelect} 
                  />
                ))}
              </main>
            </div>
          </motion.div>
        )}

        {(step === 'passenger' || step === 'seat') && (
          <motion.div
            key="booking-flow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-5xl mx-auto px-4 py-12"
          >
            <div className="flex items-center justify-between mb-12">
              <button 
                onClick={goBack}
                className="flex items-center gap-2 text-slate-500 font-bold hover:text-brand-600 transition-colors"
              >
                <ArrowLeft size={20} />
                Back
              </button>

              <div className="flex items-center gap-4">
                <div className={`flex items-center gap-2 ${step === 'passenger' ? 'text-brand-600' : 'text-emerald-600'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step === 'passenger' ? 'border-brand-600 bg-brand-50' : 'border-emerald-600 bg-emerald-50'}`}>
                    {step === 'passenger' ? '1' : '✓'}
                  </div>
                  <span className="font-bold text-sm hidden sm:block">Details</span>
                </div>
                <div className="w-12 h-[2px] bg-slate-200"></div>
                <div className={`flex items-center gap-2 ${step === 'seat' ? 'text-brand-600' : 'text-slate-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step === 'seat' ? 'border-brand-600 bg-brand-50' : 'border-slate-200'}`}>
                    2
                  </div>
                  <span className="font-bold text-sm hidden sm:block">Seat Selection</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                {step === 'passenger' ? (
                  <PassengerForm onSubmit={handlePassengerSubmit} />
                ) : (
                  <SeatMap onSelect={handleSeatSelect} selectedSeat={selectedSeat} />
                )}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sticky top-24 shadow-xl shadow-slate-200/50">
                  <h3 className="font-bold text-lg mb-6">Booking Summary</h3>
                  
                  {selectedFlight && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <img src={selectedFlight.airlineLogo} className="w-10 h-10 rounded-lg" alt="" />
                        <div>
                          <p className="font-bold text-slate-800">{selectedFlight.airline}</p>
                          <p className="text-xs text-slate-400 font-bold">{selectedFlight.flightNumber}</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center py-4 border-y border-slate-50">
                        <div className="text-center">
                          <p className="text-xl font-bold text-slate-900">{selectedFlight.departureCode}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Depart</p>
                        </div>
                        <Plane size={16} className="text-brand-400 rotate-90" />
                        <div className="text-center">
                          <p className="text-xl font-bold text-slate-900">{selectedFlight.arrivalCode}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Arrive</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Base Fare</span>
                          <span className="font-bold text-slate-800">${selectedFlight.price}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Taxes & Fees</span>
                          <span className="font-bold text-slate-800">$42</span>
                        </div>
                        {selectedSeat && (
                          <div className="flex justify-between text-sm text-brand-600">
                            <span className="font-medium">Seat {selectedSeat}</span>
                            <span className="font-bold">$0</span>
                          </div>
                        )}
                        <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                          <span className="font-bold text-slate-900">Total</span>
                          <span className="text-2xl font-bold text-brand-600">${selectedFlight.price + 42}</span>
                        </div>
                      </div>

                      {step === 'seat' && (
                        <button 
                          disabled={!selectedSeat}
                          onClick={handleConfirmBooking}
                          className={`w-full py-4 rounded-2xl font-bold transition-all shadow-xl ${
                            selectedSeat 
                            ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-brand-200' 
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                          }`}
                        >
                          Confirm & Pay
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'summary' && selectedFlight && passenger && selectedSeat && (
          <BookingSummary 
            flight={selectedFlight} 
            passenger={passenger} 
            seat={selectedSeat} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
