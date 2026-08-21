"use client";
import React from 'react';
import { X } from "lucide-react";

const EventDetailsModal = ({ event, onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

            <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-lg">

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

                {/* Image */}
                <img
                    src={event.image}
                    alt={event.title}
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