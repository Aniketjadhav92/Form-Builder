# Form Builder — Backend

Express + MongoDB API for the Form Builder app.

## Structure

```
src/
├── config/       # env-driven setup (DB connection, Notion client)
├── controllers/  # thin request handlers, call services
├── lib/          # small wrappers around third-party libs (jwt, bcrypt)
├── middleware/   # auth guard, error handler
├── models/       # Mongoose schemas
├── routes/       # Express routers
├── services/     # business logic
├── utils/        # generic helpers (asyncHandler, response shape)
├── validations/  # request input validation
└── app.js        # Express app assembly
server.js         # bootstraps env, DB connection, and starts the server
```

## Run

```bash
npm install
npm run dev   # nodemon-based watch mode
# or
npm start     # plain run
```

Copy `.env.example` to `.env` (or `.env.local`) and fill in `MONGO_URI`, `JWT_SECRET`, and optionally the Notion keys.
