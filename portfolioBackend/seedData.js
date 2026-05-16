import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { ProjectModel } from './models/projectModel.js';
import { SkillModel } from './models/skillModel.js';
import { AdminModel } from './models/adminModel.js';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB for seeding');

        // Clear existing data
        await ProjectModel.deleteMany({});
        await SkillModel.deleteMany({});
        await AdminModel.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // ===== SEED ADMIN =====
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);
        await AdminModel.create({
            username: 'admin',
            password: hashedPassword,
            email: 'admin@portfolio.com'
        });
        console.log('👤 Admin created (username: admin, password: admin123)');

        // ===== SEED PROJECTS =====
        const projects = [
            {
                title: 'E-Commerce Platform',
                description: 'A full-stack e-commerce application with user authentication, product catalog, shopping cart, and payment integration.',
                longDescription: 'Built a comprehensive e-commerce platform featuring user registration and login, product browsing with search and filters, shopping cart management, and secure checkout process. Implemented responsive design for optimal mobile experience.',
                techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe API'],
                imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600',
                liveUrl: '#',
                githubUrl: '#',
                category: 'fullstack',
                featured: true,
                order: 1
            },
            {
                title: 'Task Management Dashboard',
                description: 'A Kanban-style task management app with drag-and-drop functionality, real-time updates, and team collaboration features.',
                longDescription: 'Developed an intuitive task management dashboard inspired by Trello. Features include creating boards, lists, and cards with drag-and-drop reordering. Supports team collaboration with real-time updates using WebSockets.',
                techStack: ['React.js', 'Redux', 'Node.js', 'Socket.io', 'PostgreSQL'],
                imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600',
                liveUrl: '#',
                githubUrl: '#',
                category: 'fullstack',
                featured: true,
                order: 2
            },
            {
                title: 'Weather Forecast App',
                description: 'A beautiful weather application with animated backgrounds, 7-day forecasts, and location-based weather data.',
                longDescription: 'Created a visually stunning weather app that displays current conditions, hourly and 7-day forecasts. Features dynamic backgrounds that change based on weather conditions and time of day. Uses OpenWeatherMap API for data.',
                techStack: ['JavaScript', 'HTML5', 'CSS3', 'OpenWeather API'],
                imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600',
                liveUrl: '#',
                githubUrl: '#',
                category: 'frontend',
                featured: true,
                order: 3
            },
            {
                title: 'Blog Platform API',
                description: 'A RESTful API for a blogging platform with authentication, CRUD operations, comments, and role-based access control.',
                longDescription: 'Designed and built a robust REST API for a blogging platform. Implements JWT authentication, role-based access control (Admin, Author, Reader), article CRUD with soft delete, commenting system, and comprehensive error handling.',
                techStack: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Mongoose'],
                imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600',
                liveUrl: '#',
                githubUrl: '#',
                category: 'backend',
                featured: false,
                order: 4
            },
            {
                title: 'Real-Time Chat Application',
                description: 'A modern chat application with private messaging, group chats, file sharing, and online status indicators.',
                longDescription: 'Built a real-time chat application using WebSocket technology. Features include private messaging, group chat rooms, file and image sharing, typing indicators, read receipts, and online/offline status tracking.',
                techStack: ['React.js', 'Socket.io', 'Node.js', 'MongoDB', 'Cloudinary'],
                imageUrl: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600',
                liveUrl: '#',
                githubUrl: '#',
                category: 'fullstack',
                featured: false,
                order: 5
            },
            {
                title: 'Portfolio Website',
                description: 'This very portfolio website — a full-stack application showcasing projects and skills with an admin dashboard.',
                longDescription: 'Designed and developed this personal portfolio website as a full-stack application. Features a stunning dark theme with glassmorphism effects, smooth animations, and a complete admin panel for content management.',
                techStack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB'],
                imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600',
                liveUrl: '#',
                githubUrl: '#',
                category: 'fullstack',
                featured: true,
                order: 6
            }
        ];
        await ProjectModel.insertMany(projects);
        console.log(`📦 ${projects.length} projects seeded`);

        // ===== SEED SKILLS =====
        const skills = [
            { name: 'JavaScript', category: 'language', proficiency: 90, iconClass: 'fab fa-js-square', order: 1 },
            { name: 'Python', category: 'language', proficiency: 75, iconClass: 'fab fa-python', order: 2 },
            { name: 'HTML5', category: 'language', proficiency: 95, iconClass: 'fab fa-html5', order: 3 },
            { name: 'CSS3', category: 'language', proficiency: 90, iconClass: 'fab fa-css3-alt', order: 4 },
            { name: 'Java', category: 'language', proficiency: 70, iconClass: 'fab fa-java', order: 5 },
            { name: 'React.js', category: 'framework', proficiency: 85, iconClass: 'fab fa-react', order: 1 },
            { name: 'Node.js', category: 'framework', proficiency: 85, iconClass: 'fab fa-node-js', order: 2 },
            { name: 'Express.js', category: 'framework', proficiency: 80, iconClass: 'fas fa-server', order: 3 },
            { name: 'Bootstrap', category: 'framework', proficiency: 80, iconClass: 'fab fa-bootstrap', order: 4 },
            { name: 'Tailwind CSS', category: 'framework', proficiency: 75, iconClass: 'fas fa-wind', order: 5 },
            { name: 'MongoDB', category: 'database', proficiency: 85, iconClass: 'fas fa-database', order: 1 },
            { name: 'MySQL', category: 'database', proficiency: 70, iconClass: 'fas fa-database', order: 2 },
            { name: 'PostgreSQL', category: 'database', proficiency: 65, iconClass: 'fas fa-database', order: 3 },
            { name: 'Git & GitHub', category: 'tool', proficiency: 85, iconClass: 'fab fa-git-alt', order: 1 },
            { name: 'VS Code', category: 'tool', proficiency: 90, iconClass: 'fas fa-code', order: 2 },
            { name: 'REST Client', category: 'tool', proficiency: 80, iconClass: 'fas fa-plug', order: 3 },
            { name: 'Docker', category: 'tool', proficiency: 55, iconClass: 'fab fa-docker', order: 4 }
        ];
        await SkillModel.insertMany(skills);
        console.log(`🛠️  ${skills.length} skills seeded`);

        console.log('\n🎉 Database seeded successfully!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Admin Login: username=admin, password=admin123');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding error:', err.message);
        process.exit(1);
    }
};

seedData();
