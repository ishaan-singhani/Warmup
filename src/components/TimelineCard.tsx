import React from 'react';
import { CalendarDays } from 'lucide-react';
import type { TimelineEvent } from '../types/planner';

interface TimelineCardProps {
  timeline: TimelineEvent[];
}

export const TimelineCard: React.FC<TimelineCardProps> = ({ timeline }) => {
  return (
    <div className="glass-panel rounded-2xl border border-slate-200/60 dark:border-slate-800/60 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
        <CalendarDays className="h-5 w-5 text-emerald-500" />
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Meal Prep Timeline
        </h2>
      </div>

      <div className="mt-6 relative border-l border-slate-200 dark:border-slate-800 ml-3.5 space-y-6 max-h-[350px] overflow-y-auto pr-2">
        {timeline.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4 ml-0">No timeline events listed.</p>
        ) : (
          timeline.map((event, idx) => (
            <div key={idx} className="relative pl-7 group">
              {/* Dot Icon Indicator */}
              <div className="absolute -left-2.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 group-hover:border-emerald-500 transition-colors">
                <div className="h-2 w-2 rounded-full bg-slate-300 group-hover:bg-emerald-500 transition-colors" />
              </div>
              
              {/* Event Content */}
              <div>
                <span className="inline-block rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:text-slate-400 font-mono">
                  {event.time}
                </span>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300 font-semibold leading-relaxed">
                  {event.task}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
