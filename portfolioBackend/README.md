# Portfolio Backend — API Server

RESTful API server for the Personal Portfolio website, handling projects, skills, contact messages, and admin authentication.

## 🚀 Live API

**Base URL:** [https://personal-portfoliopersonal-portfolio.onrender.com/api](https://personal-portfoliopersonal-portfolio.onrender.com/api)

**Health Check:** [/api/health](https://personal-portfoliopersonal-portfolio.onrender.com/api/health)

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Authentication:** JWT (jsonwebtoken) + bcryptjs
- **Middleware:** CORS, JSON body parser
- **Deployment:** Render (Web Service)

## 📁 Project Structure

```
portfolioBackend/
├── apis/
│   ├── projectApi.js      # CRUD routes for projects
│   ├── skillApi.js        # CRUD routes for skills
│   ├── adminApi.js        # Login, register, verify routes
│   └── contactApi.js      # Contact form messages
├── models/
│   ├── projectModel.js    # Project schema
│   ├── skillModel.js      # Skill schema
│   ├── adminModel.js      # Admin user schema
│   └── messageModel.js    # Contact message schema
├── middlewares/
│   └── verifyToken.js     # JWT authentication middleware
├── server.js              # Express app entry point
├── seedData.js            # Database seeder script
├── package.json
└── .env                   # Environment config (not in repo)
```

## 🏁 Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root:

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/portfolioDB
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:5173
```

### Seed the Database

```bash
npm run seed
```

This creates:
- 6 sample projects
- 17 skills (JavaScript, React, Node.js, Tailwind CSS, MongoDB, etc.)
- 1 admin user (`admin` / `admin123`)

### Start the Server

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

Server runs at `http://localhost:4000`

## 📡 API Endpoints

### Projects
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/projects` | — | Get all projects |
| GET | `/api/projects/featured` | — | Get featured projects |
| GET | `/api/projects/:id` | — | Get single project |
| POST | `/api/projects` | JWT | Create project |
| PUT | `/api/projects/:id` | JWT | Update project |
| DELETE | `/api/projects/:id` | JWT | Delete project |

### Skills
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/skills` | — | Get all skills |
| POST | `/api/skills` | JWT | Create skill |
| PUT | `/api/skills/:id` | JWT | Update skill |
| DELETE | `/api/skills/:id` | JWT | Delete skill |

### Admin
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/admin/login` | — | Login (returns JWT) |
| POST | `/api/admin/register` | — | Register new admin |
| GET | `/api/admin/verify` | JWT | Verify token validity |

### Contact
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/contact` | — | Submit contact message |
| GET | `/api/contact` | JWT | Get all messages |
| PATCH | `/api/contact/:id` | JWT | Mark message as read |
| DELETE | `/api/contact/:id` | JWT | Delete message |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | API health check |

## 🌍 Deployment (Render)

| Setting | Value |
|---------|-------|
| **Root Directory** | `portfolioBackend` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

**Required Environment Variables on Render:**
```
MONGODB_URI=mongodb+srv://...atlas-connection-string.../portfolioDB
JWT_SECRET=your_production_secret
FRONTEND_URL=https://personal-portfolio-f1bp.vercel.app
```
