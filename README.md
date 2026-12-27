# TypeScript CRUD — Full-Stack MERN Migration

**A full-stack MERN CRUD application migrated from JavaScript to TypeScript.**

This project demonstrates how to migrate an existing MERN application into a strongly typed full-stack application using TypeScript across both the React frontend and Node.js/Express backend.

The migration preserves the original CRUD functionality while introducing type safety, reusable interfaces, generics, enums, type narrowing, and strict compiler configuration.

---

## Project Overview

The application allows users to perform standard CRUD (Create, Read, Update, Delete) operations through a React-based interface connected to an Express API and MongoDB database.

### Key Features

- Create new users.
- Retrieve and display users.
- Update existing user information.
- Delete users.
- React frontend with TypeScript.
- Express backend with TypeScript.
- MongoDB integration using Mongoose.
- Typed API requests and responses.
- Reusable TypeScript interfaces and generics.
- Strict TypeScript compiler configuration.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB |
| ODM | Mongoose |
| API Client | Axios |
| Type System | Interfaces, Generics, Enums, Union Types |
| Development | VS Code, npm, Git, GitHub |

## Architecture

The application follows a full-stack client-server architecture.

```text
                React Frontend
               TypeScript + Vite
                       |
                       |
                  Axios API
                       |
                       |
                Express Backend
                 TypeScript
                       |
                Routes & Controllers
                       |
                  Mongoose
                       |
                    MongoDB
```

### Project Structure

```text
Typescript-crud/
│
├── Client/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── Users.tsx
│   │   ├── CreateUser.tsx
│   │   ├── UpdateUser.tsx
│   │   ├── api.ts
│   │   └── types.ts
│   ├── tsconfig.json
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── index.ts
│   │   ├── routes/
│   │   │   └── userRoutes.ts
│   │   ├── controllers/
│   │   │   └── userController.ts
│   │   ├── middleware/
│   │   │   └── errorHandler.ts
│   │   ├── models/
│   │   │   └── User.ts
│   │   └── types/
│   │       ├── api.ts
│   │       └── user.ts
│   ├── tsconfig.json
│   └── package.json
│
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/zubairkamran69/Typescript-crud.git

cd Typescript-crud
```

### 2. Configure the Backend

```bash
cd server
```

Create your environment file:

```powershell
Copy-Item .env.example .env
```

Configure your MongoDB connection in `server/.env`:

```env
MONGO_URI=your_mongodb_connection_string
```

Install dependencies:

```bash
npm install
```

Start the backend development server:

```bash
npm run dev
```

The backend runs on port `3001`.

### 3. Configure the Frontend

Open another terminal:

```bash
cd Client
```

Create the frontend environment file:

