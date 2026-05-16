# 🌐 Personal Portfolio Website

A full-stack personal portfolio built with the **MERN Stack** — showcasing projects, skills, and a contact form, with a secure admin dashboard for content management.

## 🚀 Live Demo

| Service | URL |
|---------|-----|
| **Frontend** | [personal-portfolio-f1bp.vercel.app](https://personal-portfolio-f1bp.vercel.app) |
| **Backend API** | [personal-portfoliopersonal-portfolio.onrender.com/api](https://personal-portfoliopersonal-portfolio.onrender.com/api) |
| **Admin Panel** | [personal-portfolio-f1bp.vercel.app/admin](https://personal-portfolio-f1bp.vercel.app/admin) |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (Vite) |
| Backend | Node.js + Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT (jsonwebtoken) |
| Styling | Vanilla CSS (Dark Theme + Glassmorphism) |
| Deployment | Vercel (Frontend) + Render (Backend) + MongoDB Atlas |

## ✨ Features

- **Hero Section** — Typewriter role animation, code window visual, animated particles
- **About Section** — Personal bio, stats, education details
- **Skills Section** — Categorized skill cards with icon picker (Languages, Frameworks, Databases, Tools)
- **Projects Section** — Filterable project cards with images, tech badges, and live/GitHub links
- **Contact Section** — Contact form with message storage + email/location display
- **Admin Panel** — Full CRUD dashboard at `/admin` for managing projects, skills, and messages
- **Responsive Design** — Mobile-first, works on all screen sizes
- **Glassmorphism UI** — Premium dark theme with frosted glass effects and micro-animations

## 📁 Project Structure

```
PersonalPortfolio/
├── portfolioBackend/          # Express.js API server
│   ├── apis/                  # Route handlers (project, skill, admin, contact)
│   ├── models/                # Mongoose schemas
│   ├── middlewares/           # JWT verification middleware
│   ├── server.js              # Entry point
│   ├── seedData.js            # Database seeder
│   └── .env                   # Environment variables (not in repo)
│
├── portfolioFrontend/         # React + Vite client
│   └── src/
│       ├── components/        # UI components (Hero, About, Skills, Projects, Contact, Footer)
│       │   └── admin/         # Admin dashboard components
│       ├── context/           # Auth context (JWT session management)
│       └── services/          # API service layer (Axios)
│
└── README.md
```

## 🏁 Getting Started (Local Development)

### Prerequisites
- Node.js (v18+)
- MongoDB (local or [Atlas](https://cloud.mongodb.com))

### 1. Clone the Repository

```bash
git clone https://github.com/puish-46/Personal-Portfolio.git
cd Personal-Portfolio
```

### 2. Backend Setup

```bash
cd portfolioBackend
npm install
```

Create a `.env` file:
```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/portfolioDB
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:5173
```

Seed the database:
```bash
npm run seed
```

Start the server:
```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd portfolioFrontend
npm install
npm run dev
```

The app will be running at `http://localhost:5173`

### 4. Admin Access

Navigate to `http://localhost:5173/admin`

Default credentials (after seeding):
- **Username:** `admin`
- **Password:** `admin123`

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/projects` | Public | Get all projects |
| GET | `/api/projects/featured` | Public | Get featured projects |
| POST | `/api/projects` | Admin | Create project |
| PUT | `/api/projects/:id` | Admin | Update project |
| DELETE | `/api/projects/:id` | Admin | Delete project |
| GET | `/api/skills` | Public | Get all skills |
| POST | `/api/skills` | Admin | Create skill |
| PUT | `/api/skills/:id` | Admin | Update skill |
| DELETE | `/api/skills/:id` | Admin | Delete skill |
| POST | `/api/admin/login` | Public | Admin login |
| GET | `/api/admin/verify` | Admin | Verify JWT token |
| POST | `/api/contact` | Public | Send message |
| GET | `/api/contact` | Admin | Get all messages |
| DELETE | `/api/contact/:id` | Admin | Delete message |
| GET | `/api/health` | Public | Health check |

## 🌍 Deployment

| Platform | Purpose |
|----------|---------|
| **Vercel** | Frontend hosting (auto-deploys from GitHub) |
| **Render** | Backend API hosting (Web Service) |
| **MongoDB Atlas** | Cloud database (M0 free tier) |

### Environment Variables

**Backend (Render):**
```
MONGODB_URI=mongodb+srv://...your-atlas-connection-string.../portfolioDB
JWT_SECRET=your_secret_key
FRONTEND_URL=https://your-frontend.vercel.app
```

**Frontend (Vercel):**
```
VITE_API_URL=https://your-backend.onrender.com/api
```

## 👤 Author

**Puish Choudhary**
- GitHub: [@puish-46](https://github.com/puish-46)
- LinkedIn: [Puish Choudhary](https://www.linkedin.com/in/puish-choudhary-05335a399/)
- Email: puishchoudhary@gmail.com
