"use client";
import React, { useState, useEffect, Fragment } from 'react';
import AvatarFallback from '@/components/AvatarFallback';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Transition } from '@headlessui/react';
import { cn } from '@/utils/cn';
import { BASE_URL, getAuthHeaders } from '@/services/api';
import { uploadAvatar } from '@/utils/uploadAvatar';
import { CircularProgress } from '@mui/material';
import LogoutButton from './LogoutButton';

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

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn('flex flex-col space-y-1.5 w-full', className)}>
    {children}
  </div>
);

const ChangeProfileInfo = ({
  openModalProfile,
  setOpenModalProfile,
  user,
  setUser,
}: {
  openModalProfile: boolean;
  setOpenModalProfile: React.Dispatch<React.SetStateAction<boolean>>;
  user: User | undefined;
  setUser: React.Dispatch<React.SetStateAction<User | undefined>>;
}) => {
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    userName: user?.userName ?? '',
    email: user?.email ?? '',
    password: '',
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    phoneNumber: user?.phone ?? '',
    age: user?.age ?? 0,
    profilePicture: user?.profilePicture ?? '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        userName: user.userName ?? '',
        email: user.email ?? '',
        password: '',
        firstName: user.firstName ?? '',
        lastName: user.lastName ?? '',
        phoneNumber: user.phone ?? '',
        age: user.age ?? 0,
        profilePicture: user.profilePicture ?? '',
      });
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${BASE_URL}/update/user/${userId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          ...formData,
          age: formData.age ? Number(formData.age) : null,
          profilePicture: formData.profilePicture || null,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setUser(data);
        setOpenModalProfile(false);
      } else {
        setError(data?.detail || 'Failed to update profile.');
      }
    } catch {
      setError('Unable to reach server. Please try again.');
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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      const url = await uploadAvatar(file);
      setFormData((prev) => ({ ...prev, profilePicture: url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error uploading avatar.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Transition appear show={openModalProfile} as={Fragment}>
      <Transition.Child
        as={Fragment}
        enter="ease-out duration-200"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="ease-in duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex justify-center items-center p-4">
          <div className="max-w-md w-full rounded-2xl p-6 shadow-xl bg-white border border-slate-100 flex flex-col max-h-[90vh] overflow-y-auto">
            <div className="w-full flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Update Profile Information</h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setOpenModalProfile(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors flex items-center justify-center"
              >
                ×
              </button>
            </div>
            {error && (
              <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                {error}
              </div>
            )}
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <LabelInputContainer>
                  <Label htmlFor="prof-firstname">First name</Label>
                  <Input id="prof-firstname" name="firstName" value={formData.firstName} onChange={handleChange} required type="text" />
                </LabelInputContainer>
                <LabelInputContainer>
                  <Label htmlFor="prof-lastname">Last name</Label>
                  <Input id="prof-lastname" name="lastName" value={formData.lastName} onChange={handleChange} required type="text" />
                </LabelInputContainer>
              </div>
              <LabelInputContainer>
                <Label htmlFor="prof-userName">User Name</Label>
                <Input id="prof-userName" name="userName" value={formData.userName} onChange={handleChange} required type="text" />
              </LabelInputContainer>
              <LabelInputContainer>
                <Label htmlFor="prof-email">Email Address</Label>
                <Input id="prof-email" name="email" value={formData.email} onChange={handleChange} required type="email" />
              </LabelInputContainer>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <LabelInputContainer>
                  <Label htmlFor="prof-age">Age</Label>
                  <Input id="prof-age" name="age" value={formData.age} onChange={handleChange} min={0} type="number" />
                </LabelInputContainer>
                <LabelInputContainer>
                  <Label htmlFor="prof-phoneNumber">Phone Number</Label>
                  <Input id="prof-phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required type="tel" />
                </LabelInputContainer>
              </div>
              <LabelInputContainer>
                <Label htmlFor="prof-password">New Password (optional)</Label>
                <Input id="prof-password" name="password" value={formData.password} onChange={handleChange} type="password" />
              </LabelInputContainer>
              <LabelInputContainer>
                <Label htmlFor="prof-profilePicture">Profile Picture</Label>
                <Input id="prof-profilePicture" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleImageUpload} disabled={uploading} />
                {uploading && <p className="text-xs text-teal-600">Uploading...</p>}
                {!uploading && (
                  <AvatarFallback
                    src={formData.profilePicture}
                    alt="Avatar preview"
                    name={`${formData.firstName} ${formData.lastName}`.trim()}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-full mt-2 object-cover object-top text-lg"
                  />
                )}
              </LabelInputContainer>
              <button
                className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 flex items-center justify-center w-full text-white rounded-lg h-10 font-medium shadow-md transition-all disabled:opacity-60"
                type="submit"
                disabled={loading || uploading}
              >
                {loading ? <CircularProgress color="inherit" size="1.2rem" /> : 'Update Profile Info'}
              </button>
            </form>
            <div className="my-5 h-px bg-slate-100" />
            <div className="flex w-full justify-end">
              <LogoutButton />
            </div>
          </div>
        </div>
      </Transition.Child>
    </Transition>
  );
};

export default React.memo(ChangeProfileInfo);
