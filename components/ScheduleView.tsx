'use client';

import { useAppointments } from '@/hooks/useAppointments';
import { DoctorSelector } from './DoctorSelector';
import { DayView } from './DayView';
import { WeekView } from './WeekView';
import { format, addDays, startOfWeek, endOfWeek } from 'date-fns';
import { useState, useEffect } from 'react';

const ControlButton = ({ children, onClick }: { children: React.ReactNode; onClick: () => void }) => (
  <button
    onClick={onClick}
    className="px-3 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700 transition-all"
  >
    {children}
  </button>
);

export function ScheduleView() {
  const {
    doctors,
    selectedDoctor,
    selectedDoctorId,
    setSelectedDoctorId,
    appointments,
    currentDate,
    setCurrentDate,
    view,
    setView,
    loading,
    error,
    searchTerm,
    setSearchTerm,
  } = useAppointments();

  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className="w-full max-w-7xl mx-auto my-8 p-1 sm:p-2 bg-white/70 backdrop-blur-xl dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-xl shadow-lg">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Appointment Scheduler</h1>
          {selectedDoctor && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{selectedDoctor.name} - {selectedDoctor.specialty}</p>
          )}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <input
              type="text"
              placeholder="Search patient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 w-full md:w-48 text-sm bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:border-slate-700"
          />
          <DoctorSelector doctors={doctors} selectedDoctorId={selectedDoctorId} onSelectDoctor={setSelectedDoctorId} />
          <ControlButton onClick={() => setView(view === 'day' ? 'week' : 'day')}>
            {view === 'day' ? 'Week View' : 'Day View'}
          </ControlButton>
          <ControlButton onClick={toggleTheme}>{theme === 'light' ? '🌙' : '☀️'}</ControlButton>
        </div>
      </header>

      <div className="flex items-center justify-center gap-2 my-2">
        <ControlButton onClick={() => setCurrentDate(p => addDays(p, view === 'day' ? -1 : -7))}>&lt;</ControlButton>
        <span className="font-semibold text-base text-slate-700 dark:text-slate-200 text-center w-60">
          {view === 'day' 
            ? format(currentDate, 'MMMM d, yyyy')
            : `${format(startOfWeek(currentDate, { weekStartsOn: 1 }), 'MMM d')} - ${format(endOfWeek(currentDate, { weekStartsOn: 1 }), 'MMM d, yyyy')}`
          }
        </span>
        <ControlButton onClick={() => setCurrentDate(p => addDays(p, view === 'day' ? 1 : 7))}>&gt;</ControlButton>
      </div>
      
      <main className="bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200 dark:border-slate-800">
        {loading && <p className="text-center text-slate-500">Loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        {!loading && !error && (
          view === 'day' 
            ? <DayView date={currentDate} appointments={appointments} />
            : <WeekView date={currentDate} appointments={appointments} />
        )}
      </main>
    </div>
  );
}