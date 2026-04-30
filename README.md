# Meeting / Calendar Booking API

A simple, production-ready REST API for managing users and meetings with time conflict detection. Built with Node.js, TypeScript, Express, and Sequelize ORM with MySQL.

## Features

- User management (create, retrieve)
- Meeting scheduling with full CRUD
- Automatic meeting time conflict detection
- Clean layered architecture (Routes → Controllers → Services → Models)
- DTO-based input validation
- Centralized error handling
- Filter meetings by user and date range
- Health check endpoint

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **ORM:** Sequelize
- **Database:** MySQL

## Project Structure

```
project-root/
│
├── src/
│   ├── config/
│   │   ├── database.ts
│   │   ├── env.ts
│   │   ├── models.ts
│   │   └── sequelize.config.js
│   │
│   ├── database/
│   │   └── migrations/
│   │       ├── 20240101000001-create-users.js
│   │       ├── 20240101000002-create-meetings.js
│   │       └── 20240101000003-create-meetings-composite-index.js
│   │
│   ├── middlewares/
│   │   └── errorHandler.ts
│   │
│   ├── modules/
│   │   ├── meeting/
│   │   │   ├── dto/
│   │   │   ├── index/
│   │   │   ├── interface/
│   │   │   ├── module/
│   │   │   └── service/
│   │   │
│   │   └── user/
│   │       ├── dto/
│   │       ├── index/
│   │       ├── interface/
│   │       ├── module/
│   │       └── service/
│   │
│   ├── routes/
│   │   ├── meeting.routes.ts
│   │   └── user.routes.ts
│   │
│   ├── utils/
│   │   ├── asyncHandler.ts
│   │   └── errors.ts
│   │
│   └── index.ts
│
├── .gitignore
├── .sequelizerc
├── README.md
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Architecture

```
Routes → Controllers → Services → Models → Database
```

| Layer       | Responsibility                              |
|-------------|---------------------------------------------|
| Routes      | Map endpoints to controllers                |
| Controllers | Handle HTTP requests & responses            |
| Services    | Business logic (including conflict detection)|
| Models      | Define database schema via Sequelize        |
| DTOs        | Validate and shape incoming request data    |

## Database Design

**users**

| Column     | Type         | Constraint   |
|------------|--------------|--------------|
| id         | INT          | Primary Key  |
| name       | VARCHAR      | Required     |
| email      | VARCHAR      | Unique       |
| createdAt  | TIMESTAMP    |              |
| updatedAt  | TIMESTAMP    |              |

**meetings**

| Column      | Type         | Constraint        |
|-------------|--------------|-------------------|
| id          | INT          | Primary Key       |
| userId      | INT          | Foreign Key → users |
| title       | VARCHAR      | Required          |
| description | TEXT         |                   |
| startTime   | DATETIME     | Required          |
| endTime     | DATETIME     | Required          |
| createdAt   | TIMESTAMP    |                   |
| updatedAt   | TIMESTAMP    |                   |

**Index:** Composite index on `(userId, startTime, endTime)` for fast conflict detection.

### Meeting Conflict Rule

A user cannot have overlapping meetings. The check uses:

```
existing.startTime < new.endTime AND existing.endTime > new.startTime
```

- Back-to-back meetings → **allowed**
- Overlapping meetings → **rejected**

## API Endpoints

### Users

| Method | Endpoint     | Description     |
|--------|-------------|-----------------|
| POST   | `/users`     | Create a user   |
| GET    | `/users/:id` | Get user by ID  |

### Meetings

| Method | Endpoint        | Description                        |
|--------|-----------------|------------------------------------|
| POST   | `/meetings`     | Create meeting (with conflict check)|
| GET    | `/meetings`     | List meetings (supports filters)   |
| GET    | `/meetings/:id` | Get meeting by ID                  |
| PUT    | `/meetings/:id` | Update meeting (with conflict check)|
| DELETE | `/meetings/:id` | Delete meeting                     |

### Health

| Method | Endpoint  | Description    |
|--------|----------|----------------|
| GET    | `/health` | Server status  |

## Validation Rules

- Email must be unique and in valid format
- `startTime` must be before `endTime`
- `userId` must reference an existing user
- Required fields cannot be empty

## Setup

**1. Install dependencies**

```bash
npm install
```

**2. Create `.env` file**

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=meeting_booking_db
DB_USER=root
DB_PASSWORD=your_password
DB_DIALECT=mysql
```

**3. Create the database**

```sql
CREATE DATABASE meeting_booking_db;
```

**4. Run migrations**

```bash
npm run migrate
```

**5. Start the server**

```bash
npm run dev
```

## Assumptions

- One meeting belongs to one user
- All times are stored in UTC
- No authentication layer (can be added)
- Hard deletes (no soft delete)
- No recurring meetings
- Conflict checks apply per user only

## Future Improvements

- JWT authentication
- Rate limiting
- Swagger API documentation
- Unit & integration tests
- Docker & CI/CD pipeline
- Soft deletes
- Recurring & multi-user meetings
