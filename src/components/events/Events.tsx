"use client";
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import EventsTable from './EventsTable';
import { events } from '@/data/event';
import { Event } from '@/types/event';
import EventModal from './EventModal';
import Swal from 'sweetalert2';
import EventDetailsModal from './EventDetailsModal';

const Events = () => {
    const [eventList, setEventList] = useState<Event[]>(events);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [showModal, setShowModal] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [editEvent, setEditEvent] = useState<Event | null>(null);
    const categories = ["All", ...new Set(eventList.map((event) => event.category))];
    const eventStatus = ["All", ...new Set(eventList.map((event) => event.status))];
    const [currentPage, setCurrentPage] = useState(1);
    const eventPerPage = 5;
    const startIndex = (currentPage - 1) * eventPerPage;
    const endIndex = startIndex + eventPerPage;

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);
    
        return () => clearTimeout(timer);
    }, [search]);
 

    const filteredEvents = eventList.filter((event) => {
        const matchSearch = event.title.toLocaleLowerCase().includes(debouncedSearch.toLowerCase()) || event.category.toLocaleLowerCase().includes(debouncedSearch.toLowerCase()) || event.location.toLocaleLowerCase().includes(debouncedSearch.toLowerCase());

        const matchCategory = category === "All" || event.category === category;
        const matchStatus = status === "All" || event.status === status;

        return matchSearch && matchCategory && matchStatus;
    })

    const currentEvents = filteredEvents.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredEvents.length / eventPerPage);
       useEffect(() => {
    setCurrentPage(1);
}, [debouncedSearch, status]);

      useEffect(() => {
    const savedEvents = localStorage.getItem("events");

    if (savedEvents) {
        setEventList(JSON.parse(savedEvents));
    }
}, []);
    const handleCreate = (newEvent: Event) => {
        const updatedEvents = [...eventList, newEvent];

    setEventList(updatedEvents);

    localStorage.setItem("events", JSON.stringify(updatedEvents));

    setShowModal(false);
    }

    const handleView = (event: Event) => {
        setSelectedEvent(event);
    }
    const handleEdit = (event: Event) => {
        setEditEvent(event);
    }
   const handleUpdate = (updatedEvent: Event) => {
    const updatedEvents = eventList.map((event) =>
        event.id === updatedEvent.id
            ? updatedEvent
            : event
    );

    setEventList(updatedEvents);

    localStorage.setItem(
        "events",
        JSON.stringify(updatedEvents)
    );

    setEditEvent(null);
};
    const handleDelete = (id: string) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#0891b2",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                const updatedEvents = (eventList.filter((event) => event.id !== id));
                setEventList(updatedEvents);
                localStorage.setItem("events", JSON.stringify(updatedEvents))
                Swal.fire({
                    title: "Deleted!",
                    text: "Event has been deleted.",
                    icon: "success"
                });
            }
        });
    }
   
   
    return (
        <div>
            <div className="flex justify-between flex-wrap md:flex-nowrap gap-2 md:gap-4 mb-6">
                <div className="">
                    <h3 className="text-2xl font-bold">Events</h3>
                    <p className="text-xs text-gray-600">{filteredEvents.length} event(s) matching your filters</p>
                </div>
                <button onClick={() => setShowModal(true)} className="bg-cyan-600 text-white flex items-center gap-2 md:px-6 px-4  py-2 rounded-lg "><Plus /> <span className='font-semibold'>New Events</span></button>

                {
                    showModal && (<EventModal onClose={() => setShowModal(false)} onCreate={handleCreate} />)
                }
                {
                    editEvent && (<EventModal onClose={() => setEditEvent(null)} editEvent = {editEvent} onUpdate={handleUpdate} />)
                }
                {
                    selectedEvent && (<EventDetailsModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />)
                }

            </div>

            {/* Table  */}
            <div className="mt-8">
                <div className="bg-white rounded-t-lg border-gray-100 border grid gap-4 grid-cols-6 justify-between items-center px-6 py-4 ">
                    <div className="md:col-span-4 col-span-6">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full py-2 px-3 bg-gray-100 rounded-md outline-none focus:ring-2 focus:border-cyan-500 focus:ring-cyan-500/90"
                            placeholder="Search..."
                        />
                    </div>
                    <div className="md:col-span-1 col-span-3">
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
                    <div className="md:col-span-1 col-span-3">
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
                        <EventsTable filteredEvents={currentEvents} handleDelete={handleDelete} handleView={handleView} handleEdit={handleEdit} />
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