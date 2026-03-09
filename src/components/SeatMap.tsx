import React from 'react';
import { motion } from 'motion/react';
import { Check, Info } from 'lucide-react';

interface SeatMapProps {
  onSelect: (seat: string) => void;
  selectedSeat: string | null;
}

export default function SeatMap({ onSelect, selectedSeat }: SeatMapProps) {
  const rows = 12;
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  
  const occupiedSeats = ['1A', '3C', '5F', '8B', '10D', '11E'];

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold font-display text-slate-900">Select Your Seat</h2>
          <p className="text-slate-500">Choose your preferred spot for the journey</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-slate-100 border border-slate-200"></div>
            <span className="text-xs font-bold text-slate-500 uppercase">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-brand-600"></div>
            <span className="text-xs font-bold text-slate-500 uppercase">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-slate-300"></div>
            <span className="text-xs font-bold text-slate-500 uppercase">Occupied</span>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto bg-slate-50 rounded-[40px] p-8 border border-slate-200 shadow-inner">
        {/* Cockpit area */}
        <div className="w-full h-24 bg-slate-200 rounded-t-[60px] mb-12 relative flex items-center justify-center">
           <div className="w-12 h-1 bg-slate-400 rounded-full absolute top-4"></div>
           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Cockpit</span>
        </div>

        <div className="grid grid-cols-7 gap-y-4">
          {/* Column labels */}
          <div className="col-span-1"></div>
          {cols.map((col, i) => (
            <React.Fragment key={col}>
              <div className="text-center text-xs font-bold text-slate-400 mb-2">{col}</div>
              {i === 2 && <div className="col-span-1"></div>}
            </React.Fragment>
          ))}

          {/* Seat rows */}
          {Array.from({ length: rows }).map((_, rowIndex) => {
            const rowNum = rowIndex + 1;
            return (
              <React.Fragment key={rowNum}>
                <div className="flex items-center justify-center text-xs font-bold text-slate-400">{rowNum}</div>
                {cols.map((col, colIndex) => {
                  const seatId = `${rowNum}${col}`;
                  const isOccupied = occupiedSeats.includes(seatId);
                  const isSelected = selectedSeat === seatId;

                  return (
                    <React.Fragment key={seatId}>
                      <button
                        disabled={isOccupied}
                        onClick={() => onSelect(seatId)}
                        className={`
                          aspect-square w-10 rounded-lg flex items-center justify-center transition-all
                          ${isOccupied ? 'bg-slate-300 cursor-not-allowed' : 
                            isSelected ? 'bg-brand-600 text-white shadow-lg shadow-brand-200 scale-110' : 
                            'bg-white border border-slate-200 hover:border-brand-400 hover:bg-brand-50'}
                        `}
                      >
                        {isSelected && <Check size={16} />}
                      </button>
                      {colIndex === 2 && <div className="col-span-1 flex items-center justify-center text-[10px] font-bold text-slate-300 uppercase rotate-90">Aisle</div>}
                    </React.Fragment>
                  );
                })}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className="mt-8 p-4 bg-brand-50 rounded-2xl flex items-start gap-3">
        <Info className="text-brand-600 shrink-0 mt-0.5" size={18} />
        <p className="text-sm text-brand-800">
          Seats in rows 1-4 are <strong>Premium Economy</strong> and include extra legroom and priority boarding.
        </p>
      </div>
    </div>
  );
}
