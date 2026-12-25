"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomeRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("accessToken") || localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");

    if (!token || !role || !userId) {
      router.replace("/Login");
      return;
    }

    if (role === "doctor") {
      router.replace(`/Home/DoctorPortal/${userId}`);
    } else if (role === "customer") {
      router.replace(`/Home/PatientPortal/${userId}`);
    } else if (role === "staff") {
      router.replace(`/Home/StaffPortal/${userId}`);
    } else if (role === "admin") {
      router.replace(`/Home/AdminPanel/${userId}`);
    } else {
      router.replace("/Login");
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 text-sm">
      Redirecting to your portal...
    </div>
  );
}
