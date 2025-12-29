# Product Trace Backend

This is the Node.js + Express + TypeScript backend for the Product Trace system.

## Project Structure

```
product-trace/
│
├── src/
│   ├── app.ts                 # Express app setup
│   ├── server.ts              # Entry point
│   ├── modules/               # Domain functionality (Product, Batch, Event, etc.)
│   ├── common/                # Shared utilities and middleware
│   ├── config/                # Environment and DB config
│   └── routes.ts              # Main routes aggregator
│
├── prisma/                    # Database schema
├── .env                       # Env variables
└── package.json
```

## Setup

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Environment setup:
    - Ensure `.env` is configured (database URL, etc.)

3.  Run development server:
    ```bash
    npm run dev
    ```

## Scripts

-   `npm run dev`: Start dev server with nodemon
-   `npm start`: Start production server
-   `npm run build`: Build TypeScript code
