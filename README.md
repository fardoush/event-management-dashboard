# Event Management & Booking Dashboard

A frontend-only Event Management and Booking Dashboard built as a  technical assessment. The application allows users to manage events, handle bookings, monitor event capacity, and view dashboard statistics using mock data.

## Live Demo

> https://event-manage-hub.netlify.app/login

## GitHub Repository

> https://github.com/fardoush/event-management-dashboard

## Update Video Link

> https://github.com/fardoush/event-management-dashboard

> > Add your video link here.
>
> https://drive.google.com/file/d/1F0b_xVuHwvMFig7SJ1K5ZU9fKX_DjopP/view?usp=sharing
> 

---

## Features

### Authentication

* Login with email and password
* Client-side form validation
* Mock authentication
* Protected dashboard routes
* Logout functionality

### Dashboard

* Total Events
* Total Bookings
* Upcoming Events
* Total Revenue
* Booking/Revenue chart
* Recent bookings

### Event Management

* Event list
* Search events
* Filter by category
* Filter by status
* Pagination
* Create event
* Edit event
* View event details
* Delete event
* Delete confirmation dialog

### Event Information

Each event contains:

* Title
* Description
* Image
* Category
* Date
* Time
* Location
* Capacity
* Price
* Status

### Event Details

* Event information
* Available seats
* Total confirmed bookings
* Total revenue
* Booking list for the selected event

### Booking Management

* Booking list
* Search bookings
* Filter bookings by status
* View booking details
* Confirm bookings
* Cancel bookings

Supported booking statuses:

* Pending
* Confirmed
* Cancelled
* Completed

### Capacity & Booking Business Logic

The application prevents confirmed bookings from exceeding an event's available capacity.

For example:

* Event capacity: 100
* Already confirmed: 98
* New booking request: 3

The booking cannot be confirmed because it would exceed the available capacity.

The application also prevents:

* Confirming bookings for cancelled events
* Confirming bookings for completed events
* Confirming bookings when no seats are available
* Duplicate booking actions
* Invalid event capacity or price

---

## Performance & UX

The application also considers common frontend performance and usability requirements:

* Next.js `Image` optimization for event images
* Responsive image sizing
* Lazy loading where appropriate
* Debounced search
* Pagination reset when search/filter criteria change
* Disabled states during actions
* Loading states
* Empty states
* Validation feedback
* Success/error feedback
* Responsive desktop and mobile UI
* Keyboard-friendly interactions
* Confirmation dialogs for destructive actions

---

## Tech Stack

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **Lucide React** for icons
* **Recharts** for dashboard charts
* **Sweet Alert** for delete dialog
* * **React toastify** for alert

No backend or external database is used.

---

## Project Structure

```text
src/
├── app/
│   ├── login/
│   ├── dashboard/
│   │   ├── page.tsx
│   │   ├── events/
│   │   └── bookings/
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── dashboard/
│   ├── events/
│   ├── bookings/
│   ├── common/
│   └── layout/
│
├── data/
│   ├── events.ts
│   ├── bookings.ts
│   ├── users.ts
│   └── categories.ts
│
├── types/
│   └── index.ts
│
└── ...
```

> The exact folder structure may vary depending on the final implementation.

---

## Mock Data

The application uses local mock data instead of a backend.

Mock data includes:

* Events
* Bookings
* Users
* Categories

The data is kept separate from UI components to make the application easier to maintain and extend.

---

## TypeScript

TypeScript is used throughout the project to provide type safety and maintainable code.

Examples of typed data models include:

* `Event`
* `Booking`
* `User`
* `Category`

The project avoids unnecessary use of `any`.

---

## Event Status

Events can have different statuses depending on their lifecycle.

Example statuses:

* Upcoming
* Ongoing
* Completed
* Cancelled

---

## Booking Status

Bookings support the following statuses:

| Status    | Description                                |
| --------- | ------------------------------------------ |
| Pending   | Booking has been created but not confirmed |
| Confirmed | Booking has been successfully confirmed    |
| Cancelled | Booking has been cancelled                 |
| Completed | Booking has been completed                 |

---

## Business Logic

### Available Seats

Available seats are calculated based on event capacity and confirmed bookings.

```text
Available Seats = Event Capacity - Confirmed Bookings
```

### Revenue

Revenue is calculated from confirmed bookings and event price.

```text
Revenue = Confirmed Booking Quantity × Event Price
```

Cancelled and pending bookings are not included in confirmed revenue.

### Booking Confirmation

Before confirming a booking, the application checks:

1. Whether the booking exists
2. Whether the event exists
3. Whether the event can accept bookings
4. Current confirmed booking count
5. Requested booking quantity
6. Remaining event capacity

A booking is confirmed only when the requested quantity does not exceed the available seats.

---

## Validation

Event forms validate required and invalid values, including:

* Required title
* Required description
* Required category
* Valid date
* Valid time
* Required location
* Positive capacity
* Non-negative price
* Valid event status

Booking actions also validate the event and booking state before updating data.

---

## Responsive Design

The dashboard is designed to work across:

* Desktop
* Tablet
* Mobile

Responsive Tailwind CSS utilities are used to adjust:

* Sidebar/navigation
* Tables
* Forms
* Cards
* Event grids
* Dashboard statistics
* Modals
* Filters

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the project

```bash
cd <project-folder-name>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

---

## Available Scripts

```bash
npm run dev
```

Runs the application in development mode.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Runs the production build.

```bash
npm run lint
```

Runs the project's linting checks.

---

## Authentication

This project uses mock authentication because no backend is required for the assessment.

The login flow is implemented on the frontend and dashboard pages are protected based on the application's authentication state.

> Since this is a frontend-only assessment, the authentication system is not intended for production security.

---

## Assumptions & Limitations

* No backend server is used.
* No real database is connected.
* All application data is mock/local data.
* Authentication is mock authentication.
* Booking and event updates are handled on the client side.
* Data persistence may be limited depending on the final state-management implementation.
* Payment processing is not implemented.
* Email notifications are not implemented.
* Real-time multi-user synchronization is not implemented.

---

## Accessibility & User Experience

The application provides:

* Clear form validation
* Disabled states during actions
* Confirmation before deleting events
* Feedback after important actions
* Empty states when no data is available
* Responsive layouts
* Keyboard-friendly controls
* Clear status indicators

---

## Assessment Priorities

The implementation prioritizes:

1. Correct functionality
2. Event and booking business logic
3. Capacity validation
4. Type safety
5. Reusable components
6. Responsive UI
7. Clean application structure
8. Maintainable code
9. User feedback and edge-case handling

The project intentionally avoids unnecessary features outside the assessment scope.

---

## Video Walkthrough



A short video walkthrough demonstrates:

* Login and authentication
* Dashboard
* Event management
* Event creation/editing
* Event details
* Booking management
* Booking confirmation/cancellation
* Capacity validation
* Search and filtering
* Responsive UI



---

## Author

**Jahanara Fardoush**

Frontend Developer

---

## License

This project was created for a technical assessment and educational/development purposes.
