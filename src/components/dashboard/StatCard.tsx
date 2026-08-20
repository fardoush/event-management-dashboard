"use client";
import React from 'react';
interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
}

const StatCard = ({ title, value, icon }: StatCardProps) => {

    return (
        <div className='bg-white p-4 lg:p-5 rounded-lg border border-gray-200 shadow-sm transition-all duration-200 '>
            <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                    <p className="text-[11px] xl:text-xs font-semibold uppercase tracking-wider text-slate-500 truncate">
                        {title}
                    </p>
                    <h3 className="mt-2 text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900 ">
                        {value}
                    </h3>
                </div>
                <div className="flex h-10 w-10 lg:h-10 lg:w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
                    {icon}
                </div>
            </div>
        </div>

    );
};

export default StatCard;