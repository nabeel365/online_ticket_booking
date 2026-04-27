"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plane, Train, Bus, Hotel, Search, Map, 
  Calendar, Star, TrendingUp, Sparkles, User, 
  MapPin, Bell, Globe, ArrowRight, MapIcon
} from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");
  
  // Shared state
  const [searchQuery, setSearchQuery] = useState(""); // For smart search
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [guests, setGuests] = useState("1 Guest");

  const tabs = [
    { id: "all", label: "Smart Search", icon: Sparkles },
    { id: "flights", label: "Flights", icon: Plane },
    { id: "hotels", label: "Hotels", icon: Hotel },
    { id: "trains", label: "Trains", icon: Train },
    { id: "buses", label: "Buses", icon: Bus },
  ];

  const handleSearch = () => {
    let q = searchQuery;
    if (activeTab !== "all") {
      q = `${from} to ${to}`;
    }
    router.push(`/search?q=${encodeURIComponent(q)}&type=${activeTab}`);
  };

  return (
    <main className="min-h-screen text-slate-50 flex flex-col items-center relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-amber-600/10 blur-[120px] pointer-events-none" />

      {/* Navbar */}
      <nav className="w-full max-w-7xl mx-auto flex justify-between items-center py-6 px-8 z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => router.push('/')}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Globe className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight">Lumina<span className="font-light text-slate-300">Travel</span></span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
        >
          <a href="#" className="hover:text-white transition-colors">Discover</a>
          <a href="#" className="hover:text-white transition-colors">AI Planner</a>
          <a href="#" className="hover:text-white transition-colors">Deals</a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-4"
        >
          <button className="p-2 rounded-full hover:bg-white/10 transition">
            <Bell className="w-5 h-5 text-slate-300" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-full glass hover:bg-white/10 transition text-sm font-medium">
            <User className="w-4 h-4" />
            <span>Sign In</span>
          </button>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="w-full max-w-5xl mx-auto px-6 pt-24 pb-16 flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-amber-500/30 text-amber-400 text-xs font-semibold mb-6 uppercase tracking-wider"
        >
          <Sparkles className="w-3 h-3" />
          Introducing AI Trip Planner
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
        >
          Where will your <br/>
          <span className="text-gold-gradient">next story</span> begin?
        </motion.h1>

        {/* Smart Search Interface */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-full max-w-4xl glass-panel rounded-3xl p-4 md:p-6 text-left"
        >
          {/* Tabs */}
          <div className="flex overflow-x-auto pb-4 mb-4 border-b border-white/10 hide-scrollbar gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id 
                      ? "bg-white text-slate-900 shadow-md" 
                      : "text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Dynamic Search Inputs based on Active Tab */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col md:flex-row gap-4 items-center"
            >
              
              {activeTab === 'all' && (
                <div className="flex-1 w-full relative">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Search className="w-5 h-5 text-slate-400" />
                  </div>
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
                    placeholder="e.g. 'Delhi to Mumbai tomorrow under ₹5000'"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:bg-white/10 transition-all text-lg"
                  />
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <Sparkles className="w-5 h-5 text-amber-400/70" />
                  </div>
                </div>
              )}

              {(activeTab === 'flights' || activeTab === 'trains' || activeTab === 'buses') && (
                <>
                  <div className="flex flex-1 w-full gap-2 relative bg-white/5 border border-white/10 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-amber-500/50 focus-within:bg-white/10 transition-all">
                    <div className="flex-1 flex flex-col justify-center px-4 border-r border-white/10">
                      <span className="text-xs text-slate-400 uppercase font-semibold">From</span>
                      <input 
                        type="text" 
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                        placeholder="City or Airport" 
                        className="bg-transparent border-none p-0 text-white placeholder:text-slate-500 focus:ring-0 text-base font-medium outline-none" 
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center px-4">
                      <span className="text-xs text-slate-400 uppercase font-semibold">To</span>
                      <input 
                        type="text" 
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                        placeholder="City or Airport" 
                        className="bg-transparent border-none p-0 text-white placeholder:text-slate-500 focus:ring-0 text-base font-medium outline-none" 
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 hover:bg-white/10 transition-colors flex flex-col justify-center">
                      <span className="text-xs text-slate-400 uppercase font-semibold">Date</span>
                      <input type="date" className="bg-transparent text-white outline-none text-sm" />
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'hotels' && (
                <>
                  <div className="flex-1 w-full relative">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                      <MapPin className="w-5 h-5 text-slate-400" />
                    </div>
                    <input 
                      type="text" 
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      placeholder="Where are you going?"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:bg-white/10 transition-all text-lg"
                    />
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 hover:bg-white/10 transition-colors flex flex-col justify-center">
                      <span className="text-xs text-slate-400 uppercase font-semibold">Check In</span>
                      <input type="date" className="bg-transparent text-white outline-none text-sm" />
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 hover:bg-white/10 transition-colors flex flex-col justify-center">
                      <span className="text-xs text-slate-400 uppercase font-semibold">Guests</span>
                      <select className="bg-transparent text-white outline-none text-sm appearance-none cursor-pointer">
                        <option value="1" className="text-black">1 Guest, 1 Room</option>
                        <option value="2" className="text-black">2 Guests, 1 Room</option>
                        <option value="3" className="text-black">4 Guests, 2 Rooms</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              <button 
                onClick={handleSearch}
                className="w-full md:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-bold rounded-2xl py-4 px-8 shadow-lg shadow-amber-500/25 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>Search</span>
                <ArrowRight className="w-5 h-5" />
              </button>

            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20 z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={TrendingUp}
            title="Smart Fare Prediction"
            desc="We analyze millions of routes to tell you exactly when to book for the lowest price."
            delay={0.1}
          />
          <FeatureCard 
            icon={MapIcon}
            title="Visual Route Experience"
            desc="Compare flights, trains, and buses on an interactive map. Find the perfect journey."
            delay={0.2}
          />
          <FeatureCard 
            icon={Star}
            title="Immersive Stays"
            desc="High-quality virtual room previews and smart amenity comparisons for luxury hotels."
            delay={0.3}
          />
        </div>
      </section>

      {/* Trending Destinations */}
      <section className="w-full max-w-7xl mx-auto px-6 py-10 z-10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Trending Escapes</h2>
            <p className="text-slate-400">Curated destinations based on your preferences</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-amber-400 hover:text-amber-300 font-medium transition-colors">
            View all <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <DestinationCard 
            image="https://images.unsplash.com/photo-1512343879784-a960bf40e4f2?q=80&w=600&auto=format&fit=crop"
            title="Goa, India"
            price="₹4,500"
            tag="Beach & Nightlife"
          />
          <DestinationCard 
            image="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=600&auto=format&fit=crop"
            title="Jaipur, India"
            price="₹3,200"
            tag="Heritage & Luxury"
          />
          <DestinationCard 
            image="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=600&auto=format&fit=crop"
            title="Maldives"
            price="₹45,000"
            tag="Premium Retreat"
          />
          <DestinationCard 
            image="https://images.unsplash.com/photo-1496372412473-e8548ffd82bc?q=80&w=600&auto=format&fit=crop"
            title="Kyoto, Japan"
            price="₹65,000"
            tag="Cultural Zen"
          />
        </div>
      </section>

      {/* Footer minimal */}
      <footer className="w-full border-t border-white/10 mt-20 py-8 text-center text-slate-500 z-10">
        <p>© 2026 Lumina Travel. All rights reserved.</p>
      </footer>
    </main>
  );
}

function FeatureCard({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="glass p-8 rounded-3xl hover:bg-white/5 transition-colors group"
    >
      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-blue-400" />
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{desc}</p>
    </motion.div>
  )
}

function DestinationCard({ image, title, price, tag }: { image: string, title: string, price: string, tag: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer"
    >
      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
      <img 
        src={image} 
        alt={title} 
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      
      <div className="absolute top-4 left-4 z-20">
        <span className="glass px-3 py-1 rounded-full text-xs font-medium text-white shadow-sm">
          {tag}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex justify-between items-end">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
          <div className="flex items-center text-slate-300 text-sm gap-1">
            <MapPin className="w-3 h-3" />
            <span>Trending</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 mb-1">From</p>
          <p className="text-lg font-bold text-amber-400">{price}</p>
        </div>
      </div>
    </motion.div>
  )
}
