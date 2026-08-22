"use client";
import React, { useEffect, useState } from 'react';
import { getCurrentEvents } from '@/data/event';
import { Booking as BookingType } from '@/types/booking';
import { bookings } from '@/data/booking';
import BookingTable from './BookingTable';
import { toast } from 'react-toastify';

const Booking = () => {

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [bookingList, setBookingList] = useState<BookingType[]>(bookings);

    const bookingStatus = ["All", ...new Set(bookingList.map((booking) => booking.status))];
    const [currentPage, setCurrentPage] = useState(1);
    const bookingPerPage = 5;
    const startIndex = (currentPage - 1) * bookingPerPage;
    const endIndex = startIndex + bookingPerPage;

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch, status]);

    const filteredBooking = bookingList.filter((booking) => {
        const matchSearch =
            booking.customerName.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            booking.customerEmail.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            booking.event.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            booking.event.location.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            booking.event.category.toLowerCase().includes(debouncedSearch.toLowerCase());

        const matchStatus = status === "All" || booking.status === status;

        return matchSearch && matchStatus;
    })

    const currentBooking = filteredBooking.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredBooking.length / bookingPerPage);

    const getConfirmedSeats = (eventId: string) => {
        return bookingList.filter((booking) => booking.eventId === eventId && booking.status === "Confirmed")
            .reduce((total, booking) => total + booking.quantity, 0);
    }

    const handleConfirm = (id: string) => {
        const booking = bookingList.find((booking) => booking.id === id);
        if (!booking) return;
        if (booking.status === "Confirmed") {
            toast.info("This booking is already confirmed.");
            return;
        }
        const currentEvents = getCurrentEvents();
        const event = currentEvents.find((event) => event.id === booking.eventId)
        if (!event) return;
        if (
            event.status === "Cancelled" ||
            event.status === "Completed"
        ) {
            toast.error("This event is no longer available for booking.");
            return;
        }
        const confirmedSeats = getConfirmedSeats(
            booking.eventId
        );
        const requestedSeats = booking.quantity;
        if (confirmedSeats + requestedSeats > event.capacity) {
            toast.error(
                `Not enough seats available. Only ${event.capacity - confirmedSeats
                } seats are available.`);
            return;
        }
        setBookingList((prev) =>
            prev.map((booking) =>
                booking.id === id
                    ? { ...booking, status: "Confirmed" }
                    : booking
            )
        );

        toast.success("Booking confirmed successfully!");
    }

    const handleCancel = (id: string) => {
        setBookingList((prev) =>
            prev.map((booking) =>
                booking.id === id
                    ? { ...booking, status: "Cancelled" }
                    : booking
            )
        );
        toast.error("Booking cancelled successfully!");
    };
    return (
        <div>
            <div className="">
                <h3 className="text-2xl font-bold">Bookings</h3>
                <p className="text-xs text-gray-600">{filteredBooking.length} booking(s) matching your filters</p>
            </div>
            {/* Table  */}
            <div className="mt-8">
                <div className="bg-white rounded-t-lg border-gray-100 border grid gap-4 grid-cols-6 justify-between items-center px-6 py-4 ">
                    <div className="md:col-span-4 col-span-4">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full py-2 px-3 bg-gray-100 rounded-md outline-none focus:ring-2 focus:border-cyan-500 focus:ring-cyan-500/90"
                            placeholder="Search..."
                        />
                    </div>


                    <div className="md:col-span-2 col-span-2">
                        <select
                            value={status} onChange={(e) => setStatus(e.target.value)}
                            className="w-full bg-gray-100 rounded-md px-3 py-2 focus:outline-none"
                        >
                            {
                                bookingStatus.map((status) => (
                                    <option key={status} value={status}>{status}</option>

                                ))
                            }
                        </select>
                    </div>
                </div>

                {
                    filteredBooking.length > 0 ? (
                        <BookingTable currentBooking={currentBooking} onConfirm={handleConfirm} onCancel={handleCancel} />
                    ) : (
                        <div className="border border-gray-100 rounded-lg bg-transparent py-10 text-center">
                            <h2 className="text-xl text-gray-700 font-bold">No Booking Found</h2>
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

export default Booking;