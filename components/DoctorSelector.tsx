import { Doctor } from '@/types';

interface DoctorSelectorProps {
  doctors: Doctor[];
  selectedDoctorId: string | null;
  onSelectDoctor: (doctorId: string) => void;
}

export function DoctorSelector({ doctors, selectedDoctorId, onSelectDoctor }: DoctorSelectorProps) {
  return (
    <select
      value={selectedDoctorId ?? ''}
      onChange={(e) => onSelectDoctor(e.target.value)}
      className="p-2 border rounded-md bg-white dark:bg-gray-800"
    >
      {doctors.map(doctor => (
        <option key={doctor.id} value={doctor.id}>
          {doctor.name} - {doctor.specialty}
        </option>
      ))}
    </select>
  );
}