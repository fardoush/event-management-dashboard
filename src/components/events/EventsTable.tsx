"use client";
import { Eye, Pencil, Trash2 } from 'lucide-react';
import React from 'react';
import Image from "next/image";
import { Event } from '@/types/event';

interface EventsTableProps{
    filteredEvents: Event[];
    handleDelete: (id: string) => void;
    handleView: (event: Event) => void;
    handleEdit: (event: Event) => void;
    
}

const EventsTable = ({ filteredEvents, handleDelete, handleView, handleEdit }: EventsTableProps) => {

    return (
        <div className=" overflow-x-auto rounded-b-lg border border-gray-100 bg-white">
            <table className=" w-full whitespace-nowrap">
                <thead className="bg-gray-100">
                    <tr className="text-left uppercase text-gray-600 font-semibold">
                        <th className="px-6 py-4">event</th>
                        <th className="px-6 py-4">category</th>
                        <th className="px-6 py-4">Date & time</th>
                        <th className="px-6 py-4">capacity</th>
                        <th className="px-6 py-4">price</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Action</th>
                    </tr>
                </thead>
                <tbody className='text-gray-500'>
                    {
                        filteredEvents.map((event) => (
                            <tr key={event.id} className="text-left border-t border-gray-100 hover:bg-gray-50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex gap-3 ">
                                        <div className="h-10 w-10 rounded-full">
                                            <Image
                                                src={event.image}
                                                alt={event.title}
                                                width={48}
                                                height={48}
                                                className=" w-10 h-10 object-cover rounded-full"
                                            />
                                        </div>
                                        <div className="">
                                            <div className="font-semibold">{event.title}</div>
                                            <div className="text-sm text-gray-500">{event.location}</div>

                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{event.category}</td>
                                <td className="px-6 py-4" >
                                    <div className="">
                                        <div className="font-semibold">{event.date}</div>
                                        <div className="text-sm text-text-secondary">{event.time}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{event.capacity}</td>
                                <td className="px-6 py-4">${event.price}</td>
                                <td className="px-6 py-4">
                                    <span className={`text-xs  px-3 py-[4px] rounded-full text-center  font-semibold ${event.status === "Completed" ? "bg-green-50 text-green-600 border" : event.status === "Upcoming" ? "bg-yellow-50 text-yellow-600 border" : "bg-red-100 text-red-600 border"}`}>
                                        {event.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 flex-1">
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => handleView(event)} className="hover:bg-gray-200 text-gray-500 p-2 rounded transition ease-in-out duration-500"><Eye size={20} /></button>
                                        <button onClick={() => handleEdit(event)} className="hover:bg-gray-200 text-gray-500 p-2 rounded transition ease-in-out duration-500"><Pencil size={20} /></button>
                                        <button onClick={() => handleDelete(event.id)} className="hover:bg-red-100 text-red-500 p-2 rounded transition ease-in-out duration-500"><Trash2 size={20} /></button>

                                    </div>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
};

export default EventsTable;