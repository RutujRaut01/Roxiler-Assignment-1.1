# 🌟 Store Rating System

### A Full-Stack Web Application by **Rutuj Raut**

---

## 🚀 Overview

Welcome to the **Store Rating System**, a robust and scalable web application designed to bridge the gap between customers and store owners. This platform facilitates a transparent rating mechanism, empowering users to share their experiences while providing store owners with actionable insights.

Built with a focus on **performance**, **security**, and **user experience**, this application demonstrates a complete full-stack implementation using modern technologies.

---

## 🛠️ Tech Stack

-   **Frontend**: React.js (Vite), TailwindCSS, Lucide React (Icons)
-   **Backend**: Node.js, Express.js
-   **Database**: SQLite (Dev) / MySQL (Production Ready) with Sequelize ORM
-   **Authentication**: JWT (JSON Web Tokens) & Bcrypt for secure password hashing
-   **Architecture**: RESTful API, MVC Pattern

---

## ✨ Key Features

### 🔐 Security & Authentication
-   **Role-Based Access Control (RBAC)**: Distinct flows for System Admins, Store Owners, and Normal Users.
-   **Secure Login/Signup**: Encrypted passwords and token-based session management.

### 👤 User Roles

#### 1. System Administrator 🛡️
-   **Dashboard**: Real-time statistics on users, stores, and ratings.
-   **Management**: Full control to add Users, Stores, and assign roles.
-   **Monitoring**: View comprehensive lists of all entities with filtering capabilities.

#### 2. Store Owner 🏪
-   **Business Insights**: View average ratings and detailed feedback from users.
-   **Customer Engagement**: Track who is rating your store to improve services.

#### 3. Normal User 👤
-   **Discovery**: Search and filter stores by name or address.
-   **Interaction**: Submit, view, and modify ratings (1-5 stars).
-   **Transparency**: See their own submitted ratings alongside the store's average.

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
-   Node.js installed

### 1. Backend Setup
```bash
cd backend
npm install
node seed.js  # ⚠️ Initializes DB and creates the Admin user
node server.js
```
> Server runs on `http://localhost:5001`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
> App runs on `http://localhost:5173`

---

## 🔑 Default Credentials

To explore the Admin features immediately:
-   **Email**: `admin@example.com`
-   **Password**: `Admin@123`

---

## 💡 Why This Project?

-   **Clean Architecture**: Separation of concerns with a clear MVC structure in the backend.
-   **Scalable Database Design**: Normalized schema using Sequelize associations.
-   **Responsive UI**: A mobile-first approach using TailwindCSS for a seamless experience across devices.
-   **Error Handling**: Graceful error management and user feedback.

---

### 👨‍💻 Author

**Rutuj Raut**
*Full Stack Developer*

---
