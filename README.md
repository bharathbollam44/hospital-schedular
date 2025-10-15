# Hospital Appointment Scheduler - Frontend Challenge

## 🎯 Challenge Overview

Build a hospital appointment scheduling interface that displays doctor appointments in day and week calendar views.

**Time**: 3-4 hours
**Focus**: Architecture, design patterns, calendar rendering
**Framework**: Next.js 14 + TypeScript

---

## 📋 Scenario

You're building an internal hospital scheduling system. The hospital has:
- **3 Doctors** with different specialties and working hours
- **50 Patients** with various appointments
- **Appointments** scheduled throughout the week

**User Roles**:
- **Front Desk Staff**: Can view all doctors' schedules
- **Doctors**: Can view only their own schedule

---
## ✅ Bonus Features Implemented

In addition to the core requirements, this project also includes:

- **Current Time Indicator**: A live red line displays on the Day View for the current day.
- **Dark Mode**: A fully functional dark mode to improve user comfort.
- **Appointment Search**: An input to filter appointments by patient name in real-time.
- **Polished & Modern UI**: A complete UI overhaul with a professional color scheme, improved spacing, and a clean, modern aesthetic.

---
## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install

Run Development Server
Bash

npm run dev

Open http://localhost:3000/schedule to view the application.

Submission Details
Architecture Decisions
The application is built on a clean, modern frontend architecture that emphasizes separation of concerns.

Service Layer: Data access is handled by a dedicated AppointmentService class. This abstracts the data source (currently mock data) and simulates asynchronous fetching, making it easy to connect to a real backend API in the future.

Headless State Management: All application state, business logic, and data fetching calls are managed within a single custom hook, useAppointments. This "headless" approach keeps the UI components clean, reusable, and focused solely on presentation.

Component Composition: The UI is built from a set of composable React components. A main ScheduleView component acts as a container that dynamically renders either the DayView or WeekView, promoting code reuse and maintainability.

Component Structure
The component hierarchy is designed to be logical and scalable:

/app
└── /schedule
    └── page.tsx
        └── ScheduleView.tsx (Container with state and controls)
            ├── DoctorSelector.tsx
            ├── DayView.tsx
            └── WeekView.tsx
Trade-offs
Given the time constraints, a few trade-offs were made:

No UI Component Library: I chose to build the UI from scratch using Tailwind CSS to demonstrate foundational styling and layout skills, rather than relying on a pre-built component library.

Simple Week View Overlaps: Due to the narrow columns in a weekly view, overlapping appointments are layered with z-index rather than being rendered side-by-side, which is reserved for the more spacious Day View.

Limited Responsiveness: While the application is functional on smaller screens, a production version would require more dedicated effort to create a fully optimized mobile-specific layout for the calendar grids.

