"use client";
import { X } from 'lucide-react';
import React, { useState } from 'react';

const EventModal = ({ onClose, onCreate,  editEvent, onUpdate }) => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        image: "",
        category: "",
        date: "",
        time: "",
        location: "",
        capacity: "",
        price: "",
        status: "Upcoming",

    })
    React.useEffect(() => {
    if (editEvent) {
        setFormData(editEvent);
    }
}, [editEvent]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editEvent) {
        onUpdate(formData);
    } else {
        onCreate({
            ...formData,
            id: `event-${Date.now()}`
        });
    }
};
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

            <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-lg">

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">
                        {editEvent ? "Edit Event" : "Create New Event"}
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                        <X />
                    </button>
                </div>

                {/* Form */}
                <form className="space-y-3" onSubmit={handleSubmit}>

                    {/* Title */}
                    <div>
                        <label className="block mb-1 text-xs font-medium">
                            Event Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter event title"
                            className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block mb-1 text-xs font-medium">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter event description"
                            rows={2}
                            className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                            required
                        />
                    </div>

                    {/* Image */}
                    <div>
                        <label className="block mb-1 text-xs font-medium">
                            Image URL
                        </label>

                        <input
                            type="text"
                            value={formData.image}
                            onChange={handleChange}
                            name="image"
                            placeholder="/events/event.jpg"
                            className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>

                    {/* Category + Status */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        <div>
                            <label className="block mb-1 text-xs font-medium">
                                Category
                            </label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                                required
                            >
                                <option value="">Select Category</option>
                                <option value="Technology">Technology</option>
                                <option value="Music">Music</option>
                                <option value="Business">Business</option>
                                <option value="Sports">Sports</option>
                                <option value="Education">Education</option>
                            </select>
                        </div>

                        <div>
                            <label className="block mb-1 text-xs font-medium">
                                Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                            >
                                <option value="Upcoming">Upcoming</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>

                    </div>

                    {/* Date + Time */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        <div>
                            <label className="block mb-1 text-xs font-medium">
                                Date
                            </label>

                            <input
                                type="date"
                                value={formData.date}
                                onChange={handleChange}
                                name="date"
                                className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-xs font-medium">
                                Time
                            </label>

                            <input
                                type="time"
                                value={formData.time}
                                onChange={handleChange}
                                name="time"
                                className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                                required
                            />
                        </div>

                    </div>

                    {/* Location */}
                    <div>
                        <label className="block mb-1 text-xs font-medium">
                            Location
                        </label>

                        <input
                            type="text"
                            value={formData.location}
                            onChange={handleChange}
                            name="location"
                            placeholder="BICC, Dhaka"
                            className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                            required
                        />
                    </div>

                    {/* Capacity + Price */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        <div>
                            <label className="block mb-1 text-xs font-medium">
                                Capacity
                            </label>

                            <input
                                type="number"
                                value={formData.capacity}
                                onChange={handleChange}
                                name="capacity"
                                placeholder="500"
                                className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-xs font-medium">
                                Price
                            </label>

                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="1500"
                                className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500"
                                required
                            />
                        </div>

                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-md border px-5 py-2 text-gray-600 hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="rounded-md bg-cyan-600 px-5 py-2 font-semibold text-white hover:bg-cyan-700"
                        >
                            {editEvent ? "Update Event" : "Create Event"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default EventModal;