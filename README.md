# MERN CRUD - TypeScript Migration

This is the existing MERN CRUD application migrated from JavaScript to TypeScript. It keeps the same React UI, Express routes, MongoDB model, and CRUD behavior.

## Architecture

```text
Client/                         React + Vite + TypeScript
  src/
    App.tsx                     Routes
    Users.tsx                   List and delete users
    CreateUser.tsx              Create form
    UpdateUser.tsx              Read and update form
    api.ts                      Typed Axios API service
    types.ts                    Shared frontend interfaces, enum, union and const assertion

server/                         Express + Mongoose + TypeScript
  src/
    index.ts                    Server entry point
    routes/userRoutes.ts        Typed routes
    controllers/userController.ts Typed CRUD handlers
    middleware/errorHandler.ts  Typed middleware and enum
    models/User.ts              Mongoose model and document interface
    types/api.ts                Generic ApiResponse<T>
    types/user.ts               User interfaces
  dist/                         Generated JavaScript
```

## Setup

```powershell
cd server
Copy-Item .env.example .env
npm install
npm run dev
```

```powershell
cd Client
Copy-Item .env.example .env
npm install
npm run dev
```

Set `MONGO_URI` to a working MongoDB connection in `server/.env`.

## Build and verify

```powershell
cd server
npm run build

cd ..\Client
npm run build
```

Both commands must exit successfully. `noEmitOnError`, `strict`, and `noImplicitAny` are enabled in both projects.

## CRUD verification

1. Start MongoDB and the backend on port `3001`.
2. Start the frontend on port `5173`.
3. Open `http://localhost:5173`.
4. Use **Add+** to create a user.
5. Confirm the new user appears in the table.
6. Use **Update** to edit the user.
7. Use **Delete** to remove the user.

Existing routes are preserved:

| Operation | Route |
|---|---|
| List | `GET /` |
| Read | `GET /getUser/:id` |
| Create | `POST /createUser` |
| Update | `PUT /updateUser/:id` |
| Delete | `DELETE /deleteUser/:id` |

## TypeScript learning examples

- **Interface:** JavaScript objects do not describe their shape. TypeScript interfaces such as `UserInput` and `ApiResponse<T>` describe required fields and are checked by the compiler.
  - Files: [server/src/types/user.ts](server/src/types/user.ts), [server/src/types/api.ts](server/src/types/api.ts), [Client/src/types.ts](Client/src/types.ts)
- **Generic:** JavaScript can return any payload; `ApiResponse<T>` says that `data` has the exact type passed by a route. It is actually used for lists, one users, and errors.
  - Files: [server/src/types/api.ts](server/src/types/api.ts), [server/src/controllers/userController.ts](server/src/controllers/userController.ts)
- **Enum:** JavaScript string states can contain mistakes. `RequestState` and `ErrorStatus` provide named valid values.
  - Files: [Client/src/types.ts](Client/src/types.ts), [server/src/middleware/errorHandler.ts](server/src/middleware/errorHandler.ts)
- **Union and narrowing:** JavaScript may receive `undefined` or `null`. TypeScript unions require explicit checks. The update route checks `id === undefined`, and API code checks `data === null`.
  - Files: [Client/src/UpdateUser.tsx](Client/src/UpdateUser.tsx), [server/src/controllers/userController.ts](server/src/controllers/userController.ts)
- **Type guard:** JavaScript `instanceof`/shape checks are runtime operations. `isError(value)` tells TypeScript that `unknown` is an `Error`.
  - Files: [Client/src/Users.tsx](Client/src/Users.tsx), [server/src/middleware/errorHandler.ts](server/src/middleware/errorHandler.ts)
- **Type assertion / const assertion:** `as const` converts route constants to readonly literal values instead of broad strings.
  - File: [Client/src/types.ts](Client/src/types.ts)
- **Utility type:** `Partial<UserInput>` means all user fields are optional for the create component's initial values.
  - File: [Client/src/CreateUser.tsx](Client/src/CreateUser.tsx)
- **Readonly:** Readonly fields/arrays prevent accidental mutation in response and component-prop data.
  - Files: [server/src/types/user.ts](server/src/types/user.ts), [Client/src/types.ts](Client/src/types.ts)

