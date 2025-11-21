<!-- senior-loop -->
# Windward
Windward is a two-service electricity-market dashboard. A React client visualizes analysis produced by a FastAPI backend, including Elexon-oriented market data handling and analysis routines.

## Stack
Python, FastAPI, React, Vite, TypeScript

## Run locally
```bash
docker compose up --build
cd frontend && npm install && npm run dev   # frontend alone
```

## Check your work
```bash
cd backend && python -m pytest
cd frontend && npm run lint && npm run build
```

## Layout
- `backend/`: app, tests
- `frontend/src/`: api, components, types

## Rules
- Before writing code, explain your plan in plain English and wait for my OK.
- Make small changes: one slice a user can do end to end, readable in about two minutes.
- Never delete or rewrite files I did not mention.
- No new libraries, and no changes to stored data shapes, without asking.
- If the same bug survives two fixes, stop and tell me what you learned so I can restart clean.
- In your summary, point me to every changed line that touches money, deletes or reshapes data, controls access, or sends data outside the app.

## Done means
Tests and typecheck pass where the project has them, and I have opened the page and seen it work.
