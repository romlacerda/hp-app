# Harry Potter Character Explorer

A web app to explore characters from the Harry Potter universe. Built with React and TanStack Router, it pulls data from the HP API to show information about wizards, witches, and other magical beings.

## What it does

You can browse through all characters, filter by students or staff members, and view detailed information about each one. The app shows their house, patronus, date of birth, and who played them in the movies.

There's also a favorites feature where you can save characters you like (stored in localStorage).

## Running locally

First, create a `.env.local` file with:

```
VITE_API_URL=https://hp-api.onrender.com/api/characters
```

Then install and run:

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

## Tech stack

- React 19 with TypeScript
- TanStack Router for routing
- Tailwind CSS for styling
- Vite as build tool
- [HP API](https://hp-api.onrender.com/) for character data

## Project structure

The code is organized by features:

```
src/
  ├── routes/              # Page routes
  ├── features/
  │   └── characters/      # Character-related code
  ├── components/          # Shared UI components
  ├── contexts/            # React contexts
  └── utils/               # Helper functions
```

## Routes

- `/` - Home page with navigation cards
- `/characters` - List of all characters
- `/characters?role=students` - Students only
- `/characters?role=staff` - Staff only
- `/characters/:id` - Character details

The filtering works through query params, so URLs are shareable and bookmarkable.

## Notes

House colors are taken from the official Hogwarts houses and applied as background tints on character cards.
