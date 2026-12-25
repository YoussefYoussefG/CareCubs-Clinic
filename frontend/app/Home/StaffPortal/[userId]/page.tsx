"use client";
import NavbarLanding from '@/components/navbarLanding';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import StaffSideBar from '@/components/staffSideBar';
import Appointment from '@/components/StaffPortalUI/Appointment';
import Schedule from '@/components/StaffPortalUI/Schedule';

const StaffPortal = () => {
  const router = useRouter();
  const [hasAccess, setHasAccess] = useState(false);
  const [section, setSection] = useState(1);

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'staff' && role !== 'admin') {
      router.replace('/Forbidden');
      return;
    }
    setHasAccess(true);
  }, [router]);

  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 text-sm">
        Checking access...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <NavbarLanding />
      <div className="flex flex-1 min-h-0">
        <StaffSideBar setSection={setSection} />
        <main className="flex-1 min-w-0 p-4 md:p-6">
          {section === 1 && <Appointment />}
          {section === 2 && <Schedule />}
        </main>
      </div>
    </div>
  );
};

export default StaffPortal;
