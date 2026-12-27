# React + Vite + TypeScript Frontend

This is the TypeScript frontend for the existing MERN CRUD application.

```powershell
Copy-Item .env.example .env
npm install
npm run dev
npm run build
```

Set `VITE_API_URL=http://localhost:3001` to connect to the backend.

Main implementation files:

- [src/App.tsx](src/App.tsx)
- [src/Users.tsx](src/Users.tsx)
- [src/CreateUser.tsx](src/CreateUser.tsx)
- [src/UpdateUser.tsx](src/UpdateUser.tsx)
- [src/api.ts](src/api.ts)
- [src/types.ts](src/types.ts)
- [tsconfig.json](tsconfig.json)
