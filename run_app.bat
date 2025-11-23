@echo off
start cmd /k "cd backend && npm start"
start cmd /k "cd frontend && npm run dev"
echo App started!
echo Backend: http://localhost:5001
echo Frontend: http://localhost:5173
pause
