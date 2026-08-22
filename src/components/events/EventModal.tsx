"use client";
import { Event, EventStatus } from '@/types/event';
import { X } from 'lucide-react';
import React, { useState } from 'react';

interface EventFormData {
    title:string;
    description:string;
    image:string;
    category:string;
    date:string;
    time: string;
    location: string;
    capacity: string;
    price: string;
    status: EventStatus;
}
interface EventModalProps{
    onClose: () => void;
    onCreate?: (event: Event) => void;
    editEvent?: Event | null;
    onUpdate?: (event: Event) => void;
}

const emptyForm: EventFormData = {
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
}

const EventModal = ({ onClose, onCreate,  editEvent, onUpdate }: EventModalProps) => {
    const [formData, setFormData] = useState<EventFormData>(emptyForm);
    const [errors, setErrors] = useState<Partial<Record<keyof EventFormData, string >>>({});

    React.useEffect(() => {
    if (editEvent) {
        setFormData({...editEvent,
            capacity: String(editEvent.capacity),
            price: String(editEvent.price),
        });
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

const validate = (): boolean => {
    const newErrors: Partial<Record<keyof EventFormData, string>> = {};

    if (!formData.title.trim()) newErrors.title = "Title is required.";
    if (!formData.description.trim()) newErrors.description = "Description is required.";
    if (!formData.category) newErrors.category = "Category is required.";
    if (!formData.location.trim()) newErrors.location = "Location is required.";

    if (!formData.date) {
        newErrors.date = "Date is required.";
    } else if (Number.isNaN(new Date(formData.date).getTime())) {
        newErrors.date = "Please enter a valid date.";
    }

    if (!formData.time) newErrors.time = "Time is required.";

    const capacityNum = Number(formData.capacity);
    if (formData.capacity === "" || Number.isNaN(capacityNum)) {
        newErrors.capacity = "Capacity is required.";
    } else if (capacityNum <= 0) {
        newErrors.capacity = "Capacity must be a positive number.";
    } else if (!Number.isInteger(capacityNum)) {
        newErrors.capacity = "Capacity must be a whole number.";
    }

    const priceNum = Number(formData.price);
    if (formData.price === "" || Number.isNaN(priceNum)) {
        newErrors.price = "Price is required.";
    } else if (priceNum < 0) {
        newErrors.price = "Price cannot be negative.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};

const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const eventPayload: Event = {
        ...formData,
        id: editEvent ? editEvent.id : `event-${Date.now()}`,
        capacity: Number(formData.capacity),
        price: Number(formData.price),
    };

    if (editEvent) {
        onUpdate?.(eventPayload);
    } else {
        onCreate?.(eventPayload);
    }
};

//     const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (editEvent) {
//         onUpdate(formData);
//     } else {
//         onCreate({
//             ...formData,
//             id: `event-${Date.now()}`
//         });
//     }
// };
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
                            
                        />
                        {errors.title && <p className='mt-1 text-xs text-red-600'>{errors.title}</p>}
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
                           
                        />
                        {errors.description && <p className='mt-1 text-xs text-red-600'>{errors.description}</p>}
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
                                
                            >
                                <option value="">Select Category</option>
                                <option value="Technology">Technology</option>
                                <option value="Music">Music</option>
                                <option value="Business">Business</option>
                                <option value="Sports">Sports</option>
                                <option value="Education">Education</option>
                            </select>
                            {errors.category && <p className='mt-1 text-xs text-red-600'>{errors.category}</p>}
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
                                
                            />
                            {errors.date && <p className='mt-1 text-xs text-red-600'>{errors.date}</p>}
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
                                
                            />
                            {errors.time && <p className='mt-1 text-xs text-red-600'>{errors.time}</p>}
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
                            
                        />
                        {errors.location && <p className='mt-1 text-xs text-red-600'>{errors.location}</p>}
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
                            />
                            {errors.capacity && <p className="mt-1 text-xs text-red-600">{errors.capacity}</p>}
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
                            />
                            {errors.price && <p className='mt-1 text-xs text-red-600'>{errors.price}</p>}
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