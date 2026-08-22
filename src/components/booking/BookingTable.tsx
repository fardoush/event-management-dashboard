"use client";
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Booking } from '@/types/booking';

interface BookingTableProps{
    currentBooking: Booking[];
    onConfirm: (id: string) => void;
    onCancel: (id: string) => void;
}

const BookingTable = ({ currentBooking, onConfirm, onCancel }: BookingTableProps) => {
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    return (
        <div className=" overflow-x-auto rounded-b-lg border border-gray-100 bg-white">
            <table className=" w-full whitespace-nowrap">
                <thead className="bg-gray-100">
                    <tr className="text-left uppercase text-gray-600">
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">booking</th>
                        <th className="px-6 py-4">Seats</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4">	Booked</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Action</th>
                    </tr>
                </thead>
                <tbody className='text-gray-500'>
                    {
                        currentBooking.map((booking) => (
                            <tr key={booking.id} className="text-left border-t border-gray-100 hover:bg-gray-50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex gap-3">
                                        <div className="">
                                            <div className="font-semibold">{booking.customerName}</div>
                                            <div className="text-sm text-gray-500">{booking.customerEmail}</div>

                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{booking.event.title}</td>

                                <td className="px-6 py-4">{booking.quantity}</td>
                                <td className="px-6 py-4">{booking.amount}</td>
                                <td className="px-6 py-4">{booking.bookingDate}</td>
                                <td className="px-6 py-4">
                                    <span className={`text-xs px-3 py-[4px] rounded-full text-center font-semibold
                                     ${booking.status === "Confirmed"
                                            ? "bg-green-50 text-green-600 border"
                                            : booking.status === "Pending"
                                                ? "bg-yellow-50 text-yellow-600 border"
                                                : "bg-red-100 text-red-600 border"
                                        }`}>
                                        {booking.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 flex-1">
                                    <div className="flex items-center gap-2">

                                        {/* View */}
                                        <button
                                            onClick={() => setSelectedBooking(booking)}
                                            className="px-2 py-1 text-xs font-semibold text-cyan-600 bg-cyan-50 rounded hover:bg-cyan-100"
                                        > View
                                        </button>


                                        {/* Confirm */}
                                        {booking.status === "Pending" && (
                                            <button
                                                onClick={() => onConfirm(booking.id)}
                                                className="px-2 py-1 text-xs font-semibold text-green-600 bg-green-50 rounded hover:bg-green-100"
                                            >
                                                Confirm
                                            </button>
                                        )}



                                        {/* Cancel */}
                                        {booking.status === "Pending" && (
                                            <button
                                                onClick={() => onCancel(booking.id)}
                                                className="px-2 py-1 text-xs font-semibold text-red-600 bg-red-50 rounded hover:bg-red-100"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            {selectedBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

                    <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl bg-white shadow-xl">

                        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">

                            <h2 className="text-xl font-bold">
                                Booking Details
                            </h2>

                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="text-gray-500 hover:text-gray-900"
                            >
                                <X />
                            </button>

                        </div>

                        <div className="p-6 space-y-4">

                            <div>
                                <p className="text-sm text-gray-500">
                                    Customer Name
                                </p>

                                <p className="font-semibold">
                                    {selectedBooking.customerName}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Email
                                </p>

                                <p className="font-semibold">
                                    {selectedBooking.customerEmail}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Event
                                </p>

                                <p className="font-semibold">
                                    {selectedBooking.event.title}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Ticket Type
                                </p>

                                <p className="font-semibold">
                                    {selectedBooking.ticketType}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Quantity
                                </p>

                                <p className="font-semibold">
                                    {selectedBooking.quantity}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Amount
                                </p>

                                <p className="font-semibold">
                                    ${selectedBooking.amount}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Status
                                </p>

                                <p className="font-semibold">
                                    {selectedBooking.status}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Venue
                                </p>

                                <p className="font-semibold">
                                    {selectedBooking.event.venue}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Event Date & Time
                                </p>

                                <p className="font-semibold">
                                    {selectedBooking.event.eventDate}
                                    {" • "}
                                    {selectedBooking.event.eventTime}
                                </p>
                            </div>

                        </div>

                        <div className="px-6 py-4 flex justify-end">

                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingTable;