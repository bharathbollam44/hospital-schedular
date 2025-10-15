# Frontend Challenge Submission

Candidate Name : Bharath Kumar Bollam
Date : October 16, 2025
Time Spent : 4 hours

---

## ✅ Completed Features

### Core Features
- [x] Day View calendar (time slots 8 AM - 6 PM)
- [x] Week View calendar (7-day grid)
- [x] Doctor selector dropdown
- [x] Appointment rendering with correct positioning
- [x] Color-coding by appointment type
- [x] Service layer implementation
- [x] Custom hooks (headless pattern)
- [x] Component composition

### Bonus Features (if any)
- [x] Current time indicator
- [ ] Responsive design (mobile-friendly)
- [x] Empty states (handled implicitly)
- [x] Loading states
- [ ] Error handling
- [x] Appointment search/filter
- [x] Dark mode
- [ ] Accessibility improvements

---

## Architecture Decisions

### Component Structure
The application is centered around a main `ScheduleView` component which orchestrates the UI. It uses a custom hook for logic and renders either the `DayView` or `WeekView` based on the current state.

ScheduleView (main container)
├── DoctorSelector (dropdown for filtering)
├── DayView (renders daily schedule grid and appointments)
└── WeekView (renders weekly schedule grid and appointments)


**Why did you structure it this way?**
This structure follows a clean, component-based architecture. The main view (`ScheduleView`) acts as a "smart" container that holds the application's state (via the `useAppointments` hook), while the `DayView` and `WeekView` are primarily "presentational" components that receive data as props and render it. This separation of concerns makes the code easier to manage, test, and scale.

---

### State Management

**What state management approach did you use?**
- [x] Custom hooks (headless pattern)

**Why did you choose this approach?**
I used a custom hook (`useAppointments`) to encapsulate all business logic and state management. This "headless" approach is ideal for a project of this scale as it cleanly separates the complex logic (fetching data, filtering by doctor/date/search, managing view state) from the UI components. This makes the components themselves much simpler and more reusable.

---

### Service Layer

**How did you structure your data access?**
I implemented a class-based `AppointmentService`. This service acts as a singleton and abstracts all data-fetching operations. Currently, it simulates async calls to return mock data, but its design allows for an easy swap to a real API (e.g., using `fetch`) in the future without changing any of the application's components or hooks.

---

## Assumptions Made

1. All appointments provided in the mock data are assumed to be within the doctors' general working hours.
2. The "Front Desk Staff" is the primary user, so the default view shows a dropdown to select any doctor.
3. The overlap handling in the Week View should be a simple layering, as the columns are too narrow for a side-by-side layout.

---

## Future Improvements

What would you add/improve given more time?

1. **Full Responsiveness**: I would spend more time ensuring the Week View, in particular, has a more optimized and readable layout on mobile devices.
2. **Accessibility (a11y)**: I would add ARIA labels, keyboard navigation (e.g., for changing dates), and focus management to make the application fully accessible.
3. **Performance**: For a very large number of appointments, I would implement virtualization (windowing) to ensure the calendar remains fast and responsive.

---

## Libraries & Tools Used

### AI Tools & Documentation

**AI Coding Assistants:**
- [x] Gemini (as a conversational assistant)

**How did you use AI tools?**
I used Gemini as a collaborative assistant throughout the development process. Its role included:
- **Planning & Scaffolding**: Helping to outline the implementation steps based on the project requirements.
- **Code Generation**: Providing complete code blocks for components, hooks, and services according to the plan.
- **Debugging**: Assisting in diagnosing and fixing errors, such as build errors and complex UI layout bugs.
- **Refinement**: Collaborating on multiple UI iterations to achieve a polished, professional look and feel, including implementing the final side-by-side overlap logic.

All code provided by the AI was reviewed, understood, and integrated into the project. The final architectural decisions and implementation were directed by me.
