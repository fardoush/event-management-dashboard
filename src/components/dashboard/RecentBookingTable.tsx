"use client"
import { Booking } from '@/types/booking';
import React from 'react';

interface RecentBookingTableProps {
    bookings: Booking[];
}

const RecentBookingTable = ({bookings}: RecentBookingTableProps) => {
    return (
        <div className=" overflow-x-auto rounded-b-lg border border-gray-100">
      <table className=" w-full whitespace-nowrap">
        <thead className="bg-gray-100">
          <tr className="text-left text-gray-600">
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Ticket Type</th>
            <th className="px-6 py-4">Quantity</th>
            <th className="px-6 py-4">Amount</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Booked</th>
          </tr>
        </thead>
        <tbody className='text-gray-500'>
          {
            bookings.slice(0,7).map((booking) => (
                <tr key={booking.id} className="text-left border-t border-gray-100 hover:bg-gray-50 transition">
            <td className="px-6 py-4" >
                <div className="">
                  <div className="font-bold">{booking.customerName}</div>
                  <div className="text-sm text-text-secondary">{booking.customerEmail}</div>
                </div>
            </td>
            <td className="px-6 py-4">{booking.ticketType}</td>
            <td className="px-6 py-4">{booking.quantity}</td>
            <td className="px-6 py-4">{booking.amount}</td>
            <td className="px-6 py-4">
              <span className={`text-xs  px-3 py-[4px] rounded-full text-center  font-semibold ${booking.status === "Confirmed" ? "bg-green-50 text-green-600 border" : booking.status === "Pending" ? "bg-yellow-50 text-yellow-600 border" : "bg-red-100 text-red-600 border"}`}>
                {booking.status}
              </span>
            </td>

            <td className="px-6 py-4 flex-1">{booking.bookingDate}</td>
          </tr>
            ))
          }
          
        </tbody>
      </table>
    </div>
    );
};

export default RecentBookingTable;