"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Label } from '../ui/label';
import { cn } from '@/utils/cn';
import DoctorSelector from '@/components/DoctorSelector';
import DoctorAppointmentTable from '../appointmentTable';
import { BASE_URL, getAuthHeaders } from '@/services/api';

interface AppointmentItem {
  id: number;
  parentId: number;
  doctorId: number;
  patientId: number;
  appointmentDate: string;
  From: string;
  To: string;
  isTaken: true;
}

interface Doctor {
  title: string;
  link: string;
  thumbnail: string | null;
  numberOfReviews: number;
  avarageRating: number;
  id: number;
}

const EMPTY_DOCTOR: Doctor = {
  title: '',
  link: '',
  thumbnail: null,
  numberOfReviews: 0,
  avarageRating: 0,
  id: 0,
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn('flex flex-col space-y-2 w-full', className)}>
    {children}
  </div>
);

const Appointment = () => {
  const [doctorList, setDoctorList] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [selectedDr, setSelectedDr] = useState<Doctor>(EMPTY_DOCTOR);
  const [patientID, setPatientID] = useState<number>(0);

  useEffect(() => {
    async function fetchDoctorList() {
      try {
        const response = await axios.get(`${BASE_URL}/doctorList`, {
          headers: getAuthHeaders(),
        });
        if (Array.isArray(response.data)) {
          setDoctorList(response.data);
        }
      } catch (error) {
        console.error('Failed to load doctors:', error);
      }
    }
    fetchDoctorList();
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Manage Appointments</h2>
        <p className="text-sm text-slate-500 mt-1">
          Select a doctor and patient ID to inspect or book available appointment slots.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
        <LabelInputContainer>
          <Label htmlFor="staff-patient-id">Patient ID</Label>
          <input
            id="staff-patient-id"
            type="number"
            min={0}
            value={patientID || ''}
            onChange={(e) => setPatientID(Number(e.target.value) || 0)}
            placeholder="Enter patient ID"
            className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </LabelInputContainer>

        <DoctorSelector
          message="Doctor:"
          doctorList={doctorList}
          selected={selectedDr}
          setSelected={setSelectedDr}
          appointments={appointments}
          setAppointments={setAppointments}
          className=""
        />
      </div>

      <div className="w-full overflow-x-auto">
        <DoctorAppointmentTable
          selectedDrId={selectedDr.id}
          appointments={appointments}
          currentPatientId={patientID || undefined}
        />
      </div>
    </div>
  );
};

export default Appointment;
