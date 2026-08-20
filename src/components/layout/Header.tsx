"use client";
import { User } from '@/types/user';
import { Bell, Menu, Search, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({onMenuClick}: HeaderProps) => {
  const [currentUser,setCurrentUser] = useState<User | null>(null);
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");

    if(storedUser){
      setCurrentUser(JSON.parse(storedUser))
    }
  },[])
  return (
    <div className='sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-6 text-gray-900'>
      <div className="flex items-center gap-3">
        <button type='button' onClick={onMenuClick} className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"><Menu size={22} /></button>
        <div>
          <h1 className="text-lg font-semibold text-gray-900">
            Dashboard
          </h1>
          <p className="hidden text-xs text-gray-500 sm:block">
            Manage your events and bookings
          </p>
        </div>
      </div>
      {/* right  */}
      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 md:flex">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>
        {/* notification  */}
        <button type='button'  className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100">
          <Bell size={20} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-600"></span>
        </button>
        {/* users  */}
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-100 text-sm font-semibold text-cyan-600">
            {currentUser?.fullName?.charAt(0)}
          </div>

          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-900">
              {currentUser?.fullName}
            </p>
            <p className="text-xs text-gray-500">
              {currentUser?.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;