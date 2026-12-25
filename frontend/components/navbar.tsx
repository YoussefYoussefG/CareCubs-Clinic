"use client";
import Link from "next/link";
import LogoMark from "./LogoMark";
import AvatarFallback from "./AvatarFallback";
import { HoveredLink, Menu, MenuItem } from "@/components/ui/navbar-menu";
import { BASE_URL, getAuthHeaders } from "@/services/api";
import { formatName } from "@/utils/formatFuncs";
import React, { useState } from "react";
import { CircularProgress } from "@mui/material";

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

const Navbar = ({
  patients,
  setIdShown,
  setOpenModal,
  setOpenModalProfile,
  setCurrentPatient,
  user,
}: {
  patients: Patient[];
  setIdShown: React.Dispatch<React.SetStateAction<number | undefined>>;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenModalProfile: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentPatient: React.Dispatch<React.SetStateAction<Patient | undefined>>;
  user: User | undefined;
}) => {
  const [active, setActive] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [buttonTitle, setButtonTitle] = useState("Choose your patient");

  const handlePatientChange = (patientId: number, patientName: string) => {
    setButtonTitle(patientName);
    setIdShown(patientId);
    setCurrentPatient(patients.find((patient) => patient.id === patientId));
    setActive(null);
  };

  async function deletePatient(patientId: number) {
    setDeletingId(patientId);
    try {
      const userId = localStorage.getItem("userId");
      const response = await fetch(
        `${BASE_URL}/delete/patient/${patientId}/${userId}`,
        { method: "DELETE", headers: getAuthHeaders() }
      );
      if (response.ok) {
        location.reload();
      }
    } catch (err) {
      console.error("Failed to delete patient:", err);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <nav className="bg-slate-900 w-full h-20 md:h-24 flex justify-between items-center px-4 md:px-12 lg:px-24 sticky top-0 z-50 shadow-md">
      <Link
        className="flex items-center hover:opacity-90 transition-opacity"
        href="/"
      >
        <LogoMark size="md" variant="white" showText />
      </Link>

      <div className="flex items-center gap-2 md:gap-4 h-full">
        <Menu setActive={setActive}>
          <MenuItem setActive={setActive} active={active} item={buttonTitle}>
            <div className="flex flex-col space-y-3 px-2 text-sm min-w-[180px]">
              {patients.length === 0 ? (
                <span className="text-slate-500">No patients yet</span>
              ) : (
                patients.map((patient) => {
                  const label = `${formatName(patient.firstName)} ${formatName(patient.lastName)}`.trim();
                  return (
                    <div key={patient.id} className="flex justify-between items-center gap-3">
                      <HoveredLink
                        onClick={(e: React.MouseEvent) => {
                          e.preventDefault();
                          handlePatientChange(patient.id, label);
                        }}
                        href="#"
                      >
                        {label}
                      </HoveredLink>
                      <button
                        type="button"
                        aria-label={`Remove ${label}`}
                        disabled={deletingId === patient.id}
                        onClick={() => deletePatient(patient.id)}
                        className="w-6 h-6 rounded-full text-xs bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 flex items-center justify-center"
                      >
                        {deletingId === patient.id ? (
                          <CircularProgress size="0.75rem" color="inherit" />
                        ) : (
                          "×"
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </MenuItem>
        </Menu>

        <button
          type="button"
          onClick={() => setOpenModal(true)}
          className="px-3 py-2 text-xs sm:text-sm font-medium rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white transition-all shadow"
        >
          Add Patient
        </button>

        <button
          type="button"
          onClick={() => setOpenModalProfile(true)}
          className="flex items-center gap-2 sm:gap-3 px-2 py-1.5 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <span className="hidden sm:inline text-white text-sm font-medium">
            {user?.firstName} {user?.lastName}
          </span>
          <AvatarFallback
            className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover object-top text-sm"
            src={user?.profilePicture}
            alt="Profile Picture"
            name={`${user?.firstName || ""} ${user?.lastName || ""}`.trim()}
            width={48}
            height={48}
            iconSize="text-xl"
          />
        </button>
      </div>
    </nav>
  );
};

export default React.memo(Navbar);
