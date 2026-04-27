"use client";

import React, { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  ArrowLeft, Filter, Plane, Train, Bus, Hotel, 
  Clock, ArrowRight, Star, MapPin 
} from "lucide-react";

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawQuery = searchParams.get("q") || "";
  const type = searchParams.get("type") || "all";

  // Parse the query roughly to show dynamic text
  const query = rawQuery.replace(/ to /gi, " ➔ ") || "your destination";

  // Robust Mock data for search results across all categories
  const allResults = [
    // FLIGHTS
    { id: 101, mode: "Flight", icon: Plane, provider: "AeroLuxe", departure: "10:00 AM", arrival: "12:30 PM", duration: "2h 30m", price: "₹6,500", type: "Premium Economy", rating: 4.8 },
    { id: 102, mode: "Flight", icon: Plane, provider: "SkyConnect", departure: "02:15 PM", arrival: "05:00 PM", duration: "2h 45m", price: "₹5,200", type: "Economy", rating: 4.5 },
    { id: 103, mode: "Flight", icon: Plane, provider: "LuminaAir First", departure: "08:00 AM", arrival: "10:15 AM", duration: "2h 15m", price: "₹18,500", type: "First Class", rating: 5.0 },
    // TRAINS
    { id: 201, mode: "Train", icon: Train, provider: "Vande Bharat Express", departure: "06:00 AM", arrival: "02:00 PM", duration: "8h 00m", price: "₹2,100", type: "Executive Chair Car", rating: 4.6 },
    { id: 202, mode: "Train", icon: Train, provider: "Rajdhani Express", departure: "05:00 PM", arrival: "08:30 AM", duration: "15h 30m", price: "₹3,400", type: "1A AC First Class", rating: 4.7 },
    { id: 203, mode: "Train", icon: Train, provider: "Shatabdi Express", departure: "07:30 AM", arrival: "01:15 PM", duration: "5h 45m", price: "₹1,500", type: "AC Chair Car", rating: 4.4 },
    // BUSES
    { id: 301, mode: "Bus", icon: Bus, provider: "Nova Premium Travels", departure: "10:00 PM", arrival: "07:00 AM", duration: "9h 00m", price: "₹1,800", type: "Volvo AC Sleeper", rating: 4.3 },
    { id: 302, mode: "Bus", icon: Bus, provider: "ZingBus Luxury", departure: "11:30 PM", arrival: "09:00 AM", duration: "9h 30m", price: "₹1,500", type: "AC Seater/Sleeper", rating: 4.2 },
    // HOTELS
    { id: 401, mode: "Hotel", icon: Hotel, provider: "The Taj Mahal Palace", location: "City Center", features: "Sea View, Pool, Spa", price: "₹22,000", type: "Luxury Suite", rating: 4.9 },
    { id: 402, mode: "Hotel", icon: Hotel, provider: "ITC Maurya", location: "Diplomatic Enclave", features: "Breakfast included, Gym", price: "₹15,500", type: "Executive Room", rating: 4.8 },
    { id: 403, mode: "Hotel", icon: Hotel, provider: "Oberoi Amarvilas", location: "Near Landmark", features: "Premium View, Private Butler", price: "₹45,000", type: "Presidential Suite", rating: 5.0 },
  ];

  // Filter based on the selected tab
  let filteredResults = allResults;
  if (type !== "all") {
    filteredResults = allResults.filter(r => 
      (type === 'flights' && r.mode === 'Flight') || 
      (type === 'trains' && r.mode === 'Train') || 
      (type === 'buses' && r.mode === 'Bus') ||
      (type === 'hotels' && r.mode === 'Hotel')
    );
  }

  // Fallback if somehow filter fails, just show flights
  if (filteredResults.length === 0) {
    filteredResults = allResults.filter(r => r.mode === 'Flight');
  }

  return (
    <main className="min-h-screen text-slate-50 flex flex-col items-center relative overflow-hidden pb-20">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px] pointer-events-none" />
      
      {/* Header */}
      <header className="w-full max-w-5xl mx-auto px-6 py-8 flex items-center justify-between z-10">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <div 
          className="text-xl font-bold tracking-tight cursor-pointer"
          onClick={() => router.push('/')}
        >
          Lumina<span className="font-light text-slate-300">Travel</span>
        </div>
        <div className="w-20"></div> {/* Spacer for centering */}
      </header>

      <section className="w-full max-w-5xl mx-auto px-6 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Search Results</h1>
          <p className="text-slate-400">
            Showing best options for <span className="text-amber-400 font-medium">"{query}"</span>
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-64 flex-shrink-0"
          >
            <div className="glass p-6 rounded-3xl">
              <div className="flex items-center gap-2 mb-6 text-lg font-semibold">
                <Filter className="w-5 h-5 text-amber-400" />
                Filters
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-slate-400 mb-3">Price Range</h3>
                  <input type="range" className="w-full accent-amber-500" />
                  <div className="flex justify-between text-xs text-slate-500 mt-2">
                    <span>₹0</span>
                    <span>₹50,000+</span>
                  </div>
                </div>

                {type !== 'hotels' && (
                  <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-3">Stops</h3>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm text-slate-300">
                        <input type="checkbox" defaultChecked className="rounded border-white/10 bg-white/5 text-amber-500 focus:ring-amber-500" /> Direct
                      </label>
                      <label className="flex items-center gap-2 text-sm text-slate-300">
                        <input type="checkbox" className="rounded border-white/10 bg-white/5 text-amber-500 focus:ring-amber-500" /> 1 Stop
                      </label>
                    </div>
                  </div>
                )}

                {type === 'hotels' && (
                  <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-3">Star Rating</h3>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm text-slate-300">
                        <input type="checkbox" defaultChecked className="rounded border-white/10 bg-white/5 text-amber-500 focus:ring-amber-500" /> 5 Star
                      </label>
                      <label className="flex items-center gap-2 text-sm text-slate-300">
                        <input type="checkbox" defaultChecked className="rounded border-white/10 bg-white/5 text-amber-500 focus:ring-amber-500" /> 4 Star
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Results List */}
          <div className="flex-1 space-y-4">
            {filteredResults.map((result, i) => {
              const Icon = result.icon;
              const isHotel = result.mode === "Hotel";

              return (
                <motion.div 
                  key={result.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-6 rounded-3xl hover:bg-white/5 transition-all group flex flex-col md:flex-row items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-6 w-full md:w-auto">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-8 h-8 text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold">{result.provider}</h3>
                        <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-slate-300">{result.type}</span>
                        <div className="flex items-center gap-1 text-xs text-amber-400 ml-2">
                          <Star className="w-3 h-3 fill-amber-400" /> {result.rating}
                        </div>
                      </div>

                      {isHotel ? (
                        <div className="flex flex-col text-slate-400 text-sm gap-1 mt-2">
                          <div className="flex items-center gap-1 text-white">
                            <MapPin className="w-4 h-4 text-amber-500"/>
                            {result.location}
                          </div>
                          <span className="text-xs">{result.features}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-4 text-slate-400 text-sm mt-2">
                          <div className="flex flex-col">
                            <span className="text-white font-medium">{result.departure}</span>
                          </div>
                          <div className="flex flex-col items-center px-4">
                            <span className="text-xs mb-1 flex items-center gap-1"><Clock className="w-3 h-3"/> {result.duration}</span>
                            <div className="h-px w-16 bg-white/20 relative">
                              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                            </div>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-white font-medium">{result.arrival}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center justify-between md:justify-center w-full md:w-auto border-t border-white/10 md:border-t-0 md:border-l md:border-white/10 pt-4 md:pt-0 md:pl-6 gap-4">
                    <div className="text-2xl font-bold text-white">{result.price}</div>
                    <button 
                      onClick={() => router.push(`/booking?id=${result.id}&type=${result.mode}`)}
                      className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                    >
                      Book Now
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <SearchResultsContent />
    </Suspense>
  )
}
