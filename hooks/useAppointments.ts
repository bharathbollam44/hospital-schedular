import { useState, useEffect, useMemo } from 'react';
import { Doctor, PopulatedAppointment } from '@/types';
import { appointmentService } from '@/services/appointmentService';
import { isSameDay, isWithinInterval, startOfWeek, endOfWeek } from 'date-fns';

export function useAppointments() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);
  const [allAppointments, setAllAppointments] = useState<PopulatedAppointment[]>([]);
  
  const [currentDate, setCurrentDate] = useState(new Date('2025-10-20'));
  const [view, setView] = useState<'day' | 'week'>('day');

  const [searchTerm, setSearchTerm] = useState('');
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const fetchedDoctors = await appointmentService.getAllDoctors();
        setDoctors(fetchedDoctors);
        if (fetchedDoctors.length > 0) {
          setSelectedDoctorId(fetchedDoctors[0].id);
        }
      } catch (err) {
        setError('Failed to fetch doctors.');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  useEffect(() => {
    if (!selectedDoctorId) return;

    const fetchAppointments = async () => {
      try {
        setLoading(true);
        const fetchedAppointments = await appointmentService.getAppointmentsByDoctor(selectedDoctorId);
        setAllAppointments(fetchedAppointments);
      } catch (err) {
        setError('Failed to fetch appointments.');
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, [selectedDoctorId]);

  const selectedDoctor = useMemo(() => {
    return doctors.find(doc => doc.id === selectedDoctorId) || null;
  }, [selectedDoctorId, doctors]);

  const filteredAppointments = useMemo(() => {
    let appointmentsByDate = [];

    if (view === 'day') {
      appointmentsByDate = allAppointments.filter(apt => isSameDay(new Date(apt.startTime), currentDate));
    } else { // 'week' view
      const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
      const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
      appointmentsByDate = allAppointments.filter(apt => isWithinInterval(new Date(apt.startTime), { start: weekStart, end: weekEnd }));
    }

    if (searchTerm.trim() === '') {
      return appointmentsByDate;
    }

    return appointmentsByDate.filter(apt =>
      apt.patient.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allAppointments, currentDate, view, searchTerm]); 

  return {
    doctors,
    selectedDoctor,
    selectedDoctorId,
    setSelectedDoctorId,
    appointments: filteredAppointments,
    currentDate,
    setCurrentDate,
    view,
    setView,
    loading,
    error,
    searchTerm,
    setSearchTerm,
  };
}