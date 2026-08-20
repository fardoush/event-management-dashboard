export type EventStatus = "Upcoming" | "Completed" | "Cancelled";

export type Event = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  price: number;
  status: EventStatus;
};