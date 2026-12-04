# TalentScout AI – React Frontend

A responsive frontend prototype for the AI-Based Talent Identification & Sports Scouting Platform.

## Features
- Player and Coach workspace switch
- Overview dashboard with sample athlete stats
- Discover talent with search and sport filters
- Athlete profile detail modal and shortlist/save action
- Video upload, preview and simulated AI analysis report
- Scholarships and opportunity cards
- Demo messaging interface
- Editable player profile
- Browser localStorage persistence

## Requirements
- Node.js (LTS recommended)
- Visual Studio Code

## Run in VS Code
1. Extract the ZIP file.
2. Open VS Code.
3. Select **File → Open Folder** and choose the extracted `talentscout-ai-frontend` folder.
4. Open **Terminal → New Terminal**.
5. Run `npm install` and wait for installation to finish.
6. Run `npm run dev`.
7. Open the local address shown in the terminal (usually `http://localhost:5173`).

To stop the server, click the terminal and press `Ctrl + C`.

## Important project note
This is a frontend-only demonstration. Athlete records are sample data. Profile edits, saved players and messages are stored in the browser. The video analysis produces a simulated sample report; it does not yet run a real AI/pose-estimation model. Authentication, database, real-time messaging, scholarship verification and real AI analysis require backend/API integration.

## Main files
- `src/App.jsx` – all React screens and interactions
- `src/styles.css` – responsive styling
- `src/main.jsx` – React entry point
- `index.html` – page entry
- `package.json` – dependencies and commands
