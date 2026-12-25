"use client";
import AddPatient from '@/components/addPatient';
import ChangePatientInfo from '@/components/changePatientInfo';
import Navbar from '@/components/navbar';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { useRouter } from 'next/navigation';
import AvatarFallback from '@/components/AvatarFallback';
import React, { useEffect, useState } from 'react';
import MedicalRecord from '@/components/medicalRecord';
import DoctorSelector from '@/components/DoctorSelector';
import DoctorAppointmentTable from '@/components/appointmentTable';
import ChangeProfileInfo from '@/components/changeProfileInfo';
import SideAppointments from '@/components/sideAppointments';
import { BASE_URL, getAuthHeaders } from '@/services/api';
import { formatName } from '@/utils/formatFuncs';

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

interface Doctor {
  title: string;
  link: string;
  thumbnail: string | null;
  numberOfReviews: number;
  avarageRating: number;
  id: number;
}

interface User {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  userName: string;
  createdAt: string;
  phone: string;
  age: number;
  profilePicture: string;
  role: string;
}

interface Appointment {
  id: number;
  parentId: number;
  doctorId: number;
  patientId: number;
  appointmentDate: string;
  From: string;
  To: string;
  isTaken: true;
}

const EMPTY_DOCTOR: Doctor = {
  title: '',
  link: '',
  thumbnail: null,
  numberOfReviews: 0,
  avarageRating: 0,
  id: 0,
};

const PatientPortal = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | undefined>();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [hasAccess, setHasAccess] = useState(false);
  const [, setIdShown] = useState<number | undefined>();
  const [openModal, setOpenModal] = useState(false);
  const [openModalProfile, setOpenModalProfile] = useState(false);
  const [selectedDr, setSelectedDr] = useState<Doctor>(EMPTY_DOCTOR);
  const [currentPatient, setCurrentPatient] = useState<Patient | undefined>();
  const [doctorList, setDoctorList] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'customer' && role !== 'admin') {
      router.replace('/Forbidden');
      return;
    }
    setHasAccess(true);

    const userId = localStorage.getItem('userId');
    const headers = getAuthHeaders();

    async function loadData() {
      try {
        const [patRes, docRes, userRes] = await Promise.all([
          fetch(`${BASE_URL}/get/patients/${userId}`, { headers }),
          fetch(`${BASE_URL}/doctorList`, { headers }),
          fetch(`${BASE_URL}/get/user/${userId}`, { headers }),
        ]);

        if (patRes.ok) {
          const data = await patRes.json();
          if (Array.isArray(data)) setPatients(data);
        }
        if (docRes.ok) {
          const data = await docRes.json();
          if (Array.isArray(data)) setDoctorList(data);
        }
        if (userRes.ok) {
          const data = await userRes.json();
          setUser(data);
        }
      } catch (err) {
        console.error('Failed to load patient portal data:', err);
      }
    }

    loadData();
  }, [router]);

  const userFullName = `${formatName(user?.firstName)} ${formatName(user?.lastName)}`.trim();

  const items = [
    {
      description: 'Contact your doctor if something is wrong',
      header: (
        <>
          <div className="flex items-start font-bold text-slate-800">Patient Medical Record</div>
          <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl font-normal">
            <MedicalRecord currentPatient={currentPatient} />
          </div>
        </>
      ),
      className: 'md:col-span-2 border border-slate-200 h-full',
    },
    {
      description: '',
      header: (
        <>
          <div className="flex items-center justify-between font-bold text-slate-800 mb-3">
            <span>Change patient data</span>
            <span className="text-xs font-normal text-slate-500">(Select patient to edit)</span>
          </div>
          <div className="flex-col w-full h-full min-h-[6rem] rounded-xl">
            <div className="flex flex-col items-center justify-center gap-3 mb-4">
              <AvatarFallback
                className="w-28 h-28 rounded-full object-cover object-top text-3xl"
                src={user?.profilePicture}
                alt="Profile Picture"
                name={userFullName}
                width={112}
                height={112}
                iconSize="text-5xl"
              />
              <div className="text-base font-bold text-slate-800">{userFullName}</div>
            </div>
            <ChangePatientInfo currentPatient={currentPatient} />
          </div>
        </>
      ),
      className: 'md:col-span-1 border border-slate-200 h-full',
    },
    {
      description: 'These are your appointments, you pay at the clinic',
      header: (
        <>
          <div className="flex w-full h-fit rounded-xl font-bold text-slate-800 mb-2">
            Your Appointments
          </div>
          <div className="w-full h-full flex flex-col overflow-y-auto">
            <SideAppointments />
          </div>
        </>
      ),
      className: 'md:col-span-1 border border-slate-200 h-full',
    },
    {
      description: 'Book an appointment in one of the green slots',
      header: (
        <>
          <div className="flex items-start font-bold text-slate-800 mb-2">
            Book an Appointment
          </div>
          <div className="flex flex-col items-start h-full w-full gap-3">
            <DoctorSelector
              message="Choose a doctor to visit"
              doctorList={doctorList}
              selected={selectedDr}
              setSelected={setSelectedDr}
              appointments={appointments}
              setAppointments={setAppointments}
              className="pl-1"
            />
            <DoctorAppointmentTable
              selectedDrId={selectedDr.id}
              appointments={appointments}
              currentPatientId={currentPatient?.id}
            />
          </div>
        </>
      ),
      className: 'md:col-span-2 border border-slate-200 h-full',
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
      <Navbar
        patients={patients}
        setIdShown={setIdShown}
        setOpenModal={setOpenModal}
        setOpenModalProfile={setOpenModalProfile}
        setCurrentPatient={setCurrentPatient}
        user={user}
      />
      {openModal && <AddPatient openModal={openModal} setOpenModal={setOpenModal} />}
      {openModalProfile && (
        <ChangeProfileInfo
          openModalProfile={openModalProfile}
          setOpenModalProfile={setOpenModalProfile}
          user={user}
          setUser={setUser}
        />
      )}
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

export default PatientPortal;
