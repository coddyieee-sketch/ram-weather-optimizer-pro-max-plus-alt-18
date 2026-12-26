# ram-weather-optimizer-pro-max-plus-alt-18
Optimize Windows 11 Weather app RAM usage with this FastAPI & React tool

## Executive Overview
This project aims to reduce the RAM usage of the built-in Windows 11 Weather app, which can consume over 1 GB of RAM. Our solution utilizes a FastAPI backend and a React frontend to provide a user-friendly interface for optimizing RAM usage.

## Feature Breakdown
* FastAPI backend for handling API requests and managing in-memory data store
* React frontend for providing a user-friendly interface and interacting with the backend API
* CORS enabled for local communication between frontend and backend
* Automated testing setup using pytest

## API Contract Summary
The following API endpoints are available:
* `POST /reset`: Resets the in-memory data store
* `POST /submit`: Submits data to the in-memory data store
* `GET /data`: Retrieves data from the in-memory data store

## End-to-End System Architecture Flow Diagram
```mermaid
graph LR
    User -->|Interacts with| Frontend
    Frontend -->|Sends request to| Backend
    Backend -->|Processes request| InMemoryDataStore
    InMemoryDataStore -->|Returns data to| Backend
    Backend -->|Returns data to| Frontend
    Frontend -->|Displays data to| User
    User -->|Submits data to| Frontend
    Frontend -->|Sends data to| Backend
    Backend -->|Stores data in| InMemoryDataStore
    InMemoryDataStore -->|Updates data| Backend
    Backend -->|Returns success to| Frontend
    Frontend -->|Displays success to| User
    User -->|Resets data| Frontend
    Frontend -->|Sends reset request to| Backend
    Backend -->|Resets| InMemoryDataStore
    InMemoryDataStore -->|Clears data| Backend
    Backend -->|Returns success to| Frontend
    Frontend -->|Displays success to| User
```

## Running the Project
### Backend
1. Install required packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`

### Frontend
1. Navigate to the frontend directory: `cd frontend`
2. Install required packages: `npm install`
3. Start the frontend: `npm run dev`

### CORS
CORS (Cross-Origin Resource Sharing) is enabled to allow local communication between the frontend and backend. This allows the frontend to make requests to the backend API without being blocked by same-origin policy restrictions.

## Badges
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python: 3.9](https://img.shields.io/badge/Python-3.9-blue.svg)](https://www.python.org/downloads/release/python-390/)
[![React: 18](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![FastAPI: 0.92](https://img.shields.io/badge/FastAPI-0.92-green.svg)](https://fastapi.tiangolo.com/)