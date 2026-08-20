"use client";
import { bookings } from '@/data/booking';
import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const BookingRevenueChart = () => {
    const chartData = [
        {
            month: "Jan",
            bookings: bookings.filter((booking) =>
                booking.bookingDate.startsWith("2026-01")
            ).length,
            revenue: bookings
                .filter((booking) => booking.bookingDate.startsWith("2026-01"))
                .reduce((total, booking) => total + booking.amount, 0),
        },
        {
            month: "Feb",
            bookings: bookings.filter((booking) =>
                booking.bookingDate.startsWith("2026-02")
            ).length,
            revenue: bookings
                .filter((booking) => booking.bookingDate.startsWith("2026-02"))
                .reduce((total, booking) => total + booking.amount, 0),
        },
        {
            month: "Mar",
            bookings: bookings.filter((booking) =>
                booking.bookingDate.startsWith("2026-03")
            ).length,
            revenue: bookings
                .filter((booking) => booking.bookingDate.startsWith("2026-03"))
                .reduce((total, booking) => total + booking.amount, 0),
        },
        {
            month: "Apr",
            bookings: bookings.filter((booking) =>
                booking.bookingDate.startsWith("2026-04")
            ).length,
            revenue: bookings
                .filter((booking) => booking.bookingDate.startsWith("2026-04"))
                .reduce((total, booking) => total + booking.amount, 0),
        },
        {
            month: "May",
            bookings: bookings.filter((booking) =>
                booking.bookingDate.startsWith("2026-05")
            ).length,
            revenue: bookings
                .filter((booking) => booking.bookingDate.startsWith("2026-05"))
                .reduce((total, booking) => total + booking.amount, 0),
        },
        {
            month: "Jun",
            bookings: bookings.filter((booking) =>
                booking.bookingDate.startsWith("2026-06")
            ).length,
            revenue: bookings
                .filter((booking) => booking.bookingDate.startsWith("2026-06"))
                .reduce((total, booking) => total + booking.amount, 0),
        },
        {
            month: "Jul",
            bookings: bookings.filter((booking) =>
                booking.bookingDate.startsWith("2026-07")
            ).length,
            revenue: bookings
                .filter((booking) => booking.bookingDate.startsWith("2026-07"))
                .reduce((total, booking) => total + booking.amount, 0),
        },
        // {
        //     month: "Aug",
        //     bookings: bookings.filter((booking) =>
        //         booking.bookingDate.startsWith("2026-08")
        //     ).length,
        //     revenue: bookings
        //         .filter((booking) => booking.bookingDate.startsWith("2026-08"))
        //         .reduce((total, booking) => total + booking.amount, 0),
        // },
    ];
    return (
        <div className='rounded-lg bg-white p-5 shadow-sm'>
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-gray-800">
                    Booking & Revenue
                </h2>

                <p className="text-sm text-gray-500">
                    Monthly booking and revenue overview
                </p>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="month" />

                        <YAxis />

                        <Tooltip />

                        <Bar
                            dataKey="bookings"
                            name="Bookings"
                            fill="#0891B2"
                            radius={[5, 5, 0, 0]}
                        />

                        <Bar
                            dataKey="revenue"
                            name="Revenue"
                            fill="#0891B2"
                            radius={[5, 5, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
};

export default BookingRevenueChart;