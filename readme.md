# Student Management System

A full-stack Student Management System built with **Node.js (Express)**, **TypeScript**, **MongoDB**, and **React**. This application features a secure Role-Based Access Control (RBAC) system separating Admin and Student interfaces.

# Creds for Testing

Admin Creds - admin@gmail, 1234

Student Creds - student1@gmail.com, 1234

## Project Structure

The project is divided into two main folders:

```text
student-management-system/
├── backend/   # Node.js + Express + TypeScript API
└── frontend/  # React + TypeScript Client
## Features
Admin Panel
Authentication: Secure login for administrators.

Student Management: Add new students (Name, Email, Dept, Password).

Task Assignment: Assign tasks to specific students with due dates.

Monitoring: View all students and track the status of their assigned tasks.

Student Portal
Dashboard: View assigned tasks with due dates and descriptions.

Task Updates: Mark tasks as "Completed".

Status Tracking: Visual indicators for Pending, Overdue, and Completed tasks.

## Technical Highlights

TypeScript: Type safety across Backend and Frontend.

Stateless Auth: JWT-based authentication (No cookies/sessions).

Database: MongoDB Atlas with Mongoose ODM.

Documentation: Auto-generated API Docs via Swagger UI.

Setup & Installation
1. Backend Setup
Open a terminal and navigate to the backend folder:

Bash
cd backend
Install Dependencies:

Bash
npm install
Configure Environment Variables: Create a .env file inside the backend/ folder and paste the following credentials:

Code snippet
PORT=5000
MONGO_URI=mongodb+srv://tgh_test_user:iRwQr4zdTzDrPXs5@personal-finance-tracke.tzx8lsh.mongodb.net/tgh
JWT_SECRET=TGH_tgh_KEY_key_TEST_test_WHY_THIS_IS_NOT_WORKING
Security Warning: The credentials above are included for testing purposes as requested, this will be rotated after 1 days of sharing so kindly test it before that.

Start the Server:

Bash
npm run dev
The server will start on http://localhost:5000

2. Frontend Setup
Open a new terminal window and navigate to the frontend folder:
create .env file in frontend and add the key VITE_API_BASE_URL with Base URL of backend
 Eg: VITE_API_BASE_URL=http://localhost:5000/api

Bash
cd frontend
Install Dependencies:

Bash
npm install
Start the React App:

Bash
npm run dev
The application will open at http://localhost:5173