export type BookingStatus = "Pending" | "Confirmed" | "Cancelled" | "Completed";
export type TicketType = "VIP" | "Regular" | "Premium";

export interface BookingEventInfo {
  title: string;
  category: string;
  venue: string;
  location: string;
  eventDate: string;
  eventTime: string;
}

export interface Booking {
  id: string;
  eventId: string;
  customerName: string;
  customerEmail: string;
  ticketType: TicketType;
  quantity: number;
  amount: number;
  bookingDate: string;
  status: BookingStatus;
  event: BookingEventInfo;
}