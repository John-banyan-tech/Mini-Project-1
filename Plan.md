A single-page application that allows users to manage daily habits. Features include creating, editing, deleting, and tracking habit completion. All data is stored locally in the browser’s localStorage. The UI is mobile-first with light/dark themes.

2. Tech Stack
Framework: React (Vite bundler)

State Management: Context API + useReducer (or Zustand as a bonus)

Styling: Tailwind CSS (or CSS Modules)

Date Handling: date-fns (or dayjs)

Icons: Lucide React

Persistence: localStorage

Optional Enhancements: Framer Motion for animations, Recharts for statistics charts

3. Folder Structure
A modular structure with separation of concerns:

components/ – Grouped by feature (Layout, Habits, Calendar, Stats, UI)

hooks/ – Custom hooks (localStorage, streaks, habit CRUD)

context/ – Global state provider

utils/ – Helper functions for dates, storage, and habit calculations

styles/ – Global CSS/Tailwind configuration

4. Core Features (MVP)
Habit Management: Add, edit, delete habits (with name, description, color).

Daily Tracking: Toggle completion for the current day.

Filtering & Search: Filter by status (All / Active / Archived) and search by name.

Calendar View: Display a grid of the last 30–60 days showing completion status per habit.

Statistics Dashboard: Show total habits, completion rate, current streak, longest streak, and a weekly progress summary.

Data Persistence: Auto-save to localStorage and import/export functionality.

5. Data Model (Conceptual)
Habit Object: Unique ID, name, description, color hex code, creation timestamp, and a key-value map where keys are date strings (YYYY-MM-DD) and values are booleans indicating completion.

App State: Habits array, filter/search criteria, theme preference, and currently selected date.

6. UI/UX Requirements
Layout: Header with app title, theme toggle, search bar, and an "Add Habit" button. Main area displays the habit list with individual cards. A bottom or side section shows the calendar and stats.

Interactions: Smooth toggles, confirmation modals for deletions, and toast notifications for feedback.

Responsiveness: Fully functional on mobile (stacked layout), tablet, and desktop (grid/multi-column layout).

Theming: Toggle between light and dark modes using CSS custom properties.

7. Implementation Phases
Setup: Initialize Vite project, install dependencies, configure Tailwind, and set up the folder structure.

State & Persistence: Create the Context provider, implement the useLocalStorage custom hook, and define the reducer actions.

CRUD Operations: Build the Habit Form (modal), Habit List, and Habit Item components. Implement add, edit, and delete flows.

Tracking: Add the toggle completion logic, build the Calendar grid component, and integrate streak calculation using a custom useStreak hook.

Statistics: Develop the Stats Dashboard showing derived metrics (rates, best habit, charts).

Polish: Add animations, toast messages, dark mode refinement, and responsive testing.

8. Key Custom Hooks (Logic)
useLocalStorage: Handles reading/writing JSON data to localStorage with error catching.

useHabits: Encapsulates all CRUD operations, filtering, and sorting logic.

useStreak: Takes a habit's entry history and computes the current consecutive completion streak and the all-time longest streak.

9. Testing Strategy
Unit tests for utility functions (date formatting, streak calculation) using Vitest.

Component tests for interactive elements (toggles, modals) using React Testing Library.

Manual integration testing for full user flows (create → toggle → view stats → delete).