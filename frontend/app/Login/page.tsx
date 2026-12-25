"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CircularProgress } from '@mui/material';
import { IconBrandGoogle } from '@tabler/icons-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { cn } from '@/utils/cn';
import { WavyBackground } from '@/components/ui/wavy-background';
import LogoMark from '@/components/LogoMark';
import { BASE_URL } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={cn('flex flex-col space-y-2 w-full', className)}>{children}</div>;

const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json().catch(() => null);

      if (response.ok && Array.isArray(data) && data[0]) {
        const { accessToken, role, userId } = data[0];
        login(accessToken, role, String(userId));

        if (role === 'doctor') {
          router.push(`/Home/DoctorPortal/${userId}`);
        } else if (role === 'customer') {
          router.push(`/Home/PatientPortal/${userId}`);
        } else if (role === 'staff') {
          router.push(`/Home/StaffPortal/${userId}`);
        } else if (role === 'admin') {
          router.push(`/Home/AdminPanel/${userId}`);
        } else {
          setError('Unrecognized account role.');
        }
      } else {
        setError(data?.detail || 'Invalid username or password. Please try again.');
      }
    } catch {
      setError('Unable to connect to the server. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <WavyBackground
      containerClassName="relative min-h-screen w-full overflow-x-hidden px-4 py-10"
      className="w-full max-w-md mx-auto"
      backgroundFill="#f8fafc"
      colors={['#CCFBF1', '#99F6E4', '#5EEAD4', '#2DD4BF', '#14B8A6']}
    >
      <div className="w-full rounded-2xl p-6 sm:p-8 shadow-xl bg-white/95 backdrop-blur-sm border border-slate-100">
        <div className="flex justify-center mb-5">
          <Link href="/" className="hover:opacity-90 transition-opacity">
            <LogoMark size="md" variant="color" showText />
          </Link>
        </div>
        <h1 className="font-bold text-xl text-slate-900 text-center">
          Welcome back to <span className="text-teal-600">CareCubs Clinic</span>
        </h1>
        <p className="text-slate-500 text-sm text-center mt-1.5">
          Sign in to access your portal
        </p>

        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <LabelInputContainer>
            <Label htmlFor="username">User Name or Email</Label>
            <Input
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              autoComplete="username"
              type="text"
            />
          </LabelInputContainer>

          <LabelInputContainer>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              type="password"
            />
          </LabelInputContainer>

          <button
            className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 flex items-center justify-center w-full text-white rounded-lg h-11 font-semibold shadow-md shadow-teal-500/20 transition-all disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? <CircularProgress color="inherit" size="1.3rem" /> : 'Log in →'}
          </button>

          <div className="bg-gradient-to-r from-transparent via-slate-200 to-transparent my-4 h-px w-full" />

          <button
            className="flex items-center justify-center gap-2 px-4 w-full text-slate-400 rounded-lg h-10 font-medium border border-slate-200 bg-slate-50 cursor-not-allowed text-sm"
            type="button"
            disabled
            title="Google sign-in is coming soon"
          >
            <IconBrandGoogle className="h-4 w-4" />
            <span>Login with Google (Coming Soon)</span>
          </button>

          <Link
            href="/Signup"
            className="flex items-center justify-center px-4 w-full text-teal-700 rounded-lg h-10 font-medium border border-teal-200 bg-teal-50 hover:bg-teal-100 transition-colors text-sm"
          >
            Create an account
          </Link>
        </form>
      </div>
    </WavyBackground>
  );
};

export default LoginPage;
