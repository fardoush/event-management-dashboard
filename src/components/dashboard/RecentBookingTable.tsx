"use client"
import React from 'react';

const RecentBookingTable = ({bookings}) => {
//     {
//     id: "booking-041",
//     eventId: "event-041",
//     customerName: "Maliha Tasnim",
//     customerEmail: "maliha.tasnim@gmail.com",
//     ticketType: "VIP",
//     quantity: 1,
//     amount: 3000,
//     bookingDate: "2026-08-20",
//     status: "Confirmed",
//   },
    return (
        <div className="overflow-x-auto rounded-b-lg border border-gray-100">
      <table className=" w-full">
        <thead className="bg-gray-100">
          <tr className="text-left">
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Ticket Type</th>
            <th className="px-6 py-4">Quantity</th>
            <th className="px-6 py-4">Amount</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Booked</th>
          </tr>
        </thead>
        <tbody>
          {
            bookings.map(booking => (
                <tr key={booking.id} className="text-left border-t border-gray-100 hover:bg-gray-50 transition">
            <td className="px-6 py-4" >
              {/* <div className="flex gap-3"> */}
               
                <div className="">
                  <div className="font-bold">{booking.customerName}</div>
                  <div className="text-sm text-text-secondary">{booking.customerEmail}</div>
                </div>
              {/* </div> */}
            </td>
            <td className="px-6 py-4">{booking.ticketType}</td>
            <td className="px-6 py-4">{booking.quantity}</td>
            <td className="px-6 py-4">{booking.amount}</td>
            <td className="px-6 py-4">
              <span className={`text-xs  px-3 py-[4px] rounded-full text-center  font-semibold ${booking.status === "Confirmed" ? "bg-green-50 text-green-600 border" : booking.status === "Pending" ? "bg-yellow-50 text-yellow-600 border" : "bg-red-100 text-red-600 border"}`}>
                {booking.status}
              </span>
            </td>

            <td className="px-6 py-4">{booking.bookingDate}</td>
          </tr>
            ))
          }
          
        </tbody>
      </table>
    </div>
    );
};

export default RecentBookingTable;