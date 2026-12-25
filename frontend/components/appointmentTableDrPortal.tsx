"use client";
import React, { useEffect, useState } from 'react';
import AvatarFallback from '@/components/AvatarFallback';
import { BASE_URL, getAuthHeaders } from '@/services/api';
import { formatName, formatTimeNum } from '@/utils/formatFuncs';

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

const DoctorAppointmentTableDrPortal = () => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
  const hours = Array.from({ length: 9 }, (_, index) => index + 9);
  const [appointments, setMyAppointments] = useState<Appointment[]>([]);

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
        console.error('Failed to fetch schedule:', err);
      }
    }
    fetchMyAppointmentList();
  }, []);

  return (
    <div className="w-full h-full overflow-x-auto p-2">
      <table className="w-full min-w-[600px] rounded-xl overflow-hidden bg-white border border-slate-200">
        <thead className="bg-slate-100 text-slate-700 text-sm">
          <tr>
            <th className="p-2.5 text-center font-semibold">Time</th>
            {days.map((day) => (
              <th className="p-2.5 text-center font-semibold" key={day}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hours.map((hour) => (
            <tr key={hour} className="border-t border-slate-200">
              <td className="p-2 text-center text-sm font-medium text-slate-600">{`${formatTimeNum(hour)}:00`}</td>
              {days.map((day) => {
                const appointment = appointments.find(
                  (appt) => appt.appointmentDate === day && Number(appt.From) === hour
                );
                const label = appointment
                  ? `${formatName(appointment.patientFirstName || 'N/A')} ${formatName(appointment.parentFirstName || '')}`.trim()
                  : '';
                return (
                  <td
                    key={`${day}-${hour}`}
                    className={`border-l border-slate-200 px-2 py-1.5 text-center text-xs ${
                      appointment?.isTaken
                        ? 'bg-white text-slate-800'
                        : 'bg-teal-50/70 text-teal-700'
                    }`}
                  >
                    {appointment?.isTaken ? (
                      <div className="flex items-center justify-center gap-2">
                        <AvatarFallback
                          className="h-7 w-7 rounded-full object-cover object-top flex-shrink-0 text-[10px]"
                          src={appointment.parentPic}
                          alt={label}
                          name={label}
                          width={28}
                          height={28}
                        />
                        <span className="font-semibold truncate max-w-[110px]">
                          {label}
                        </span>
                      </div>
                    ) : (
                      'Available'
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DoctorAppointmentTableDrPortal;
