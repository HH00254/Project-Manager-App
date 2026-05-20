# Project Management Dashboard

A project management dashboard built with React that allows users to organize projects, manage tasks, and visualize schedules through calendar integration.

This application was created as a larger React learning project and evolved from a basic task manager into a more complete productivity dashboard with task editing, event scheduling, and project organization features.

## Features

- Create and manage multiple projects
- Add, edit, and delete tasks
- Mark tasks as completed/incomplete
- Automatic event creation from task due dates
- Calendar integration using React Big Calendar
- Project sidebar navigation
- Task cards with metadata
- Due dates and completion tracking
- Responsive UI built with Tailwind CSS
- Pre-loaded demo project data

## Tech Stack

Frontend:
- React
- JavaScript
- Vite
- Tailwind CSS

Libraries:
- React Big Calendar
- date-fns
- Lucide React Icons

## Project Structure

```txt
Project
    └── Tasks
            └── Calendar Events
```

Tasks own their related calendar events, ensuring an event cannot exist independently without a task.

## Challenges Solved

During development several larger React concepts were explored:

- Managing nested state updates
- Converting class models into React state
- Synchronizing task updates with calendar events
- Hydrating JSON data into model instances
- Handling object serialization for third-party libraries
- Avoiding state mutation issues
- Managing component communication and modal workflows

## Screenshots

(Add screenshots here)

## Future Improvements

Planned additions:

- Drag and drop task scheduling
- Calendar event editing
- User authentication
- Backend API integration
- Database persistence
- Notifications/reminders
- Search and filtering
- Dark mode

## Installation

Clone repository:

```bash
git clone your-repository-url
```

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

## Lessons Learned

This project helped strengthen understanding of:

- React component architecture
- State management patterns
- Controlled vs uncontrolled inputs
- Object-oriented model structures
- Data relationships
- Third-party library integration
