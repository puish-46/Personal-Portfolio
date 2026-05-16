# Portfolio Frontend — React Client

Modern, responsive portfolio frontend built with React and Vite, featuring a premium dark theme with glassmorphism effects and smooth animations.

## 🚀 Live Site

**URL:** [https://personal-portfolio-f1bp.vercel.app](https://personal-portfolio-f1bp.vercel.app)

**Admin Panel:** [https://personal-portfolio-f1bp.vercel.app/admin](https://personal-portfolio-f1bp.vercel.app/admin)

## 🛠️ Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Icons:** Font Awesome 6
- **Fonts:** Inter, Outfit, JetBrains Mono (Google Fonts)
- **Styling:** Vanilla CSS (custom design system)
- **Deployment:** Vercel

## ✨ Features

### Public Pages
- **Hero** — Animated typewriter roles, code window, particle background, social links
- **About** — Bio, location, education, professional stats
- **Skills** — Category filters (Languages, Frameworks, Databases, Tools), icon cards loaded from API
- **Projects** — Filterable grid with project cards, tech badges, live/GitHub links
- **Contact** — Form with validation, email/location/availability info
- **Footer** — Social links, navigation, copyright

### Admin Dashboard (`/admin`)
- **Login** — JWT-based authentication
- **Projects Tab** — Add, edit, delete projects with form modal
- **Skills Tab** — Add skills with icon picker, delete skills
- **Messages Tab** — View and delete contact form submissions

## 📁 Project Structure

```
portfolioFrontend/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── Hero.jsx / Hero.css
│   │   ├── About.jsx / About.css
│   │   ├── Skills.jsx / Skills.css
│   │   ├── Projects.jsx / Projects.css
│   │   ├── ProjectCard.jsx / ProjectCard.css
│   │   ├── Contact.jsx / Contact.css
│   │   ├── Navbar.jsx / Navbar.css
│   │   ├── Footer.jsx / Footer.css
│   │   └── admin/
│   │       ├── AdminLogin.jsx
│   │       ├── AdminDashboard.jsx
│   │       ├── ProjectForm.jsx
│   │       ├── SkillForm.jsx
│   │       └── Admin.css
│   ├── context/
│   │   └── AuthContext.jsx      # JWT auth state management
│   ├── services/
│   │   └── api.js               # Axios API client
│   ├── App.jsx                  # Routes and layout
│   ├── App.css                  # Global component styles
│   ├── index.css                # Design system (CSS variables, utilities)
│   └── main.jsx                 # React entry point
├── index.html                   # HTML template with meta tags
├── package.json
└── vite.config.js
```

## 🏁 Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Variables (Optional)

Create a `.env` file to point to a custom backend:

```env
VITE_API_URL=http://localhost:4000/api
```

> If not set, defaults to `http://localhost:4000/api`

### Start Development Server

```bash
npm run dev
```

App runs at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output goes to `dist/` folder.

## 🎨 Design System

The app uses a custom CSS design system defined in `index.css`:

- **Colors:** HSL-based dark palette with accent gradients
- **Typography:** Inter (body), Outfit (headings), JetBrains Mono (code)
- **Effects:** Glassmorphism cards, gradient borders, glow shadows
- **Animations:** Fade-in, slide-up, pulse, typewriter
- **Responsive:** Mobile-first breakpoints at 768px and 480px

## 🌍 Deployment (Vercel)

| Setting | Value |
|---------|-------|
| **Root Directory** | `portfolioFrontend` |
| **Framework Preset** | Vite |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

**Required Environment Variable on Vercel:**
```
VITE_API_URL=https://personal-portfoliopersonal-portfolio.onrender.com/api
```
