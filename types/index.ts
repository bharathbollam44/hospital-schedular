export type AppointmentType = 'Checkup' | 'Consultation' | 'Follow-up' | 'Procedure';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  availability: {
    start: string;
    end: string;  
  };
}

export interface Patient {
  id: string;
  name: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  startTime: string;
  endTime: string;  
  type: AppointmentType;
}

export interface PopulatedAppointment extends Omit<Appointment, 'patientId'> {
  patient: Patient;
  duration: number; 
}