"use client";
import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useRouter } from 'next/navigation';
interface DashboardLayoutProps {
    children: React.ReactNode;
}

const DashboardLayout = ({
    children,
}: DashboardLayoutProps) => {
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        if (isLoggedIn !== "true") {
            router.replace("/login");
        }

    }, [router])
    return (
        <div className='min-h-screen bg-gray-50'>
            <Sidebar isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)} />
            {/* main content  */}
            <div className="lg:pl-60">
                <Header onMenuClick={() => setSidebarOpen(true)} />
                <main className="min-h-[calc(100vh-4rem)] p-5 md:px-6 md:py-10  ">{children}</main>
            </div>

        </div>
    );
};

export default DashboardLayout;