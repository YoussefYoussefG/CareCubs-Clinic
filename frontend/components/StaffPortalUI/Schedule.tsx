"use client";
import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import axios from 'axios';
import { BASE_URL, getAuthHeaders } from '@/services/api';

interface Appointment {
  id: number;
  patientFirstName: string;
  parentFirstName: string;
  parentLastName: string;
  doctorFirstName: string;
  doctorLastName: string;
  doctorId: number;
  appointmentDate: string;
  From: string;
  To: string;
}

const Schedule = () => {
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchAppointmentList() {
      try {
        const userId = localStorage.getItem('userId');
        const response = await axios.get(`${BASE_URL}/get/all/appointments/${userId}`, {
          headers: getAuthHeaders(),
        });
        setAppointments(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error('Failed to fetch schedule:', err);
        setError('Could not load appointments.');
      } finally {
        setLoading(false);
      }
    }
    fetchAppointmentList();
  }, []);

  if (loading) {
    return <div className="p-6 text-sm text-slate-500">Loading schedule...</div>;
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div className="w-full min-w-0">
      <TableContainer component={Paper} className="rounded-xl border border-slate-200 shadow-sm">
        <Table sx={{ minWidth: 600 }} aria-label="Appointments schedule">
          <TableHead className="bg-slate-50">
            <TableRow>
              <TableCell><span className="text-teal-700 text-sm font-semibold">Patient Name</span></TableCell>
              <TableCell align="right"><span className="text-teal-700 text-sm font-semibold">Day</span></TableCell>
              <TableCell align="right"><span className="text-teal-700 text-sm font-semibold">From</span></TableCell>
              <TableCell align="right"><span className="text-teal-700 text-sm font-semibold">To</span></TableCell>
              <TableCell align="right"><span className="text-teal-700 text-sm font-semibold">Doctor</span></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {appointments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" className="text-slate-500 py-8">
                  No appointments scheduled.
                </TableCell>
              </TableRow>
            ) : (
              appointments.map((row) => (
                <TableRow
                  key={row.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {row.patientFirstName} {row.parentFirstName}
                  </TableCell>
                  <TableCell align="right">{row.appointmentDate}</TableCell>
                  <TableCell align="right">{row.From}</TableCell>
                  <TableCell align="right">{row.To}</TableCell>
                  <TableCell align="right">
                    {row.doctorFirstName} {row.doctorLastName}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Schedule;
