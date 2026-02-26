import React from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2 } from 'lucide-react';
import moment from 'moment';

export default function TodaySchedule({ plan, subjects }) {
  const subjectMap = {};
  subjects.forEach(s => { subjectMap[s.name] = s; });

  const todayStr = moment().format('YYYY-MM-DD');
  const todayItems = plan?.schedule?.filter(item => item.date === todayStr) || [];

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-5">Današnji plan</h3>

      {todayItems.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-400 text-sm">Nema planiranih sesija za danas</p>
          <p className="text-gray-300 text-xs mt-1">Generiši plan pomoću AI planera</p>
        </div>
      ) : (
        <div className="space-y-3 relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gray-200" />
          {todayItems.map((item, i) => {
            const subject = subjectMap[item.subject];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 relative"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center z-10 shrink-0"
                  style={{ backgroundColor: (subject?.color || '#6366f1') + '20' }}
                >
                  <Clock className="w-4 h-4" style={{ color: subject?.color || '#6366f1' }} />
                </div>
                <div className="flex-1 bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900 text-sm">{item.subject}</p>
                    <span className="text-xs text-gray-400">{item.time_slot}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{item.task}</p>
                  {item.tip && (
                    <p className="text-xs text-emerald-600 mt-1 italic">💡 {item.tip}</p>
                  )}
                  <span className="text-xs text-gray-400 mt-1 block">{item.duration_minutes} min</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}