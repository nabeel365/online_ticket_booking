"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CheckCircle2, User, CreditCard, Armchair } from "lucide-react";

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");
  const type = searchParams.get("type");

  const [step, setStep] = useState(1);

  const steps = [
    { num: 1, title: "Select Seat", icon: Armchair },
    { num: 2, title: "Details", icon: User },
    { num: 3, title: "Payment", icon: CreditCard },
  ];

  return (
    <main className="min-h-screen text-slate-50 flex flex-col items-center relative overflow-hidden pb-20">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-amber-600/10 blur-[120px] pointer-events-none" />
      
      {/* Header */}
      <header className="w-full max-w-4xl mx-auto px-6 py-8 flex items-center justify-between z-10">
        <button 
          onClick={() => step > 1 ? setStep(step - 1) : router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <div className="text-xl font-bold tracking-tight">Booking <span className="font-light text-amber-400">{type}</span></div>
        <div className="w-20"></div>
      </header>

      <section className="w-full max-w-3xl mx-auto px-6 z-10">
        {/* Stepper */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/10 z-0"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-amber-500 z-0 transition-all duration-500"
            style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
          ></div>
          
          {steps.map((s) => {
            const Icon = s.icon;
            const isActive = step >= s.num;
            return (
              <div key={s.num} className="relative z-10 flex flex-col items-center gap-2 bg-[#020617] px-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${isActive ? 'bg-amber-500 border-amber-500 text-slate-900' : 'bg-white/5 border-white/20 text-slate-400'}`}>
                  {step > s.num ? <CheckCircle2 className="w-5 h-5 text-slate-900" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`text-xs font-medium ${isActive ? 'text-white' : 'text-slate-500'}`}>{s.title}</span>
              </div>
            )
          })}
        </div>

        {/* Content Area */}
        <div className="glass p-8 rounded-3xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col items-center"
              >
                <h2 className="text-2xl font-bold mb-6">Choose Your Seat</h2>
                <div className="w-full max-w-sm grid grid-cols-4 gap-4 mb-8 p-6 bg-white/5 rounded-2xl border border-white/10">
                  {/* Mock Seat Map */}
                  {Array.from({length: 16}).map((_, i) => (
                    <button 
                      key={i} 
                      className={`h-12 rounded-xl flex items-center justify-center font-bold transition-all ${i === 5 || i === 12 ? 'bg-white/10 text-white/30 cursor-not-allowed' : 'bg-white/20 hover:bg-amber-500 hover:text-slate-900 text-slate-300 focus:bg-amber-500 focus:text-slate-900'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => setStep(2)}
                  className="w-full bg-amber-500 text-slate-900 font-bold py-4 rounded-xl hover:bg-amber-400 transition-colors"
                >
                  Confirm Seat
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold mb-6">Passenger Details</h2>
                <div className="space-y-4 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
                    <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50" placeholder="+91 98765 43210" />
                  </div>
                </div>
                <button 
                  onClick={() => setStep(3)}
                  className="w-full bg-amber-500 text-slate-900 font-bold py-4 rounded-xl hover:bg-amber-400 transition-colors"
                >
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold mb-6">Complete Payment</h2>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
                  <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
                    <span className="text-slate-400">Total Amount</span>
                    <span className="text-2xl font-bold text-amber-400">₹6,500</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Card Number</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50" placeholder="**** **** **** ****" />
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-slate-400 mb-2">Expiry</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50" placeholder="MM/YY" />
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-slate-400 mb-2">CVV</label>
                        <input type="password" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50" placeholder="***" />
                      </div>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => alert("Payment successful! Your ticket is booked.")}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold py-4 rounded-xl hover:from-amber-400 hover:to-amber-500 transition-colors shadow-lg shadow-amber-500/25"
                >
                  Pay ₹6,500 Now
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <BookingContent />
    </Suspense>
  )
}
