"use client";

import {
    LayoutDashboard,
    CalendarDays,
    Users,
    Tags,
    Settings,
    LogOut,
    Tickets,
    X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
interface SidebarProps {
    isOpen: boolean;
    onClose: () => void
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    const pathname = usePathname();
    const router = useRouter();
    const menuItems = [
        {

            label: "Dashboard",
            href: "/dashboard",
            icon: LayoutDashboard,
        },
        {

            label: "Events",
            href: "/dashboard/events",
            icon: CalendarDays,
        },
        {

            label: "Bookings",
            href: "/dashboard/bookings",
            icon: Tickets,
        },
        {

            label: "Users",
            href: "/dashboard/users",
            icon: Users,
        },
        {

            label: "Categories",
            href: "/dashboard/categories",
            icon: Tags,
        },
        {

            label: "Settings",
            href: "/dashboard/settings",
            icon: Settings,
        }
    ];

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("currentUser");
        router.push("/login")
    }
    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} />

            )}
            <div className={`fixed left-0 top-0 z-40 flex h-screen lg:w-60 md:w-[270px] flex-col border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                }`}>
                {/* logo  */}
                <div className="flex h-16 items-center border-b border-gray-200 px-6">
                    <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-600 text-white">
                            <Tickets size={20} />
                        </div>

                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-gray-900">
                                EventHub
                            </span>
                            <span className="text-xs text-gray-400 capitalize">Management & Booking</span>
                        </div>
                         {/*  mobile close button  */}
                <button onClick={onClose} className=" flex-1 roundex-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"><X size={18} /></button>
                    </div>
                </div>

               
                {/* Menu  */}
                <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
                    {
                        menuItems.map((items) => {
                            const Icon = items.icon;
                            const isActive = pathname === items.href ||
                                pathname.startsWith(`${items.href}/`);
                            return (
                                <Link key={items.href} href={items.href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-cyan-50 text-cyan-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"} `}>
                                    <Icon size={19} />
                                    <span>{items.label}</span>
                                </Link>
                            )

                        })
                    }
                </nav>

                <div className="border-t border-gray-200 p-4">
                    <button
                    onClick={handleLogout}
                        type="button"
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-cyan-50 hover:text-cyan-600"
                    >
                        <LogOut size={19} />
                        <span>Logout</span>
                    </button>
                </div>


            </div>
        </>
    );
};

export default Sidebar;