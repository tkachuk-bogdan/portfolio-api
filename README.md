# Assignment 2: Web Application Architecture with Express

**Name:** Bogdan Tkachuk  
**Group:** SE-2511  

## Objective
Personal Portfolio Management System REST API built with Node.js and Express.js using MVC architecture, modular routing (`express.Router()`), custom middleware, and centralized error handling.

## Project Structure
- `app.js` — Express setup, JSON parser, logger middleware, routes, and 404/500 handlers.
- `routes/profileRoutes.js` — Modular CRUD routes for `/api/profiles`.
- `controllers/profileController.js` — Request processing, ID validation, and HTTP responses.
- `models/profileModel.js` — JSON file data operations (`data/profiles.json`).
- `middleware/validateProfile.js` — Required fields and email validation (`400 Bad Request`).
- `middleware/logger.js` — Request logging middleware.
- `middleware/errorHandler.js` — `404 Not Found` and `500 Internal Server Error` handlers.
- `data/profiles.json` — Persistent JSON data storage.

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/profiles` | Retrieve all profiles |
| GET | `/api/profiles/:id` | Retrieve a specific profile |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## How to Run
1. `npm install`
2. `node app.js`

Server runs on `http://localhost:3000`.

## Postman Testing Results

### 1. GET All Profiles (200 OK)
![GET All Profiles](screenshots/Screenshot%20%283042%29.png)

### 2. GET Profile by ID (200 OK)
![GET Profile by ID](screenshots/Screenshot%20%283043%29.png)

### 3. POST Create Profile (201 Created)
![POST Create Profile](screenshots/Screenshot%20%283045%29.png)

### 4. PUT Update Profile (200 OK)
![PUT Update Profile](screenshots/Screenshot%20%283046%29.png)

### 5. DELETE Profile (200 OK)
![DELETE Profile](screenshots/Screenshot%20%283047%29.png)

### 6. Validation Error (400 Bad Request)
![Validation Error](screenshots/Screenshot%20%283048%29.png)

### 7. Not Found (404 Not Found)
![Not Found](screenshots/Screenshot%20%283051%29.png)

## Summary
Implemented a modular MVC Express API with JSON file persistence, validation and logging middleware, and centralized error handling. All CRUD operations and error responses were verified using Postman.
