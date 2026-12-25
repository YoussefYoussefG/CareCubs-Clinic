"use client";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { useEffect, useState } from "react";
import NavbarLanding from "@/components/navbarLanding";
import FooterLanding from "@/components/FooterLanding";
import AboutUs from "@/components/AboutUs";
import ServicesLanding from "@/components/ServicesLanding";
import DoctorsLanding from "@/components/DoctorsLanding";
import AvatarFallback from "@/components/AvatarFallback";
import { BASE_URL } from "@/services/api";
import Link from "next/link";

interface Doctor {
  title: string;
  link: string;
  thumbnail: string | null;
  numberOfReviews: number;
  avarageRating: number;
  id: number;
  bio?: string;
}

function padDoctors(docs: Doctor[]): Doctor[] {
  if (docs.length === 0) return [];
  const padded = [...docs];
  let i = 0;
  while (padded.length < 15) {
    padded.push(docs[i % docs.length]);
    i++;
  }
  return padded;
}

export default function Home() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function fetchDoctorList() {
      try {
        const response = await fetch(`${BASE_URL}/doctorList`, {
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error("Could not load doctors right now.");
        }
        const data = await response.json();
        if (active && Array.isArray(data)) {
          setDoctors(data);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Could not load doctors right now.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    fetchDoctorList();
    return () => {
      active = false;
    };
  }, []);

  const parallaxDoctors = padDoctors(doctors);

  return (
    <>
      <NavbarLanding />
      <main className="w-full min-h-screen overflow-x-clip">
        <div className="mx-auto">
          {/* Desktop Hero: Parallax when doctors exist, clean static hero otherwise */}
          <div className="hidden md:block">
            {parallaxDoctors.length > 0 ? (
              <HeroParallax products={parallaxDoctors} />
            ) : (
              <section className="bg-gradient-to-br from-slate-50 via-teal-50/50 to-white py-28 px-8 lg:px-24">
                <div className="max-w-7xl mx-auto flex flex-col items-start">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold tracking-wide uppercase mb-6">
                    Pediatric Healthcare
                  </span>
                  <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight max-w-3xl">
                    Your child <br />
                    <span className="text-teal-600">Deserves the best</span>
                  </h1>
                  <p className="max-w-2xl text-xl text-slate-600 mt-6 leading-relaxed">
                    Our team of highly professional pediatricians will look after your child, so you can be sure your child is in good hands.
                  </p>
                  <div className="mt-10 flex items-center gap-4">
                    <Link
                      href="/Signup"
                      className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-3.5 px-8 rounded-full shadow-lg shadow-teal-500/25 transition-all hover:-translate-y-0.5"
                    >
                      Book an Appointment
                    </Link>
                    <Link
                      href="#services"
                      className="px-6 py-3.5 rounded-full border border-slate-300 text-slate-700 font-semibold hover:border-teal-500 hover:text-teal-700 transition-colors"
                    >
                      Our Services
                    </Link>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Mobile Static Hero */}
          <section className="md:hidden bg-gradient-to-b from-slate-50 via-teal-50/40 to-white flex flex-col items-center justify-center py-16 px-6 text-center">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold tracking-wide uppercase mb-4">
              Pediatric Healthcare
            </span>
            <h1 className="text-4xl font-bold text-slate-900 mb-4 leading-tight">
              Your child <br />
              <span className="text-teal-600">Deserves the best</span>
            </h1>
            <p className="text-base text-slate-600 mb-8 max-w-sm leading-relaxed">
              Our team of highly professional pediatricians will look after your child, so you can be sure your child is in good hands.
            </p>
            <Link
              href="/Signup"
              className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg w-full max-w-xs"
            >
              Book an Appointment
            </Link>

            {doctors.length > 0 && (
              <div className="mt-10 flex flex-col gap-5 w-full max-w-sm">
                {doctors.slice(0, 2).map((doc) => (
                  <div
                    key={doc.id}
                    className="relative h-60 w-full rounded-2xl overflow-hidden shadow-md bg-slate-100"
                  >
                    <AvatarFallback
                      src={doc.thumbnail}
                      alt={doc.title}
                      name={doc.title}
                      width={480}
                      height={360}
                      sizes="100vw"
                      className="object-cover object-top w-full h-full text-5xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-transparent pointer-events-none" />
                    <h3 className="absolute bottom-4 left-4 text-white font-bold text-lg">
                      {doc.title}
                    </h3>
                  </div>
                ))}
              </div>
            )}
          </section>

          <AboutUs />
          <ServicesLanding />

          {loading ? (
            <section id="doctors" className="py-16 md:py-24 bg-slate-50">
              <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
                    Meet Our Doctors
                  </h2>
                  <p className="text-slate-500">Loading our pediatric specialists...</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-100 p-6 animate-pulse">
                      <div className="h-56 bg-slate-200 rounded-2xl mb-6" />
                      <div className="h-6 bg-slate-200 rounded w-2/3 mb-3" />
                      <div className="h-4 bg-slate-100 rounded w-full mb-2" />
                      <div className="h-4 bg-slate-100 rounded w-4/5" />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : doctors.length > 0 ? (
            <DoctorsLanding doctors={doctors} />
          ) : error ? (
            <section id="doctors" className="py-16 bg-slate-50 text-center px-6">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Meet Our Doctors</h2>
              <p className="text-slate-500 max-w-md mx-auto">
                Our doctors list is temporarily unavailable. Please check back soon or contact us to book an appointment.
              </p>
            </section>
          ) : null}
        </div>
      </main>
      <FooterLanding />
    </>
  );
}
