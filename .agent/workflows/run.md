---
description: How to run the Resume Analyzer application
---

To run the complete application, you need to start both the backend server and the frontend development server.

### 1. Start the Backend Server
Open a terminal, navigate to the `backend` directory, and run:
// turbo
```powershell
cd backend
npm run dev
```
> [!NOTE]
> The backend runs on `http://localhost:5000`.

### 2. Start the Frontend Server
Open a **second** terminal, navigate to the `frontend` directory, and run:
// turbo
```powershell
cd frontend
npm start
```
> [!NOTE]
> The frontend runs on `http://localhost:3000`. By default, it will request to open a browser window. If you are in a remote environment, you can use `$env:BROWSER="none"; npm start` to prevent this.

### 3. Access the App
Once both are running, open your browser and go to:
[http://localhost:3000](http://localhost:3000)
