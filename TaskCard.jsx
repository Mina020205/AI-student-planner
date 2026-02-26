import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Circle, ArrowUpCircle, MoreVertical, Pencil, Trash2, Clock } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import moment from 'moment';

const priorityStyles = {
  urgent: 'bg-red-100 text-red-700',
  high: 'bg-orange-100 text-orange-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
};
const priorityLabels = { urgent: 'Hitno', high: 'Visok', medium: 'Srednji', low: 'Nizak' };

const statusIcons = {
  todo: <Circle className="w-5 h-5 text-gray-400" />,
  in_progress: <ArrowUpCircle className="w-5 h-5 text-blue-500" />,
  completed: <CheckCircle2 className="w-5 h-5 text-green-500" />,
};

const typeLabels = {
  assignment: 'Zadatak', exam: 'Ispit', project: 'Projekat',
  reading: 'Čitanje', practice: 'Vežba', other: 'Ostalo',
};

export default function TaskCard({ task, subject, index, onStatusChange, onEdit, onDelete }) {
  const isOverdue = task.status !== 'completed' && task.due_date && moment(task.due_date).isBefore(moment(), 'day');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className={`bg-white rounded-xl border p-4 hover:shadow-md transition-all duration-300 ${isOverdue ? 'border-red-200' : 'border-gray-100'} ${task.status === 'completed' ? 'opacity-70' : ''}`}
    >
      <div className="flex items-start gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="mt-0.5 hover:opacity-70 transition-opacity shrink-0">
              {statusIcons[task.status]}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => onStatusChange(task, 'todo')}>
              <Circle className="w-4 h-4 mr-2 text-gray-400" /> Za uraditi
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange(task, 'in_progress')}>
              <ArrowUpCircle className="w-4 h-4 mr-2 text-blue-500" /> U toku
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange(task, 'completed')}>
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> Završeno
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            {subject && (
              <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: subject.color || '#6366f1' }} />
            )}
            <p className={`font-medium text-gray-900 truncate ${task.status === 'completed' ? 'line-through text-gray-400' : ''}`}>
              {task.title}
            </p>
          </div>
          {task.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-1">{task.description}</p>
          )}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {subject && <span className="text-xs text-gray-500">{subject.name}</span>}
            <Badge className={`text-xs px-2 py-0 border-0 ${priorityStyles[task.priority]}`}>
              {priorityLabels[task.priority]}
            </Badge>
            <Badge variant="secondary" className="text-xs px-2 py-0">
              {typeLabels[task.type] || task.type}
            </Badge>
            {task.due_date && (
              <span className={`text-xs flex items-center gap-1 ${isOverdue ? 'text-red-600 font-medium' : 'text-gray-400'}`}>
                <Clock className="w-3 h-3" />
                {moment(task.due_date).format('D. MMM')}
              </span>
            )}
            {task.estimated_hours && (
              <span className="text-xs text-gray-400">~{task.estimated_hours}h</span>
            )}
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(task)}>
              <Pencil className="w-4 h-4 mr-2" /> Izmeni
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(task)} className="text-red-600">
              <Trash2 className="w-4 h-4 mr-2" /> Obriši
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.div>
  );
}