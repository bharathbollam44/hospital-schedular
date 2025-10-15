import { PopulatedAppointment } from '@/types';
import { format, startOfWeek, addDays, getDay, getHours, getMinutes, parseISO } from 'date-fns';

const APPOINTMENT_COLORS: { [key: string]: { bg: string, border: string, cardBorder: string } } = {
  Checkup:     { bg: 'bg-blue-100 dark:bg-blue-900', border: 'border-blue-500', cardBorder: 'dark:border-blue-800' },
  Consultation:{ bg: 'bg-green-100 dark:bg-green-900', border: 'border-green-500', cardBorder: 'dark:border-green-800' },
  'Follow-up': { bg: 'bg-orange-100 dark:bg-orange-900', border: 'border-orange-500', cardBorder: 'dark:border-orange-800' },
  Procedure:   { bg: 'bg-purple-100 dark:bg-purple-900', border: 'border-purple-500', cardBorder: 'dark:border-purple-800' },
};

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TOTAL_VIEWABLE_MINUTES = 10 * 60;

interface WeekViewProps {
  date: Date;
  appointments: PopulatedAppointment[];
}

export function WeekView({ date, appointments }: WeekViewProps) {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });

  return (
    <div className="flex flex-col w-full border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900">
      {}
      <div className="grid grid-cols-7 text-center font-semibold text-slate-700 dark:text-slate-300">
        {DAYS.map((day, i) => (
          <div key={day} className="py-2 border-b border-slate-200 dark:border-slate-800">
            <p className="text-sm">{day}</p>
            <p className="text-xs font-normal text-slate-500">{format(addDays(weekStart, i), 'd')}</p>
          </div>
        ))}
      </div>

      {}
      <div className="grid grid-cols-7 flex-1 relative h-[60rem]">
        {}
        {DAYS.map((_, i) => (
          <div key={i} className="border-r border-slate-200 dark:border-slate-800 h-full">
            {Array.from({ length: 10 }).map((__, j) => (
              <div key={j} className="h-[6rem] border-t border-dashed border-slate-200 dark:border-slate-800"></div>
            ))}
          </div>
        ))}

        {}
        {appointments.map(apt => {
          const startTime = parseISO(apt.startTime);
          const dayIndex = (getDay(startTime) + 6) % 7;
          
          const topMinutes = (getHours(startTime) - 8) * 60 + getMinutes(startTime);
          
          const topPercent = (topMinutes / TOTAL_VIEWABLE_MINUTES) * 100;
          const heightPercent = (apt.duration / TOTAL_VIEWABLE_MINUTES) * 100;
          
          const color = APPOINTMENT_COLORS[apt.type] || APPOINTMENT_COLORS.Checkup;

          return (
            <div
              key={apt.id}
              className={`absolute p-1 rounded-md border-l-4 shadow-sm text-left overflow-hidden ${color.bg} ${color.border} ${color.cardBorder}`}
              style={{
                top: `${topPercent}%`,
                height: `${heightPercent}%`,
                left: `calc(${(dayIndex / 7) * 100}% + 4px)`,
                width: `calc(${(1 / 7) * 100}% - 8px)`,
                zIndex: topMinutes 
              }}
            >
              <p className="font-semibold text-xs text-slate-800 dark:text-slate-100 truncate">{apt.patient.name}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">{apt.type}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}