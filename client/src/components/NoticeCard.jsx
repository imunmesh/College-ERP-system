import React from 'react';
import { Calendar, AlertCircle, ChevronRight } from 'lucide-react';
import Badge from './ui/Badge';

const NoticeCard = ({ notice, onReadMore }) => {
  const categoryVariant = {
    Exam: 'error',
    Event: 'indigo',
    Academic: 'warning',
    Notice: 'info'
  }[notice.category] || 'info';

  return (
    <div className={`p-4 rounded-xl border transition-all duration-200 ${
      notice.important
        ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/40'
        : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900'
    }`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant={categoryVariant}>{notice.category}</Badge>
          {notice.important && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
              <AlertCircle className="w-3.5 h-3.5" /> Urgent
            </span>
          )}
        </div>
        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium shrink-0">
          <Calendar className="w-3.5 h-3.5" />
          {notice.date}
        </span>
      </div>

      <h4 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
        {notice.title}
      </h4>

      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
        {notice.summary}
      </p>

      <div className="mt-3 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 pt-2.5">
        <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
          By {notice.author}
        </span>
        <button
          onClick={() => onReadMore && onReadMore(notice)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
        >
          View Notice <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default NoticeCard;
