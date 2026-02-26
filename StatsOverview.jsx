import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Target, TrendingUp } from 'lucide-react';

const stats = [
  { key: 'subjects', label: 'Predmeti', icon: BookOpen, emoji: '📚', iconColor: '#3b82f6', bg: 'bg-gradient-to-br from-blue-50 to-sky-100', border: 'border-blue-100' },
  { key: 'pending', label: 'Aktivni zadaci', icon: Target, emoji: '🎯', iconColor: '#f59e0b', bg: 'bg-gradient-to-br from-amber-50 to-orange-100', border: 'border-amber-100' },
  { key: 'hours', label: 'Sati ove nedelje', icon: Clock, emoji: '⏱️', iconColor: '#10b981', bg: 'bg-gradient-to-br from-emerald-50 to-green-100', border: 'border-emerald-100' },
  { key: 'completed', label: 'Završeno', icon: TrendingUp, emoji: '🏆', iconColor: '#8b5cf6', bg: 'bg-gradient-to-br from-violet-50 to-purple-100', border: 'border-violet-100' },
];

export default function StatsOverview({ data }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className={`${stat.bg} rounded-2xl border ${stat.border} p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-default`}
        >
          <div className="flex items-center justify-between mb-3">
            <stat.icon className="w-5 h-5" style={{ color: stat.iconColor }} />
            <span className="text-2xl">{stat.emoji}</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{data[stat.key] ?? 0}</p>
          <p className="text-sm text-gray-500 mt-1 font-medium">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}