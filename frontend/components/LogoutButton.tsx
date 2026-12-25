"use client";
import React from 'react';
import { useAuth } from '@/context/AuthContext';

const LogoutButton = () => {
  const { logout } = useAuth();
  return (
    <button
      type="button"
      onClick={logout}
      className="flex items-center px-4 py-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
    >
      Logout
    </button>
  );
};

export default LogoutButton;
