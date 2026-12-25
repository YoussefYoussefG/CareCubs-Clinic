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

interface Doctor {
  userName: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  profilePicture: string;
  price: number;
  doctorId: number;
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

const EditDoctor = ({
  openModal,
  setOpenModal,
  doctor,
}: {
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  doctor: Doctor | undefined;
  setDoctor: React.Dispatch<React.SetStateAction<Doctor | undefined>>;
}) => {
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    userName: doctor?.userName ?? '',
    email: doctor?.email ?? '',
    password: '',
    firstName: doctor?.firstName ?? '',
    lastName: doctor?.lastName ?? '',
    profilePic: doctor?.profilePicture ?? '',
    price: doctor?.price ?? 0,
    doctorId: doctor?.doctorId ?? 0,
  });

  useEffect(() => {
    if (doctor) {
      setFormData({
        userName: doctor.userName ?? '',
        email: doctor.email ?? '',
        password: '',
        firstName: doctor.firstName ?? '',
        lastName: doctor.lastName ?? '',
        profilePic: doctor.profilePicture ?? '',
        price: doctor.price ?? 0,
        doctorId: doctor.doctorId ?? 0,
      });
    }
  }, [doctor]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${BASE_URL}/update/doctor/admin/${userId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          profilePic: formData.profilePic || null,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setOpenModal(false);
        location.reload();
      } else {
        setError(data?.detail || 'Failed to update doctor info.');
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
      setFormData((prev) => ({ ...prev, profilePic: url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error uploading avatar.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Transition appear show={openModal} as={Fragment}>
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
              <h2 className="text-lg font-bold text-slate-900">Edit Doctor Information</h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setOpenModal(false)}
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
                  <Label htmlFor="edit-doc-firstname">First name</Label>
                  <Input id="edit-doc-firstname" name="firstName" value={formData.firstName} onChange={handleChange} required type="text" />
                </LabelInputContainer>
                <LabelInputContainer>
                  <Label htmlFor="edit-doc-lastname">Last name</Label>
                  <Input id="edit-doc-lastname" name="lastName" value={formData.lastName} onChange={handleChange} required type="text" />
                </LabelInputContainer>
              </div>
              <LabelInputContainer>
                <Label htmlFor="edit-doc-userName">User Name</Label>
                <Input id="edit-doc-userName" name="userName" value={formData.userName} onChange={handleChange} required type="text" />
              </LabelInputContainer>
              <LabelInputContainer>
                <Label htmlFor="edit-doc-email">Email Address</Label>
                <Input id="edit-doc-email" name="email" value={formData.email} onChange={handleChange} required type="email" />
              </LabelInputContainer>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <LabelInputContainer>
                  <Label htmlFor="edit-doc-password">New Password (optional)</Label>
                  <Input id="edit-doc-password" name="password" value={formData.password} onChange={handleChange} type="password" />
                </LabelInputContainer>
                <LabelInputContainer>
                  <Label htmlFor="edit-doc-price">Price</Label>
                  <Input id="edit-doc-price" name="price" value={formData.price} onChange={handleChange} required min={0} type="number" />
                </LabelInputContainer>
              </div>
              <LabelInputContainer>
                <Label htmlFor="edit-doc-profilePic">Profile Picture</Label>
                <Input id="edit-doc-profilePic" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleImageUpload} disabled={uploading} />
                {uploading && <p className="text-xs text-teal-600">Uploading...</p>}
                {!uploading && (
                  <AvatarFallback
                    src={formData.profilePic}
                    alt="Doctor preview"
                    name={`Dr. ${formData.firstName} ${formData.lastName}`.trim()}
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
                {loading ? <CircularProgress color="inherit" size="1.2rem" /> : 'Update Doctor Info'}
              </button>
            </form>
          </div>
        </div>
      </Transition.Child>
    </Transition>
  );
};

export default React.memo(EditDoctor);
