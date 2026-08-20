

import BookingRevenueChart from "@/components/dashboard/BookingRevenueChart";
import RecentBooking from "@/components/dashboard/RecentBooking";
import StatsCards from "@/components/dashboard/StatsCards";

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      {/* <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <p className="mt-2 text-gray-500">
        Welcome to Event Management Dashboard
      </p> */}
      <StatsCards/>
      <BookingRevenueChart/>
      <RecentBooking/>
 
    </div>
  );
}