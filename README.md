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

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/profiles` | Retrieve all profiles |
| GET | `/api/profiles/:id` | Retrieve a specific profile |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## How to Run
```bash
npm install
node app.js

