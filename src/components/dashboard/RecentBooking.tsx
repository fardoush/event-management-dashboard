"use client";
import { ArrowBigLeft, MoveRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import RecentBookingTable from './RecentBookingTable';
import { bookings } from '@/data/booking';

const RecentBooking = () => {
    return (
        <div className=' rounded-t-lg border-gray-100 bg-white border flex flex-col justify-between items-center px-6 py-4'>
            <div className="w-full flex justify-between items-center mb-6">
                <div>
            <h2 className="text-lg font-semibold">Recently Booking</h2>
          </div>
          
          <Link
            href=""
            className="text-primary text-sm hover:underline flex gap-1 items-center"
          >
            View All
                <MoveRight />
          </Link>
            </div>

          <div className="w-full">
            <RecentBookingTable bookings={bookings} />
          </div>
        </div>
    );
};

export default RecentBooking;