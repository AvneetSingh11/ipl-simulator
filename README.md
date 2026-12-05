# Indore Invincibles: Command Center

An interactive, single-page team dashboard and match simulator for a fictional cricket team, **Indore Invincibles**. Browse the squad, view each player's stats and growth charts, and simulate a match.

## Features

- **Roster and analytics**: player cards with role, stats, traits, backstory and an X-factor
- **Player detail view** with performance growth chart (Chart.js)
- **Team power rating** calculated from the roster
- **Match simulator** with a predicted outcome and a winner announcement
- **Team identity section**: motto, history and anthem

All player data is mock data defined in `app.js`.

## Tech stack

Vanilla JavaScript, HTML and CSS, with Chart.js loaded from a CDN. No build step.

## Getting started

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Files

- `index.html`: layout
- `app.js`: roster data, charts, power rating and simulation logic
- `style.css`: styling
- `Team PLayers.jpeg`, `jersey.jpeg`: image assets
