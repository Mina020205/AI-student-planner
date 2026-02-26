import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar } from 'lucide-react';
import moment from 'moment';

export default function WelcomeHero({ userName }) {
  const [greeting, setGreeting] = useState('');
  
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Dobro jutro');
    else if (hour < 18) setGreeting('Dobar dan');
    else setGreeting('Dobro veče');
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-green-500 p-8 text-white shadow-xl shadow-emerald-200"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-sm" />
      <div className="absolute bottom-0 left-0 w-52 h-52 bg-teal-400/20 rounded-full translate-y-1/2 -translate-x-1/4 blur-sm" />
      <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-yellow-300/20 rounded-full blur-md" />
      
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-emerald-100 text-sm mb-3">
            <Calendar className="w-4 h-4" />
            <span>{moment().format('dddd, D. MMMM YYYY.')}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {greeting}, {userName || 'Studente'}! 🎉
          </h1>
          <p className="text-emerald-100 text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            Hajde da organizujemo tvoj dan!
          </p>
        </div>
        <div className="hidden md:flex text-7xl select-none">🚀</div>
      </div>
    </motion.div>
  );
}