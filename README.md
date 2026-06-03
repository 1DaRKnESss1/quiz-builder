# Quiz Builder

A full-stack quiz creation platform built with NestJS and Next.js.

## Tech Stack

- **Backend**: NestJS + TypeScript + Prisma + SQLite
- **Frontend**: Next.js 16 + TypeScript + CSS Modules + React Hook Form + Zod

## Project Structure

```
quiz-builder/
├── backend/    # NestJS REST API
└── frontend/   # Next.js application
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

---

### 1. Set up the Backend

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create the `.env` file (copy from example):

```bash
cp .env.example .env
```

The default `.env` values work out of the box:

```
DATABASE_URL="file:./dev.db"
PORT=3001
```

Generate the Prisma client and run migrations:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

Optionally seed the database with a sample quiz:

```bash
npx prisma db seed
```

Start the development server:

```bash
npm run start:dev
```

The API will be available at **http://localhost:3001**.

---

### 2. Set up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will be available at **http://localhost:3000**.

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/quizzes` | Create a new quiz |
| `GET` | `/quizzes` | List all quizzes |
| `GET` | `/quizzes/:id` | Get quiz details |
| `DELETE` | `/quizzes/:id` | Delete a quiz |

### Create Quiz — request body example

```json
{
  "title": "General Knowledge",
  "questions": [
    {
      "type": "boolean",
      "text": "Is the Earth flat?"
    },
    {
      "type": "input",
      "text": "What is the capital of France?"
    },
    {
      "type": "checkbox",
      "text": "Which are primary colors?",
      "options": ["Red", "Green", "Blue", "Yellow"],
      "correct": ["Red", "Blue", "Yellow"]
    }
  ]
}
```

## Pages

| Route | Description |
|-------|-------------|
| `/quizzes` | List of all quizzes with delete |
| `/quizzes/:id` | Quiz detail view (read-only) |
| `/create` | Quiz creation form |

## Supported Question Types

- **True / False** — radio choice between True and False
- **Short Answer** — free text input
- **Multiple Choice** — multiple options, one or more correct answers marked

## Creating a Sample Quiz via UI

1. Open **http://localhost:3000/create**
2. Enter a title, e.g. `"JavaScript Basics"`
3. Add questions:
   - Q1: type **True / False** — `"JavaScript is a compiled language?"`
   - Q2: type **Short Answer** — `"What keyword declares a constant?"`
   - Q3: type **Multiple Choice** — `"Which are JavaScript data types?"` with options `String`, `Integer`, `Boolean`, `Float` — mark `String` and `Boolean` as correct
4. Click **Create Quiz**

## Linting & Formatting

Backend:

```bash
cd backend
npm run lint
npm run format
```

Frontend:

```bash
cd frontend
npm run lint
```
