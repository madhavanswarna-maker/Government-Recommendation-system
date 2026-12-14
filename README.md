# AI-Based Government Scheme Recommendation System

A full-stack web application that recommends government schemes to users based on their profile data using AI/ML.

## Tech Stack
-   **Frontend**: React (Vite)
-   **Backend**: Flask (Python)
-   **Database**: SQLite (dev) / MySQL (prod)
-   **AI/ML**: Scikit-learn (Random Forest)

## Setup Instructions

### Backend
1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
3.  Initialize the database:
    ```bash
    python db_init.py
    ```
4.  Populate dummy data:
    ```bash
    python dummy_data.py
    ```
5.  Run the server:
    ```bash
    python app.py
    ```
    The API will be available at `http://localhost:5000`.

### Frontend
1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Features
-   User Registration & Login
-   Profile Management
-   Scheme Recommendations (Rule-based + ML)
-   Simple Admin Dashboard
