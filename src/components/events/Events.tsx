"use client";
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import EventsTable from './EventsTable';
import { events } from '@/data/event';

const Events = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");
    const categories = ["All", ...new Set(events.map((event) => event.category))];
    const eventStatus = ["All", ...new Set(events.map((event) => event.status))];
    const [currentPage, setCurrentPage] = useState(1);
    const eventPerPage = 5;
    const startIndex = (currentPage - 1) * eventPerPage;
    const endIndex = startIndex + eventPerPage;


    const filteredEvents = events.filter((event) => {
        const matchSearch = event.title.toLocaleLowerCase().includes(search.toLowerCase()) || event.category.toLocaleLowerCase().includes(search.toLowerCase()) || event.location.toLocaleLowerCase().includes(search.toLowerCase());

        const matchCategory = category === "All" || event.category === category;
        const matchStatus = status === "All" || event.status === status;

        return matchSearch && matchCategory && matchStatus;
    })

    const currentEvents = filteredEvents.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredEvents.length / eventPerPage);
    return (
        <div>
            <div className="flex justify-between gap-4 mb-6">
                <div className="">
                    <h3 className="text-2xl font-bold">Events</h3>
                    <p className="text-xs text-gray-600">5 event(s) matching your filters</p>
                </div>
                <button className="bg-cyan-600 text-white flex items-center gap-2 px-4 rounded-lg "><Plus /> <span className='font-semibold'>New Events</span></button>
            </div>

            {/* Table  */}
            <div className="mt-8">
                <div className="bg-white rounded-t-lg border-gray-100 border grid gap-4 grid-cols-6 justify-between items-center px-6 py-4 ">
                    <div className="col-span-4">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full py-2 px-3 bg-gray-100 rounded-md outline-none focus:ring-2 focus:border-cyan-500 focus:ring-cyan-500/90"
                            placeholder="Search..."
                        />
                    </div>
                    <div className="col-span-1">
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full bg-gray-100 rounded-md px-3 py-2 focus:outline-none"
                        >
                            {
                                categories.map((category) => (
                                    <option key={category} value={category}>{category}</option>
                                ))
                            }
                        </select>
                    </div>
                    <div className="col-span-1">
                        <select
                            value={status} onChange={(e) => setStatus(e.target.value)}
                            className="w-full bg-gray-100 rounded-md px-3 py-2 focus:outline-none"
                        >
                            {
                                eventStatus.map((status) => (
                                    <option key={status} value={status}>{status}</option>

                                ))
                            }
                        </select>
                    </div>
                </div>

                {
                    filteredEvents.length > 0 ? (
                        <EventsTable filteredEvents={currentEvents} />
                    ) : (
                        <div className="border border-gray-100 rounded-lg bg-transparent py-10 text-center">
                            <h2 className="text-xl text-gray-700 font-bold">No Events Found</h2>
                            <p className="text-gray-500 mt-2">
                                Try searching with another title or category.
                            </p>
                        </div>
                    )
                }
                <div className="flex justify-between items-center gap-2 rounded-b-lg border border-gray-100 py-3 px-6 bg-white">
                    <div className="">
                        <span className="text-sm">Page {currentPage} of {totalPages}</span>
                    </div>
                    <div className="flex gap-2 items-center">
                        <button className='disabled:opacity-40 disabled:cursor-not-allowed' disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
                            Prev
                        </button>
                        <span className="">
                            {currentPage} / {totalPages}
                        </span>
                        <button className='disabled:opacity-40 disabled:cursor-not-allowed' disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Events;