## JavaScript vs TypeScript examples

```javascript
// JavaScript
function createUser(input) {
  return api.post('/createUser', input);
}
```

```typescript
// TypeScript
async function createUser(input: UserInput): Promise<UserOutput> {
  const response: AxiosResponse<ApiResponse<UserOutput>> =
    await api.post('/createUser', input);
  return response.data.data;
}
```

The TypeScript version tells the compiler the request body and response shape, preventing mismatches before runtime.

## Final mentor checklist

| Mentor requirement | Implemented feature | Exact file path | How to verify |
|---|---|---|---|
| Backend strict TypeScript | `strict`, `noImplicitAny`, `noEmitOnError` | [server/tsconfig.json](server/tsconfig.json) | Run `cd server && npm run build` |
| Frontend strict TypeScript | React TS config with strict checks and JSX | [Client/tsconfig.json](Client/tsconfig.json) | Run `cd Client && npm run build` |
| Typed Express routes | Params and request bodies in route handlers | [server/src/routes/userRoutes.ts](server/src/routes/userRoutes.ts), [server/src/controllers/userController.ts](server/src/controllers/userController.ts) | Inspect controller `Request<...>` types and build |
| Typed controllers/middleware | Promise handlers and error middleware | [server/src/controllers/userController.ts](server/src/controllers/userController.ts), [server/src/middleware/errorHandler.ts](server/src/middleware/errorHandler.ts) | Run backend build |
| Interfaces | User and API interfaces | [server/src/types/user.ts](server/src/types/user.ts), [server/src/types/api.ts](server/src/types/api.ts), [Client/src/types.ts](Client/src/types.ts) | Inspect exports and TypeScript diagnostics |
| Generic type | Reusable `ApiResponse<T>` used in all CRUD responses | [server/src/types/api.ts](server/src/types/api.ts), [server/src/controllers/userController.ts](server/src/controllers/userController.ts) | Inspect `ApiResponse<UserOutput[]>` and `ApiResponse<UserOutput|null>` |
| Enums | Request and error status enums | [Client/src/types.ts](Client/src/types.ts), [server/src/middleware/errorHandler.ts](server/src/middleware/errorHandler.ts) | Inspect `RequestState` and `ErrorStatus` |
| Type narrowing/type guards | Null checks and `isError` guards | [server/src/middleware/errorHandler.ts](server/src/middleware/errorHandler.ts), [Client/src/Users.tsx](Client/src/Users.tsx), [Client/src/UpdateUser.tsx](Client/src/UpdateUser.tsx) | Inspect and trigger success/error UI paths |
| Mongoose typing | Typed document, schema and model | [server/src/models/User.ts](server/src/models/User.ts) | Run backend build |
| React component and prop types | Props interfaces and typed JSX components | [Client/src/Users.tsx](Client/src/Users.tsx), [Client/src/CreateUser.tsx](Client/src/CreateUser.tsx), [Client/src/UpdateUser.tsx](Client/src/UpdateUser.tsx) | Run frontend build |
| Typed state/hooks | `useState`, `useEffect`, route params and form events | [Client/src/Users.tsx](Client/src/Users.tsx), [Client/src/CreateUser.tsx](Client/src/CreateUser.tsx), [Client/src/UpdateUser.tsx](Client/src/UpdateUser.tsx) | Inspect state declarations and run build |
| Typed API calls | Axios responses and API service functions | [Client/src/api.ts](Client/src/api.ts), [Client/src/types.ts](Client/src/types.ts) | Inspect service return types and CRUD UI |
| Union and utility types | `UserOutput|null`, `Partial<UserInput>`, route-key type | [Client/src/types.ts](Client/src/types.ts), [Client/src/CreateUser.tsx](Client/src/CreateUser.tsx) | Inspect declarations and run build |
| No implicit `any` or bypass directives | Source scans contain no `any`, `ts-ignore`, or `ts-expect-error` | [server/src/](server/src/), [Client/src/](Client/src/) | Search source files after build |
| CRUD integration | Existing create/list/read/update/delete behavior | [server/src/routes/userRoutes.ts](server/src/routes/userRoutes.ts), [Client/src/](Client/src/) | Perform all five UI operations |
#   T y p e s c r i p t - c r u d  
 