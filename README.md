<<<<<<< HEAD
# Form Builder (LoyaNox)

Restructured into a standard **client / server monorepo** layout.

```
form-builder/
├── client/                  # React 19 + Vite frontend
│   ├── public/               # static assets served as-is
│   └── src/
│       ├── assets/           # images, icons used in components
│       ├── components/
│       │   ├── ui/           # shadcn/ui primitives (button, card, input...)
│       │   ├── layout/       # Navbar, Footer, Layout
│       │   ├── marketing/    # landing-page sections (Hero, Pricing, FAQ...)
│       │   └── forms/        # form-builder specific components
│       ├── pages/            # route-level pages (Home, Login, FormPage...)
│       ├── routes/           # AppRoutes.jsx – all <Route> definitions
│       ├── lib/               # utils.js, api.js (backend fetch helper)
│       └── styles/           # global CSS
│
└── server/                  # Express + MongoDB + Notion backend
    └── src/
        ├── config/           # db.js (Mongo), notion.js (Notion client)
        ├── models/           # Mongoose schemas
        ├── controllers/      # request handlers
        ├── routes/           # Express routers
        └── app.js            # Express app assembly
    server.js                 # entry point (loads env, connects DB, listens)
```

## Why this layout

- **Separation of concerns**: frontend and backend are independent projects, each with their own `package.json`, `.env`, and `.gitignore`. You can deploy them separately (e.g. client to Vercel, server to Railway/Render).
- **MVC-ish backend**: routes → controllers → models, instead of one large `server.js`. Adding a new endpoint means adding a route + controller, not editing a monolith.
- **Feature-grouped frontend**: marketing sections, layout chrome, and form-builder components live in separate folders instead of one flat `components/` directory.
- **Routes extracted**: `App.jsx` is now just app shell + providers; actual route definitions live in `routes/AppRoutes.jsx`.

## Getting started

```bash
# install
cd client && npm install
cd ../server && npm install

# configure environment
cp client/.env.example client/.env.local
cp server/.env.example server/.env.local
# then fill in the real values in each .env.local

# run (two terminals)
cd server && npm run dev     # http://localhost:5000
cd client && npm run dev     # http://localhost:5173
```

## ⚠️ Security notice

Your uploaded project's `.env.local` contained **live credentials** (Notion API key and a MongoDB Atlas connection string with a real username/password). Those were **not copied** into this restructured version — `.env.example` files with empty placeholders were created instead.

Because that file may have been shared, uploaded, or previously committed, please **rotate both credentials now**:
- Notion: revoke/regenerate the integration's API key.
- MongoDB Atlas: change the `aj6144089_db_user` password (or delete/recreate the user).

Then put the new values only in your local `.env.local` files, which are already `.gitignore`d.
=======
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
>>>>>>> 97ecb737f34a31215a0af5d22e1beeab4e612028
