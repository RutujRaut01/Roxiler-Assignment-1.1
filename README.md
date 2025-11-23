# Store Rating Application

## Setup

1.  **Backend**:
    ```bash
    cd backend
    npm install
    node seed.js # Creates Admin user
    npm start
    ```
    Server runs on `http://localhost:5001`.

2.  **Frontend**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    App runs on `http://localhost:5173`.

## Default Credentials

-   **Admin**: `admin@example.com` / `Admin@123`

## Features

-   **Admin**: Manage Users, Stores, View Stats.
-   **User**: View Stores, Search, Rate Stores (1-5 stars).
-   **Store Owner**: View Store Stats (Avg Rating, User Ratings).
