# Freelance Task Manager

A custom-built task management application designed specifically for freelance workflows.  
Built with **React**, **TypeScript**, and **Supabase**, this project exists because existing task tools don’t fully match how I plan, track, and execute client work.

Instead of adapting my workflow to someone else’s product, I’m building my own.

---

## ✨ Motivation

As a freelancer, task management isn’t just about to-dos — it’s about:

- Managing work across **multiple clients**
- Tracking **deliverables, deadlines, and priorities**
- Maintaining **clarity and ownership** over my workflow
- Avoiding bloated tools with features I don’t need

This project serves both as:
- A **production-ready personal tool**
- A **portfolio-quality application** demonstrating real-world frontend + backend engineering

---

## 🛠 Tech Stack

### Frontend
- **React** – UI and component architecture
- **TypeScript** – Type safety and maintainability
- **Vite** (or CRA, if applicable) – Development tooling
- **CSS / Tailwind / Styled Components** (update as needed)

### Backend
- **Supabase**
  - PostgreSQL database
  - Authentication
  - Row-level security
  - Real-time updates (planned)

---

## 📦 Core Features

- ✅ User authentication (Supabase Auth)
- ✅ Create, update, and delete tasks
- ✅ Task status tracking (e.g. todo, in progress, completed)
- ✅ Client-based task organization
- ✅ Persistent data storage via Supabase
- ⏳ Due dates and prioritization
- ⏳ Responsive UI for desktop and mobile
- ⏳ Future enhancements (see roadmap)

---

## 🧠 Application Architecture

- **Component-driven UI**
- **Strong typing** across frontend and backend interactions
- **Supabase client abstraction** for cleaner data access
- **Separation of concerns** between UI, logic, and data

This project is intentionally structured to resemble a real production app rather than a demo.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- Supabase account
- Git

### Installation

```bash
git clone https://github.com/your-username/freelance-task-manager.git
cd freelance-task-manager
npm install
Environment Variables
Create a .env file in the root directory:

VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
Run Locally
npm run dev