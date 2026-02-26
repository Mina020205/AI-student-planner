import React from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import moment from 'moment';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const priorityStyles = {
  urgent: 'bg-red-100 text-red-700 border-red-200',
  high: 'bg-orange-100 text-orange-700 border-orange-200',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  low: 'bg-green-100 text-green-700 border-green-200',
};

const typeLabels = {
  assignment: 'Zadatak',
  exam: 'Ispit',
  project: 'Projekat',
  reading: 'Čitanje',
  practice: 'Vežba',
  other: 'Ostalo',
};

export default function UpcomingDeadlines({ tasks, subjects }) {
  const subjectMap = {};
  subjects.forEach(s => { subjectMap[s.id] = s; });

  const upcoming = tasks
    .filter(t => t.status !== 'completed' && t.due_date)
    .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
    .slice(0, 5);

  const getDaysLeft = (date) => {
    const diff = moment(date).diff(moment(), 'days');
    if (diff < 0) return { text: 'Zakasnelo!', urgent: true };
    if (diff === 0) return { text: 'Danas', urgent: true };
    if (diff === 1) return { text: 'Sutra', urgent: false };
    return { text: `Za ${diff} dana`, urgent: false };
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-gray-900">Predstojeći rokovi</h3>
        <Link to={createPageUrl('Tasks')} className="text-sm text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
          Svi zadaci <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {upcoming.length === 0 ? (
        <p className="text-gray-400 text-sm text-center py-8">Nema predstojećih rokova 🎉</p>
      ) : (
        <div className="space-y-3">
          {upcoming.map((task, i) => {
            const days = getDaysLeft(task.due_date);
            const subject = subjectMap[task.subject_id];
            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <div className="w-1 h-10 rounded-full" style={{ backgroundColor: subject?.color || '#6366f1' }} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{task.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{subject?.name || ''}</span>
                    <Badge variant="secondary" className={`text-xs px-2 py-0 ${priorityStyles[task.priority]}`}>
                      {typeLabels[task.type] || task.type}
                    </Badge>
                  </div>
                </div>
                <div className={`text-sm font-medium flex items-center gap-1 ${days.urgent ? 'text-red-600' : 'text-gray-500'}`}>
                  {days.urgent && <AlertTriangle className="w-3.5 h-3.5" />}
                  <Clock className="w-3.5 h-3.5" />
                  {days.text}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}