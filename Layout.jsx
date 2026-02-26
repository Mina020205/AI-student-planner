import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { LayoutDashboard, BookOpen, ListTodo, Sparkles, BarChart3, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'Dashboard', page: 'Dashboard', icon: LayoutDashboard },
  { name: 'Predmeti', page: 'Subjects', icon: BookOpen },
  { name: 'Zadaci', page: 'Tasks', icon: ListTodo },
  { name: 'AI Planer', page: 'AIPlanner', icon: Sparkles },
  { name: 'Praćenje', page: 'StudyTracker', icon: BarChart3 },
];

export default function Layout({ children, currentPageName }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.title = 'AI Study Planner';
    const link = document.querySelector("link[rel~='icon']") || document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/jpeg';
    link.href = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698f8576ab7864ba4c375b8d/ea62337d8_IMG_20260219_234627_776.jpg";
    document.head.appendChild(link);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-sky-50 to-pink-50">
      <style>{`
        :root {
          --primary: #10b981;
          --primary-dark: #059669;
        }
      `}</style>
      
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-64 flex-col bg-white/80 backdrop-blur-xl border-r border-violet-100/60 shadow-sm">
        <div className="p-6 border-b border-violet-100/60">
          <Link to={createPageUrl('Dashboard')} className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-green-500 flex items-center justify-center shadow-lg shadow-emerald-200">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900 text-lg leading-tight">AI Study Planner</h1>
              <p className="text-xs text-violet-400">Tvoj asistent!</p>
            </div>
          </Link>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(item => {
            const isActive = currentPageName === item.page;
            return (
              <Link
                key={item.page}
                to={createPageUrl(item.page)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-100 to-teal-50 text-emerald-700 shadow-sm'
                    : 'text-emerald-600 hover:bg-emerald-50/60 hover:text-emerald-800'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-emerald-600' : 'text-emerald-400'}`} />
                {item.name}
                {isActive && (
                  <motion.div layoutId="activeNav" className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500" />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 text-center">StudyAI © 2026</p>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="lg:hidden sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
        <div className="flex items-center justify-between px-4 h-14">
          <Link to={createPageUrl('Dashboard')} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
