# News Pro

A full-stack news portal scaffold with React + Vite frontend and Node.js + Express backend.

## Features

- Home page with latest news and breaking banner
- Category filtering and search
- News detail pages with share buttons and related articles
- Login/Register, logout, user profile
- Admin dashboard for add/edit/delete articles
- Light/dark mode support
- Placeholder comments, bookmarks, newsletter subscription

## Tech Stack

- Frontend: React + Vite
- Styles: CSS
- Backend: Node.js + Express
- Database: MySQL (via `mysql2`)

## Setup

1. Install frontend dependencies
   ```bash
   cd frontend
   npm install
   ```
2. Install backend dependencies
   ```bash
   cd ../backend
   npm install
   ```
3. Create `.env` in `backend` using `.env.example`
4. Run backend and frontend
   ```bash
   cd backend
   npm run dev
   ```
   and in another terminal:
   ```bash
   cd frontend
   npm run dev
   ```
