# Student Feedback System

A React + Vite application for managing student enrollment, assignments, feedback, and resources.

## Project Overview

This project is a small education dashboard built with:

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- Recharts
- Open Library API integration for resource search

## Main Features

### Student Dashboard

- View available courses
- Enroll in courses
- Upload assignment submissions
- Delete submitted assignments
- Submit course feedback with star rating and comment
- Access a `Resources` tab that searches books using the Open Library API

### Admin Dashboard

- Manage courses
- Add assignments to courses
- View student submissions
- Review feedback from students

### Authentication Pages

- Login page
- Register page

## Project Structure

- `src/App.jsx` - Application routing
- `src/main.jsx` - Vite entry point
- `src/pages/Login.jsx` - Login page
- `src/pages/Register.jsx` - Registration page
- `src/pages/StudentDashboard.jsx` - Student dashboard and experience
- `src/pages/AdminDashboard.jsx` - Admin course and feedback management
- `src/components/Sidebar.jsx` - Sidebar navigation
- `src/components/RatingStars.jsx` - Rating input component
- `src/components/BookSearch.jsx` - Open Library resource search integration
- `src/components/Charts.jsx` - Chart display component
- `src/components/StatsCard.jsx` - Dashboard statistic cards

## Third-Party API Integration

The `BookSearch` component uses the Open Library API to search books by title, author, or keyword.

Example API call used in the project:

```js
fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`)
```

## Local Storage Usage

This app stores user, course, submission, and feedback data in `localStorage` so the experience persists between reloads.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the app in your browser at `http://localhost:5173`.

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Notes

- The app is currently built for client-side use and uses browser storage instead of a backend server.
- The Open Library search feature is free and does not require an API key.
- The admin and student dashboards are part of the same React application with separate routes.
