"use client";
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
interface DashboardLayoutProps {
    children:React.ReactNode;
}

const DashboardLayout = ({
    children,
}:DashboardLayoutProps) => {
    const [sidebarOpen,setSidebarOpen] = useState(false);
    return (
        <div className='min-h-screen bg-gray-50'>
            <Sidebar isOpen={sidebarOpen}
            onClose={()=>setSidebarOpen(false)}/>
            {/* main content  */}
            <div className="lg:pl-64">
                <Header onMenuClick={() => setSidebarOpen(true)}/>
                    <main className="min-h-[calc(100vh-4rem)] p-4 md:p-6   ">{children}</main> 
            </div>
            
        </div>
    );
};

export default DashboardLayout;