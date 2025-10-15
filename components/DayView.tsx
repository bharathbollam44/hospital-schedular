import { PopulatedAppointment } from '@/types';
import { getMinutes, getHours, isToday } from 'date-fns';
import { useState, useEffect } from 'react';

const APPOINTMENT_COLORS: { [key: string]: { bg: string, border: string, cardBorder: string } } = {
  Checkup:     { bg: 'bg-blue-100 dark:bg-blue-900', border: 'border-blue-500', cardBorder: 'dark:border-blue-800' },
  Consultation:{ bg: 'bg-green-100 dark:bg-green-900', border: 'border-green-500', cardBorder: 'dark:border-green-800' },
  'Follow-up': { bg: 'bg-orange-100 dark:bg-orange-900', border: 'border-orange-500', cardBorder: 'dark:border-orange-800' },
  Procedure:   { bg: 'bg-purple-100 dark:bg-purple-900', border: 'border-purple-500', cardBorder: 'dark:border-purple-800' },
};

const ROW_HEIGHT_IN_REM = 6;
const SLOTS_PER_HOUR = 2;

const TIME_SLOTS = Array.from({ length: 10 * SLOTS_PER_HOUR }, (_, i) => {
  const hour = 8 + Math.floor(i / SLOTS_PER_HOUR);
  const minute = (i % SLOTS_PER_HOUR) * (60 / SLOTS_PER_HOUR);
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
});

interface DayViewProps {
  date: Date;
  appointments: PopulatedAppointment[];
}

export function DayView({ date, appointments }: DayViewProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getAppointmentPosition = (appointment: PopulatedAppointment) => {
    const startTime = new Date(appointment.startTime);
    const top = (getHours(startTime) - 8) * 60 + getMinutes(startTime);
    return { top, height: appointment.duration };
  };

  const indicatorPosition = (currentTime.getHours() - 8) * 60 + currentTime.getMinutes();
  const showIndicator = isToday(date) && indicatorPosition >= 0 && indicatorPosition < 10 * 60;

  return (
    <div className="flex w-full">
      <div className="w-16 text-right pr-4 pt-2">
        {TIME_SLOTS.map((time) => (
          <div key={time} className="h-24 flex items-start justify-end relative">
            <span className="text-xs text-slate-400 dark:text-slate-500 -mt-2">{time}</span>
          </div>
        ))}
      </div>

      <div className="flex-1 grid grid-cols-1 relative">
        {TIME_SLOTS.map(time => (
          <div key={time} className="h-24 border-t border-dashed border-slate-200 dark:border-slate-800"></div>
        ))}

        {showIndicator && (
          <div className="absolute w-full flex items-center z-30" style={{ top: `${(indicatorPosition / (60 / SLOTS_PER_HOUR)) * ROW_HEIGHT_IN_REM}rem` }}>
            <div className="w-2 h-2 rounded-full bg-red-500 -ml-1 ring-2 ring-white dark:ring-slate-900"></div>
            <div className="w-full h-0.5 bg-red-500"></div>
          </div>
        )}

        {}
        {appointments.map(apt => {
          const { top, height } = getAppointmentPosition(apt);
          const color = APPOINTMENT_COLORS[apt.type] || APPOINTMENT_COLORS.Checkup;

          return (
            <div
              key={apt.id}
              className={`absolute left-2 right-2 flex flex-col p-3 rounded-lg border ${color.bg} ${color.border} ${color.cardBorder} shadow-sm transition-shadow hover:shadow-md`}
              style={{
                top: `${(top / (60 / SLOTS_PER_HOUR)) * ROW_HEIGHT_IN_REM}rem`,
                height: `${(height / (60 / SLOTS_PER_HOUR)) * ROW_HEIGHT_IN_REM}rem`,
                zIndex: top,
              }}
            >
              <p className="font-semibold text-slate-800 dark:text-slate-100">{apt.patient.name}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{apt.type}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-auto">{apt.duration} min</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}