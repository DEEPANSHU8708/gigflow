# GigFlow - Freelance Marketplace

## 📋 Project Overview

GigFlow is a full-stack freelance marketplace where clients post projects (gigs) and freelancers bid on them. Built with React, Node.js, and MongoDB, with real-time notifications and atomic transaction safety to prevent hiring conflicts.

## 🛠 Tech Stack

**Frontend:** React (Vite) • Redux Toolkit • Tailwind CSS • Socket.io • Axios

**Backend:** Node.js + Express • MongoDB + Mongoose • JWT + HttpOnly Cookies • bcryptjs

## ✨ Core Features

- **Authentication**: Secure JWT sign-up/login with password hashing
- **Post Gigs**: Create jobs with budget, skills, deadline, category
- **Browse & Search**: Find gigs with real-time search and filtering
- **Place Bids**: Freelancers submit bids with cover letters and pricing
- **Hire Safely**: Atomic transactions ensure only one hire per gig; other bids auto-reject
- **Track Status**: Real-time bid status tracking (pending → hired/rejected)
- **Real-time Alerts**: Socket.io notifications when freelancer is hired

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14+), MongoDB, npm/yarn

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env: add MONGODB_URI, JWT_SECRET, FRONTEND_URL
npm run dev     # Dev server on port 5001
```

### Frontend

```bash
cd frontend
npm install
npm run dev     # Dev server on port 5173
```

## 🎯 Hiring Workflow

### As a Client
1. Post a gig with job details
2. Receive bids from freelancers on Dashboard
3. Review bids and click "Hire This Freelancer"
4. Gig status changes to **assigned**; other bids auto-reject

### As a Freelancer
1. Browse gigs on homepage
2. Click a gig to view details
3. Submit bid with price and cover letter
4. Go to "My Bids" to track status
5. Receive real-time notification when hired

## 📁 Project Structure

```
gigflow/
├── backend/          # Express API, MongoDB models, Socket.io
├── frontend/         # React components, Redux store, pages
└── README.md
```
