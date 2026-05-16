# Personal Portfolio Website

A full-stack personal portfolio website to showcase projects, skills, and contact information.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (Vite) |
| Backend | Node.js + Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT (jsonwebtoken) |
| Styling | Vanilla CSS (Dark Theme + Glassmorphism) |

## Features

- **Hero Section** — Typewriter effect, animated background, code window visual
- **About Section** — Personal bio, stats, and details
- **Skills Section** — Categorized skills with progress bars, fetched from API
- **Projects Section** — Filterable project cards with images, tech badges, and links
- **Contact Section** — Contact form with message storage + email display
- **Admin Panel** — Full CRUD for projects, skills, and messages at `/admin`
- **Responsive Design** — Mobile-first, works on all screen sizes
- **Glassmorphism UI** — Premium dark theme with frosted glass effects

## Project Structure

```
PersonalPortfolio/
├── portfolioBackend/        # Express.js API server
│   ├── models/              # Mongoose schemas
│   ├── apis/                # Route handlers
│   ├── middlewares/          # JWT verification
│   ├── server.js            # Entry point
│   └── seedData.js          # Database seeder
│
├── portfolioFrontend/       # React + Vite
│   └── src/
│       ├── components/      # UI components
│       ├── context/         # Auth context
│       └── services/        # API service layer
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd portfolioBackend
npm install
```

Create a `.env` file:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/portfolioDB
JWT_SECRET=your_secret_key_here
```

Seed the database:
```bash
npm run seed
```

Start the server:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd portfolioFrontend
npm install
npm run dev
```

The app will be running at `http://localhost:5173`

### 3. Admin Access

Navigate to `http://localhost:5173/admin`

Default credentials (after seeding):
- **Username:** admin
- **Password:** admin123

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/projects | Public | Get all projects |
| GET | /api/projects/featured | Public | Get featured projects |
| POST | /api/projects | Admin | Create project |
| PUT | /api/projects/:id | Admin | Update project |
| DELETE | /api/projects/:id | Admin | Delete project |
| GET | /api/skills | Public | Get all skills |
| POST | /api/skills | Admin | Create skill |
| DELETE | /api/skills/:id | Admin | Delete skill |
| POST | /api/admin/login | Public | Admin login |
| POST | /api/contact | Public | Send message |
| GET | /api/contact | Admin | Get all messages |
