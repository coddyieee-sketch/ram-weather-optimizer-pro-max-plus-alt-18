# Executive Summary
The ram-weather-optimizer-pro-max-plus-alt-18 project is designed to optimize Windows 11 Weather app RAM usage. This project utilizes a FastAPI backend and a React frontend to provide a comprehensive solution. The FastAPI backend handles API requests, while the React frontend provides a user interface to interact with the backend.

# Architecture Overview
The project architecture consists of the following components:
- FastAPI Backend: Handles API requests and stores data in-memory.
- React Frontend: Provides a user interface to interact with the backend.
- In-Memory Data Store: Stores data temporarily in the FastAPI backend.

# End-to-End System Architecture Flow Diagram
```mermaid
graph LR
    A[User] -->|Interacts with| B[React Frontend]
    B -->|Sends API Request| C[FastAPI Backend]
    C -->|Processes Request| D[In-Memory Data Store]
    D -->|Stores/Retrieves Data| C
    C -->|Returns Response| B
    B -->|Displays Response| A
    C -->|CORS| B
    B -->|Fetches Data| C
    C -->|Returns Data| B
```

# API Contracts
The FastAPI backend provides the following API endpoints:
- `POST /reset`: Resets the in-memory data store.
- `POST /submit`: Submits data to the in-memory data store.
- `GET /fetch`: Retrieves data from the in-memory data store.

# Frontend Component Architecture
The React frontend consists of the following components:
- `App`: The main application component.
- `Dashboard`: Displays system logs and metrics.
- `Forms`: Handles user input and submits data to the backend.
- `Tabs`: Provides navigation between different components.

# Automated Testing Setup
The project uses Pytest for automated testing. The tests cover the following scenarios:
- Successful API calls
- Validation errors
- In-memory state modifications

# Step-by-Step Local Running Instructions
1. Install backend packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`
3. Setup and start the frontend: `cd frontend && npm install && npm run dev`
4. Access the frontend at `http://localhost:5173`

# CORS Explanation
CORS (Cross-Origin Resource Sharing) allows the React frontend to make requests to the FastAPI backend, which is running on a different port. This enables local communication between the frontend and backend. The FastAPI backend is configured to allow CORS requests from the React frontend.