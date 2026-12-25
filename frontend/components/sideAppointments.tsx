"use client";
import React, { useCallback, useEffect, useState } from 'react';
import AvatarFallback from '@/components/AvatarFallback';
import { BASE_URL, getAuthHeaders } from '@/services/api';
import { formatName, formatTime } from '@/utils/formatFuncs';
import { CircularProgress } from '@mui/material';

interface Appointment {
  id: number;
  parentId: number;
  doctorId: number;
  appointmentDate: string;
  From: string;
  To: string;
  isTaken: boolean;
}

interface DoctorObj {
  doctorId: number;
  firstName: string;
  lastName: string;
  profilePicture: string | null;
}

const SideAppointments = () => {
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Record<number, DoctorObj>>({});
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [loadingList, setLoadingList] = useState(false);

  const fetchMyAppointmentList = useCallback(async () => {
    setLoadingList(true);
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${BASE_URL}/get/appointment/${userId}`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) return;
      const data = await response.json();
      setMyAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch appointments:', err);
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    fetchMyAppointmentList();
  }, [fetchMyAppointmentList]);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const missingIds = Array.from(
      new Set(
        myAppointments
          .map((a) => a.doctorId)
          .filter((id): id is number => id != null && !doctors[id])
      )
    );
    if (missingIds.length === 0) return;

    let cancelled = false;
    (async () => {
      for (const doctorId of missingIds) {
        try {
          const response = await fetch(`${BASE_URL}/get/doctor/${doctorId}/${userId}`, {
            headers: getAuthHeaders(),
          });
          if (!response.ok) continue;
          const data = await response.json();
          if (!cancelled && data?.doctor) {
            setDoctors((prev) => ({
              ...prev,
              [doctorId]: data.doctor,
            }));
          }
        } catch (err) {
          console.error(`Failed to fetch doctor ${doctorId}:`, err);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [myAppointments, doctors]);

  async function deleteAppointment(appointmentId: number) {
    setDeletingId(appointmentId);
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(
        `${BASE_URL}/delete/appointment/${appointmentId}/${userId}`,
        { method: 'DELETE', headers: getAuthHeaders() }
      );
      if (response.ok) {
        setMyAppointments((prev) => prev.filter((a) => a.id !== appointmentId));
      }
    } catch (err) {
      console.error('Failed to delete appointment:', err);
    } finally {
      setDeletingId(null);
    }
  }

  if (loadingList) {
    return (
      <div className="w-full h-full flex justify-center items-center py-8">
        <CircularProgress color="primary" size="2.5rem" />
      </div>
    );
  }

  if (myAppointments.length === 0) {
    return <div className="text-sm text-slate-500 py-4">No appointments yet.</div>;
  }

  return (
    <div className="space-y-2.5">
      {myAppointments.map((appointment) => {
        const doctor = doctors[appointment.doctorId];
        const doctorName = doctor
          ? `Dr. ${formatName(doctor.firstName)} ${formatName(doctor.lastName)}`
          : 'Doctor';
        return (
          <div
            key={appointment.id}
            className="w-full text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-between items-center gap-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <AvatarFallback
                className="h-11 w-11 rounded-full object-cover object-top flex-shrink-0 text-sm"
                src={doctor?.profilePicture}
                alt={doctorName}
                name={doctorName}
                width={44}
                height={44}
              />
              <span className="text-slate-800 font-semibold text-sm truncate">
                {doctorName}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600 flex-shrink-0">
              <div className="text-right">
                <div className="font-medium">
                  {formatTime(appointment.From)} - {formatTime(appointment.To)}
                </div>
                <div className="text-slate-400">{appointment.appointmentDate}</div>
              </div>
              <button
                type="button"
                aria-label="Cancel appointment"
                disabled={deletingId === appointment.id}
                onClick={() => deleteAppointment(appointment.id)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors disabled:opacity-50"
              >
                {deletingId === appointment.id ? (
                  <CircularProgress size="0.8rem" color="inherit" />
                ) : (
                  '×'
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default React.memo(SideAppointments);
