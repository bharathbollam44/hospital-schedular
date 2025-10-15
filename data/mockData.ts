import { Doctor, Patient, Appointment } from '../types';

export const doctors: Doctor[] = [
  {
    id: 'doc1',
    name: 'Dr. Bharath Kumar',
    specialty: 'Cardiology',
    availability: { start: '09:00', end: '17:00' },
  },
  {
    id: 'doc2',
    name: 'Dr. Naveen',
    specialty: 'Pediatrics',
    availability: { start: '08:00', end: '16:00' },
  },
  {
    id: 'doc3',
    name: 'Dr. Surya',
    specialty: 'Dermatology',
    availability: { start: '10:00', end: '18:00' },
  },
];

export const patients: Patient[] = Array.from({ length: 50 }, (_, i) => ({
  id: `pat${i + 1}`,
  name: `Patient ${String.fromCharCode(65 + (i % 26))}${i + 1}`,
}));

const generateAppointments = (): Appointment[] => {
  const appointments: Appointment[] = [];
  const today = new Date('2025-10-20T00:00:00Z');
  const types: Appointment['type'][] = ['Checkup', 'Consultation', 'Follow-up', 'Procedure'];
  let appointmentId = 1;

  for (let day = 0; day < 7; day++) {
    doctors.forEach(doctor => {
      const workingHours = parseInt(doctor.availability.end) - parseInt(doctor.availability.start);
      const numAppointments = Math.floor(Math.random() * workingHours) + 2;

      for (let i = 0; i < numAppointments; i++) {
        const startHour = Math.floor(Math.random() * workingHours) + parseInt(doctor.availability.start);
        const startMinute = Math.random() > 0.5 ? 30 : 0;

        const startTime = new Date(today);
        startTime.setDate(today.getDate() + day);
        startTime.setHours(startHour, startMinute, 0, 0);

        const duration = (Math.floor(Math.random() * 3) + 1) * 30;
        const endTime = new Date(startTime.getTime() + duration * 60000);

        const docEndTime = new Date(startTime);
        const [endH, endM] = doctor.availability.end.split(':').map(Number);
        docEndTime.setHours(endH, endM, 0, 0);

        if (endTime <= docEndTime) {
          appointments.push({
            id: `apt${appointmentId++}`,
            patientId: `pat${(appointmentId % 50) + 1}`,
            doctorId: doctor.id,
            startTime: startTime.toISOString(),
            endTime: endTime.toISOString(),
            type: types[Math.floor(Math.random() * types.length)],
          });
        }
      }
    });
  }
  return appointments;
};

export const appointments: Appointment[] = generateAppointments();