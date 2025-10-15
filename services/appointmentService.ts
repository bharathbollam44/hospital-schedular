import { doctors, patients, appointments } from '@/data/mockData';
import { Doctor, Patient, Appointment, PopulatedAppointment } from '@/types';
import { differenceInMinutes } from 'date-fns';

class AppointmentService {
  // Simulate an async API call
  private async simulateFetch<T>(data: T): Promise<T> {
    return new Promise(resolve => setTimeout(() => resolve(data), 200));
  }

  async getAllDoctors(): Promise<Doctor[]> {
    return this.simulateFetch(doctors);
  }

  async getAppointmentsByDoctor(doctorId: string): Promise<PopulatedAppointment[]> {
    const doctorAppointments = appointments.filter(apt => apt.doctorId === doctorId);

    const populatedAppointments = doctorAppointments.map(apt => {
      const patient = patients.find(p => p.id === apt.patientId);
      if (!patient) {
        throw new Error(`Patient with id ${apt.patientId} not found.`);
      }
      return {
        ...apt,
        patient,
        duration: differenceInMinutes(new Date(apt.endTime), new Date(apt.startTime)),
      };
    });

    return this.simulateFetch(populatedAppointments);
  }
}

export const appointmentService = new AppointmentService();