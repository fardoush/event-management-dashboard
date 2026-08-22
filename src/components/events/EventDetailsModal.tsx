"use client";
import React from 'react';
import { X } from "lucide-react";
import { bookings } from '@/data/booking';
import { Event } from '@/types/event';
import Image from "next/image";

interface EventDetailsModalProps {
    event: Event;
    onClose: () => void;
}
const EventDetailsModal = ({ event, onClose }: EventDetailsModalProps) => {

    const eventBookings = bookings.filter(
        (booking) => booking.eventId === event.id
    );

    const confirmedBookings = eventBookings.filter((booking) => booking.status === "Confirmed")

    const totalBookings = confirmedBookings.reduce(
        (total, booking) => total + booking.quantity,
        0
    );

    const availableSeats = event.capacity - totalBookings;

    const revenue = confirmedBookings.reduce(
        (total, booking) => total + booking.amount,
        0

    );
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

            <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-lg bg-white p-6 shadow-lg">

                {/* Header */}
                <div className="flex items-center justify-between mb-5">

                    <h2 className="text-xl font-bold">
                        Event Details
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        <X />
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">

                    <div className="rounded-lg bg-cyan-50 p-4">
                        <p className="text-sm text-gray-500">
                            Available Seats
                        </p>

                        <p className="text-2xl font-bold text-cyan-600">
                            {availableSeats}
                        </p>
                    </div>

                    <div className="rounded-lg bg-blue-50 p-4">
                        <p className="text-sm text-gray-500">
                            Total Bookings
                        </p>

                        <p className="text-2xl font-bold text-blue-600">
                            {totalBookings}
                        </p>
                    </div>

                    <div className="rounded-lg bg-green-50 p-4">
                        <p className="text-sm text-gray-500">
                            Revenue
                        </p>

                        <p className="text-2xl font-bold text-green-600">
                            ${revenue}
                        </p>
                    </div>

                </div>
                {/* Image */}
                <Image
                    src={event.image}
                    alt={event.title}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                />

                {/* Details */}
                <div className="space-y-3">

                    <div>
                        <p className="text-sm text-gray-500">Title</p>
                        <p className="font-semibold">{event.title}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Description</p>
                        <p>{event.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">

                        <div>
                            <p className="text-sm text-gray-500">Category</p>
                            <p className="font-semibold">{event.category}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Status</p>
                            <p className="font-semibold">{event.status}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Date</p>
                            <p className="font-semibold">{event.date}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Time</p>
                            <p className="font-semibold">{event.time}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Location</p>
                            <p className="font-semibold">{event.location}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Capacity</p>
                            <p className="font-semibold">{event.capacity}</p>
                        </div>

                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Price</p>
                        <p className="text-lg font-bold text-cyan-600">
                            ${event.price}
                        </p>
                    </div>

                </div>

                {/* Booking List */}
                <div className="mt-6">
                    <h3 className="text-lg font-bold mb-3">
                        Booking List
                    </h3>

                    {eventBookings.length > 0 ? (
                        <div className="overflow-x-auto border border-gray-200 rounded-lg">
                            <table className="w-full text-sm whitespace-nowrap">

                                <thead className="bg-gray-100">
                                    <tr className="text-left">
                                        <th className="px-4 py-3">Customer</th>
                                        <th className="px-4 py-3">Ticket</th>
                                        <th className="px-4 py-3">Qty</th>
                                        <th className="px-4 py-3">Amount</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {eventBookings.map((booking) => (
                                        <tr
                                            key={booking.id}
                                            className="border-t border-gray-200"
                                        >
                                            <td className="px-4 py-3">
                                                {booking.customerName}
                                            </td>

                                            <td className="px-4 py-3">
                                                {booking.ticketType}
                                            </td>

                                            <td className="px-4 py-3">
                                                {booking.quantity}
                                            </td>

                                            <td className="px-4 py-3">
                                                ${booking.amount}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 border rounded-lg p-4">
                            No bookings found for this event.
                        </p>
                    )}

                </div>
                {/* Close */}
                <div className="flex justify-end mt-6">
                    <button
                        onClick={onClose}
                        className="rounded-md bg-cyan-600 px-5 py-2 font-semibold text-white hover:bg-cyan-700"
                    >
                        Close
                    </button>
                </div>

            </div>
        </div>
    );
};

export default EventDetailsModal;