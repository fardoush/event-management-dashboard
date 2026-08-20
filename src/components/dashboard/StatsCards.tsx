"use client";
import React from 'react';
import {
    CalendarDays,
    Ticket,
    Clock3,
    DollarSign,
} from "lucide-react";
import StatCard from './StatCard';
import { events } from '@/data/event';
import { bookings } from '@/data/booking';

const StatsCards = () => {
    const totalEvents = events.length;
    const totalBookings = bookings.length;
    const today = new Date();

    const upcommingEvents = events.filter((event) => new Date(event.date) >= today).length;
    const totalRevenue = bookings.filter((booking) => booking.status === "Confirmed")
        .reduce((total, booking) => total + booking.amount, 0)
    const stats = [
        {
            id: 1,
            title: "Total Events",
            value: totalEvents,
            icon: CalendarDays,
        },
        {
            id: 2,
            title: "Total Bookings",
            value: totalBookings,
            icon: Ticket,
        },
        {
            id: 3,
            title: "Upcoming Events",
            value: upcommingEvents,
            icon: Clock3,
        },
        {
            id: 4,
            title: "Total Revenue",
            value: `$${totalRevenue.toLocaleString()}`,
            // value: totalRevenue,
            icon: DollarSign,
        },
    ]
    return (
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
            {
                stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <StatCard
                            key={stat.id}
                            title={stat.title}
                            value={stat.value}
                            icon={<Icon size={22} />}
                        />

                    )
                })
            }
        </div>
    );
};

export default StatsCards;