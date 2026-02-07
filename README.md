Meeting / Calendar Booking API
A simple, production-ready REST API for managing users and meetings with time conflict detection. Built using Node.js, TypeScript, Express, and Sequelize ORM with MySQL support.

Features:-

User management
Meeting scheduling
Automatic meeting time conflict detection
Clean layered architecture
DTO-based validation
Centralized error handling
Filter meetings by user and date range
Health check endpoint


Tech Stack:-

Node.js
TypeScript
Express.js
Sequelize ORM
MySQL

Project Structure:-
src/
├── modules/
│   ├── user/       # User logic
│   └── meeting/    # Meeting logic + conflict checks
├── routes/         # API routes
├── middlewares/    # Error handling
├── config/         # DB & env config
└── utils/          # Helpers

Architecture Overview:-
Routes → Controllers → Services → Models → Database

Controllers handle requests & responses
Services contain business logic (conflict detection)
Models define database schema
DTOs validate input data

Database Design:-
Tables
users
id, name, email (unique), timestamps

meetings
id, userId (FK), title, description, startTime, endTime, timestamps

Key Index
Composite index on:
(userId, startTime, endTime)
Used for fast conflict detection.

Meeting Conflict Rule
A user cannot have overlapping meetings.
existing.startTime < new.endTime
AND
existing.endTime > new.startTime
Back-to-back meetings are allowed
Overlapping meetings are rejected

API Endpoints:-
Users-

POST /users – Create user

GET /users/:id – Get user by ID

Meetings-

POST /meetings – Create meeting (conflict check)

GET /meetings – List meetings (filters supported)

GET /meetings/:id – Get meeting by ID

PUT /meetings/:id – Update meeting (conflict check)

DELETE /meetings/:id – Delete meeting

Health-

GET /health – Server status

Validation Rules--

Email must be unique and valid
startTime must be before endTime
userId must exist
Required fields cannot be empty

Setup Instructions:--

Install dependencies
npm install
Create .env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=meeting_booking_db
DB_USER=root
DB_PASSWORD=your_password
DB_DIALECT=mysql

Create database

CREATE DATABASE meeting_booking_db;

Run migrations
npm run migrate
Start server
npm run dev

Assumptions:----
One meeting belongs to one user
All times stored in UTC
No authentication (can be added)
Hard deletes
No recurring meetings
Conflict checks apply per user only

Future Improvements:------
JWT authentication
Rate limiting
Swagger API docs
Unit & integration tests
Docker & CI/CD
Soft deletes
Recurring & multi-user meetings