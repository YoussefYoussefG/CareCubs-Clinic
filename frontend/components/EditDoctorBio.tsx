"use client";
import React, { useState, useEffect } from 'react';
import { BASE_URL, getAuthHeaders } from '@/services/api';
import { CircularProgress } from '@mui/material';

const EditDoctorBio = () => {
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchBio = async () => {
      try {
        const doctorId = localStorage.getItem('userId');
        const res = await fetch(`${BASE_URL}/get/doctor/${doctorId}`, {
          headers: getAuthHeaders(),
        });
        if (res.ok) {
          const data = await res.json();
          setBio(data.bio || '');
        }
      } catch (error) {
        console.error('Failed to fetch bio:', error);
      } finally {
        setFetching(false);
      }
    };
    fetchBio();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const doctorId = localStorage.getItem('userId');
      const res = await fetch(`${BASE_URL}/get/doctor/${doctorId}`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) throw new Error('Failed to fetch current doctor data');
      const currentDoctor = await res.json();

      const updateRes = await fetch(`${BASE_URL}/update/doctor/${doctorId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          userName: currentDoctor.userName,
          email: currentDoctor.email,
          password: '',
          firstName: currentDoctor.firstName,
          lastName: currentDoctor.lastName,
          profilePic: currentDoctor.profilePicture,
          price: currentDoctor.price,
          bio,
        }),
      });

      if (updateRes.ok) {
        setMessage('Bio updated successfully!');
      } else {
        setMessage('Failed to update bio.');
      }
    } catch (error) {
      console.error(error);
      setMessage('An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex justify-center p-4">
        <CircularProgress size="2rem" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col w-full h-full p-4 bg-white rounded-xl">
      <h3 className="text-lg font-semibold text-slate-800 mb-2">Your Public Brief / Bio</h3>
      <p className="text-sm text-slate-500 mb-4">
        This text will be displayed on the clinic&apos;s landing page. Let patients know about your expertise!
      </p>
      <textarea
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        className="w-full h-32 p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-500 resize-none text-slate-800"
        placeholder="E.g., Expert pediatrician dedicated to your child's health..."
        required
      />
      <div className="flex items-center justify-between mt-4">
        <span className={`text-sm ${message.includes('success') ? 'text-emerald-600' : 'text-red-600'}`}>
          {message}
        </span>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center min-w-[100px]"
        >
          {loading ? <CircularProgress size="1rem" color="inherit" /> : 'Save Bio'}
        </button>
      </div>
    </form>
  );
};

export default EditDoctorBio;
