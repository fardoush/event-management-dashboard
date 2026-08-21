

import BookingRevenueChart from "@/components/dashboard/BookingRevenueChart";
import RecentBooking from "@/components/dashboard/RecentBooking";
import StatsCards from "@/components/dashboard/StatsCards";

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      <StatsCards/>
      <BookingRevenueChart/>
      <RecentBooking/>
 
    </div>
  );
}