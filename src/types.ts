export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  departureCity: string;
  departureCode: string;
  departureTime: string;
  arrivalCity: string;
  arrivalCode: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
  class: 'Economy' | 'Business' | 'First';
}

export interface Passenger {
  firstName: string;
  lastName: string;
  email: string;
  passportNumber: string;
}

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: '1',
    airline: 'SkyGlide Airways',
    airlineLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=SA&backgroundColor=0c91eb',
    flightNumber: 'SG-102',
    departureCity: 'London',
    departureCode: 'LHR',
    departureTime: '08:30 AM',
    arrivalCity: 'New York',
    arrivalCode: 'JFK',
    arrivalTime: '11:45 AM',
    duration: '8h 15m',
    stops: 0,
    price: 450,
    class: 'Economy'
  },
  {
    id: '2',
    airline: 'Oceanic Air',
    airlineLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=OA&backgroundColor=064270',
    flightNumber: 'OA-442',
    departureCity: 'London',
    departureCode: 'LHR',
    departureTime: '10:15 AM',
    arrivalCity: 'New York',
    arrivalCode: 'JFK',
    arrivalTime: '01:30 PM',
    duration: '8h 15m',
    stops: 0,
    price: 520,
    class: 'Economy'
  },
  {
    id: '3',
    airline: 'Global Connect',
    airlineLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=GC&backgroundColor=f59e0b',
    flightNumber: 'GC-881',
    departureCity: 'London',
    departureCode: 'LHR',
    departureTime: '01:45 PM',
    arrivalCity: 'New York',
    arrivalCode: 'JFK',
    arrivalTime: '06:00 PM',
    duration: '9h 15m',
    stops: 1,
    price: 380,
    class: 'Economy'
  },
  {
    id: '4',
    airline: 'SkyGlide Airways',
    airlineLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=SA&backgroundColor=0c91eb',
    flightNumber: 'SG-205',
    departureCity: 'London',
    departureCode: 'LHR',
    departureTime: '06:00 PM',
    arrivalCity: 'New York',
    arrivalCode: 'JFK',
    arrivalTime: '09:15 PM',
    duration: '8h 15m',
    stops: 0,
    price: 610,
    class: 'Business'
  },
  {
    id: '5',
    airline: 'EuroWing',
    airlineLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=EW&backgroundColor=ef4444',
    flightNumber: 'EW-112',
    departureCity: 'London',
    departureCode: 'LHR',
    departureTime: '11:00 PM',
    arrivalCity: 'New York',
    arrivalCode: 'JFK',
    arrivalTime: '02:15 AM',
    duration: '8h 15m',
    stops: 0,
    price: 425,
    class: 'Economy'
  }
];
