# Quick Start Guide

This guide shows how to install, set up, and run the website on your computer or CodeSpaces.

## What You Need First

Before you start, make sure these tools are installed on your computer if you run locally:

- **Node.js** (stable version) — download from https://nodejs.org/
- **npm** — comes with Node.js
- **MongoDB** — download from https://www.mongodb.com/try/download/compass

## Project Structure

The project has two main parts:
If you run locally:

- `/backend` — the server (Node.js + Express + MongoDB)
- `/frontend ` — the client (React + Vite)

If you run with CodeSpaces, just change the folder **backend** to **server**, and **frontend** to **client**

- `/server` — the server (Node.js + Express + MongoDB)
- `/client` — the client (React + Vite)

## Step 1: Install All Dependencies

Open a terminal in the project root folder and run:

```bash
npm run install-all
```

This installs the packages for the root, the server, and the client. It may take 1 to 2 minutes.

## Step 2: Check the Database (MongoDB)

If you can start mongoDb Compass, it is working.

> If you already have MongoDB installed on your computer, you can skip this step. Just make sure it runs on port `27017`.

## Step 3: Check the Config Files

### Server config: `backend/config.env` if you run locally

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskparty_group8_db
NODE_ENV=development
```

If you run with CodeSpaces

```env
PORT=5000
MONGO_URI=mongodb://mongo:27017/taskparty_group8_db
NODE_ENV=development
```

### Server secrets: Create a new file `backend/.env` if you run locally

```env
JWT_SECRET=tp_group8_secret_jwt
BCRYPT_SALT_ROUNDS=10
JWT_EXPIRES_IN=30d
CLIENT_URL=http://localhost:3000
```

If you run with CodeSpaces, change CLIENT_URL to URL from CodeSpaces

```env
JWT_SECRET=tp_group8_secret_jwt
BCRYPT_SALT_ROUNDS=10
JWT_EXPIRES_IN=30d
CLIENT_URL=https://glowing-space-bassoon-ggqxg5wjj52pxv-3000.app.github.dev
```

- `JWT_SECRET` — a secret key for login tokens.
- `CLIENT_URL` — the frontend address (must match the client port).

If you change `CLIENT_URL`, also update the value in `client/.env`.

### Client config: `frontend/.env` , if you run locally

```env
VITE_API_URL=http://localhost:5000
```

If you run with CodeSpaces

```env
VITE_API_URL=VITE_API_URL=https://glowing-space-bassoon-ggqxg5wjj52pxv-5000.app.github.dev
```

## Step 4: Add Sample Data

The server has a seed script that adds sample data to the database. Run it once after MongoDB is running:

```bash
cd backend
npm run seed
cd ..
```

## Step 5: Run the Website

To run the frontend and backend together, run this in the project root:

```bash
npm run dev
```

You will see two things start:

- The **backend** runs on `https://glowing-space-bassoon-ggqxg5wjj52pxv-5000.app.github.dev`
- The **frontend** runs on `https://glowing-space-bassoon-ggqxg5wjj52pxv-3000.app.github.dev`

### Run Them Separately

If you want to run only one part, open two terminals:

**Terminal 1 — backend:**

```bash
npm run server
```

**Terminal 2 — frontend:**

```bash
npm run client
```

## Step 6: Open the Website

Open your browser and go to:

```
https://glowing-space-bassoon-ggqxg5wjj52pxv-3000.app.github.dev
```

## Build for Production

To build the frontend for production:

```bash
npm run build
```
