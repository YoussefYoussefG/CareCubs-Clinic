"use client";
import DoctorReviews from '@/components/DoctorReviews';
import PatientSelector from '@/components/PatientSelector';
import MedicalRecordEdit from '@/components/medicalRecordEdit';
import NavbarLanding from '@/components/navbarLanding';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import SideAppointmentsDrPortal from '@/components/sideAppointmentsDrPortal';
import DoctorAppointmentTableDrPortal from '@/components/appointmentTableDrPortal';
import LogoutButton from '@/components/LogoutButton';
import EditDoctorBio from '@/components/EditDoctorBio';
import { BASE_URL, getAuthHeaders } from '@/services/api';

interface Patient {
  id: number;
  age: number;
  firstName: string;
  lastName: string;
  parentFirstName: string;
  parentLastName: string;
  parentPhoneNumber: string;
  gender: string;
  parentId: number;
}

interface PatientObj {
  parentPic: string | null;
  patientFirstName: string;
  patientLastName: string;
  parentFirstName: string;
  parentLastName: string;
  patientId: number;
}

const EMPTY_PATIENT: PatientObj = {
  parentPic: null,
  patientFirstName: '',
  patientLastName: '',
  parentFirstName: '',
  parentLastName: '',
  patientId: 0,
};

const DoctorPortal = () => {
  const router = useRouter();
  const [hasAccess, setHasAccess] = useState(false);
  const [currentPatient, setCurrentPatient] = useState<Patient | undefined>();
  const [selectedPat, setSelectedPat] = useState<PatientObj>(EMPTY_PATIENT);
  const [patientList, setPatientList] = useState<PatientObj[]>([]);

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'doctor') {
      router.replace('/Forbidden');
      return;
    }
    setHasAccess(true);

    async function fetchPatientList() {
      try {
        const userId = localStorage.getItem('userId');
        const response = await fetch(`${BASE_URL}/patientList/${userId}`, {
          headers: getAuthHeaders(),
        });
        if (!response.ok) return;
        const data = await response.json();
        if (Array.isArray(data)) setPatientList(data);
      } catch (err) {
        console.error('Failed to fetch patient list:', err);
      }
    }

    fetchPatientList();
  }, [router]);

  const items = [
    {
      description: 'You can edit the patient medical record.',
      header: (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-slate-800 mb-2">
            <span>Patient Medical Record</span>
            <PatientSelector
              className=""
              message="Patient:"
              selected={selectedPat}
              setSelected={setSelectedPat}
              setCurrentPatient={setCurrentPatient}
              patientList={patientList}
            />
          </div>
          <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl font-normal">
            <MedicalRecordEdit currentPatient={currentPatient} />
          </div>
        </>
      ),
      className: 'md:col-span-2 border border-slate-200 h-full',
    },
    {
      description: '',
      header: (
        <>
          <div className="flex justify-between items-center font-bold text-slate-800 mb-2">
            <span>About your profile</span>
            <LogoutButton />
          </div>
          <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl font-normal">
            <DoctorReviews />
          </div>
        </>
      ),
      className: 'md:col-span-1 border border-slate-200 h-full',
    },
    {
      description: '',
      header: (
        <>
          <div className="flex w-full h-fit rounded-xl font-bold text-slate-800 mb-2">
            Your Appointments
          </div>
          <div className="w-full h-full flex flex-col overflow-y-auto">
            <SideAppointmentsDrPortal />
          </div>
        </>
      ),
      className: 'md:col-span-1 border border-slate-200 h-full',
    },
    {
      description: '',
      header: (
        <>
          <div className="flex items-start font-bold text-slate-800 mb-2">
            Your Appointment Table
          </div>
          <div className="flex w-full h-full min-h-[6rem] rounded-xl font-normal">
            <DoctorAppointmentTableDrPortal />
          </div>
        </>
      ),
      className: 'md:col-span-2 border border-slate-200 h-full',
    },
    {
      description: 'Update the brief shown on the homepage.',
      header: (
        <>
          <div className="flex items-start font-bold text-slate-800 mb-2">
            Public Profile Details
          </div>
          <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl font-normal">
            <EditDoctorBio />
          </div>
        </>
      ),
      className: 'md:col-span-3 border border-slate-200 h-full',
    },
  ];

  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 text-sm">
        Checking access...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <NavbarLanding />
      <main className="w-full py-6">
        <BentoGrid className="w-[95%] max-w-7xl mx-auto md:auto-rows-[minmax(20rem,auto)]">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              description={item.description}
              header={item.header}
              className={item.className}
            />
          ))}
        </BentoGrid>
      </main>
    </div>
  );
};

export default DoctorPortal;