```powershell
Copy-Item .env.example .env
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all users |
| GET | `/getUser/:id` | Retrieve a user by ID |
| POST | `/createUser` | Create a new user |
| PUT | `/updateUser/:id` | Update an existing user |
| DELETE | `/deleteUser/:id` | Delete a user |

## TypeScript Implementation

This migration focuses on applying TypeScript concepts to real-world full-stack development.

### 1. Interfaces

Interfaces define the structure of application data.

Examples:

- `UserInput`
- `UserOutput`
- `ApiResponse`

**Implementation:**
- `server/src/types/user.ts`
- `server/src/types/api.ts`
- `Client/src/types.ts`

### 2. Generics

A reusable generic API response type allows different data structures to share a consistent response format.

```typescript
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
```

The generic type is used for different API response payloads, including user lists and individual users.

**Implementation:**
- `server/src/types/api.ts`
- `server/src/controllers/userController.ts`

### 3. Enums

Enums define named values for application states and error statuses.

Examples:

- `RequestState`
- `ErrorStatus`

**Implementation:**
- `Client/src/types.ts`
- `server/src/middleware/errorHandler.ts`

### 4. Union Types and Type Narrowing

Union types represent values that may have more than one possible type.

Type narrowing uses conditional checks to determine the actual type before accessing its properties or performing operations.

Examples include null checks and error handling.

**Implementation:**
- `Client/src/UpdateUser.tsx`
- `Client/src/Users.tsx`
- `server/src/controllers/userController.ts`

### 5. Type Guards

Type guards help TypeScript identify a more specific type at runtime.

The `isError(value)` guard demonstrates how an unknown value can be checked and narrowed to an `Error`.

**Implementation:**
- `server/src/middleware/errorHandler.ts`

### 6. Utility Types

The project demonstrates TypeScript utility types such as:

- `Partial`
- `Readonly`

These help create reusable and safer data structures.

**Implementation:**
- `Client/src/CreateUser.tsx`
- `Client/src/types.ts`

### 7. Type Assertions

The project uses `as const` for readonly literal route values.

**Implementation:**
- `Client/src/types.ts`

### 8. Typed Express Routes and Controllers

Express routes and controllers use TypeScript types for request parameters, request bodies, and responses.

**Implementation:**
- `server/src/routes/userRoutes.ts`
- `server/src/controllers/userController.ts`

### 9. Typed React Components

React components use typed props, state, hooks, and event handlers.

**Implementation:**
- `Client/src/Users.tsx`
- `Client/src/CreateUser.tsx`
- `Client/src/UpdateUser.tsx`
- `Client/src/api.ts`

## Strict TypeScript Configuration

Both frontend and backend use strict TypeScript compiler settings.

Important settings:

| Setting | Purpose |
|---|---|
| `strict` | Enables strict type-checking options |
| `noImplicitAny` | Prevents implicit any types |
| `noEmitOnError` | Prevents JavaScript output when compilation has errors |
| `target` | Specifies the JavaScript output target |
| `rootDir` | Defines the source directory |
| `outDir` | Defines the compiled output directory |

Configuration files:

- `server/tsconfig.json`
- `Client/tsconfig.json`

## Build and Verification

Build the backend:

```bash
cd server
npm run build
```

Build the frontend:

```bash
cd Client
npm run build
```

Both builds should complete without TypeScript compilation errors.

## CRUD Testing Checklist

After starting MongoDB, backend, and frontend, verify the following operations:

- [ ] Create a new user.
- [ ] Confirm the user appears in the table.
- [ ] Retrieve an existing user.
- [ ] Update user information.
- [ ] Delete a user.
- [ ] Confirm changes are reflected in the interface.
- [ ] Refresh the application and verify persisted database data.

## Mentor Assessment Checklist

| Requirement | Implementation |
|---|---|
| Express routes with TypeScript | Typed route handlers and controllers |
| At least one generic type | `ApiResponse<T>` |
| No implicit any | `noImplicitAny` enabled |
| Interfaces | User and API response interfaces |
| Generics | Reusable API response structure |
| Enums | Request and error status enums |
| Type narrowing | Null checks and conditional checks |
| Type guards | Error type guard |
| React with TypeScript | Typed `.tsx` components |
| Backend with TypeScript | Express and Mongoose migration |

## Learning Outcomes

Through this project, I practiced:

- Understanding the difference between JavaScript and TypeScript.
- Migrating an existing JavaScript application to TypeScript.
- Designing reusable interfaces and generic types.
- Applying type safety to Express routes and controllers.
- Working with TypeScript in React components.
- Understanding type narrowing and type guards.
- Configuring strict TypeScript compiler settings.
- Maintaining frontend-backend type consistency.

## Author

**Muhammad Zubair Kamran**

Full-Stack Developer | MERN Stack | TypeScript | AI Enthusiast

- GitHub: https://github.com/zubairkamran69
- LinkedIn: https://linkedin.com/in/muhammad-zubair-kamran-32918735a

---

*This project was developed as a practical TypeScript learning and migration exercise, focusing on applying TypeScript concepts to an existing full-stack MERN application.*
