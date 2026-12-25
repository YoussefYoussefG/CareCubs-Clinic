"use client";
import React, { useEffect, useState } from 'react';
import AvatarFallback from '@/components/AvatarFallback';
import { BASE_URL, getAuthHeaders } from '@/services/api';
import { formatName, formatTime } from '@/utils/formatFuncs';

interface Appointment {
  appointmentId: number;
  parentId: number;
  patientId: number;
  patientFirstName: string;
  parentFirstName: string;
  parentLastName: string;
  parentPic: string | null;
  appointmentDate: string;
  From: string;
  To: string;
  isTaken: boolean;
}

const SideAppointmentsDrPortal = () => {
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    async function fetchMyAppointmentList() {
      try {
        const userId = localStorage.getItem('userId');
        const response = await fetch(
          `${BASE_URL}/get/doctor/appointments/table/${userId}/${userId}`,
          { headers: getAuthHeaders() }
        );
        if (!response.ok) return;
        const data = await response.json();
        setMyAppointments(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to fetch doctor appointments:', err);
      }
    }
    fetchMyAppointmentList();
  }, []);

  if (myAppointments.length === 0) {
    return <div className="text-sm text-slate-500 py-4">No appointments yet.</div>;
  }

  return (
    <div className="space-y-2.5">
      {myAppointments.map((appointment) => {
        const label = `${formatName(appointment?.patientFirstName || 'N/A')} ${formatName(appointment?.parentFirstName || '')}`.trim();
        return (
          <div
            key={appointment.appointmentId}
            className="w-full text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-between items-center gap-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <AvatarFallback
                className="h-11 w-11 rounded-full object-cover object-top flex-shrink-0 text-sm"
                src={appointment?.parentPic}
                alt={label}
                name={label}
                width={44}
                height={44}
              />
              <span className="text-slate-800 font-semibold text-sm truncate">
                {label}
              </span>
            </div>
            <div className="text-xs text-slate-600 text-right flex-shrink-0">
              <div className="font-medium">
                {formatTime(appointment.From)} - {formatTime(appointment.To)}
              </div>
              <div className="text-slate-400">{appointment.appointmentDate}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SideAppointmentsDrPortal;
