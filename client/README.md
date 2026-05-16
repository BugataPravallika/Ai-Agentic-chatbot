# 🎓 EduReach Platform - Your Gateway to Smarter Education Decisions

<div align="center">

![EduReach](https://img.shields.io/badge/EduReach-Education%20Platform-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite)

**A Modern Educational Platform Built with React, TypeScript, and Vite**

[🌐 Live Demo](#) • [📖 Documentation](#) • [🐛 Report Bug](#) • [✨ Request Feature](#)

---

</div>

## 📋 Table of Contents

- [🏫 About the Project](#-about-the-project)
- [✨ Key Features](#-key-features)
- [🛠 Tech Stack](#-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🎓 Campus Highlights](#-campus-highlights)
- [📊 Key Statistics](#-key-statistics)
- [🚀 Getting Started](#-getting-started)
- [📦 Installation](#-installation)
- [🏃 Running the Project](#-running-the-project)
- [🤝 Contributing](#-contributing)
- [📧 Contact](#-contact)

---

## 🏫 About the Project

**EduReach** is a comprehensive educational platform dedicated to showcasing premier engineering and technology programs. Established in **2005** and located in Hyderabad, Telangana, our institution provides world-class education with a focus on practical learning, industry partnerships, and student placement.

The platform serves as a digital gateway connecting prospective students, current learners, and recruiters through an interactive and informative website featuring:

- 🎯 Interactive course browsing
- 👨‍🏫 Meet our expert mentors
- 🏢 Campus facility showcase
- 📈 Real-time placement statistics
- 🔐 Secure authentication system
- 📱 Mobile-responsive design

---

## ✨ Key Features

### 🎯 Core Functionality

<table>
<tr>
<td width="50%">

✅ **Interactive Landing Page**
- Dynamic hero section
- Smooth scrolling navigation
- Responsive design

✅ **Course Catalog**
- B.Tech Programs (6 specializations)
- M.Tech Programs (3 specializations)
- MBA Program with specializations

✅ **Faculty Showcase**
- Meet 150+ experienced professors
- Expert profiles and credentials
- Research highlights

</td>
<td width="50%">

✅ **Campus Gallery**
- Virtual tour of facilities
- Event photos and videos
- Student life snapshots

✅ **Placement Portal**
- 92% placement rate
- ₹42 LPA highest package
- 150+ recruiting companies
- 850+ total job offers

✅ **User System**
- Secure signup and login
- Student profiles
- Counselor booking system

</td>
</tr>
</table>

### 🎨 User Experience

- ✅ **Responsive Design** - Seamless experience on all devices
- ✅ **Modern UI** - Clean, intuitive interface with smooth animations
- ✅ **Interactive Elements** - Modals, popups, and dynamic forms
- ✅ **Accessibility** - WCAG compliant components
- ✅ **Performance** - Lightning-fast load times with Vite

---

## 🛠 Tech Stack

### Frontend Architecture

```
┌─────────────────────────────────┐
│     React 19 + TypeScript       │
├─────────────────────────────────┤
│  Context API  │  React Hooks    │
├─────────────────────────────────┤
│       Vite Dev Server + HMR     │
├─────────────────────────────────┤
│  CSS3  │  Responsive Design     │
└─────────────────────────────────┘
```

### Technologies

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **UI Framework** | React 19 | Component-based UI |
| **Language** | TypeScript | Type-safe development |
| **Build Tool** | Vite | Fast dev server & builds |
| **State Management** | Context API | Global auth state |
| **Styling** | CSS3 | Modern responsive design |
| **API Communication** | Axios | HTTP client |
| **Code Quality** | ESLint | Linting & formatting |

---

## 📁 Project Structure

```
edureach-platform/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── components/              # ⚛️ Reusable Components
│   │   │   ├── Navbar.tsx                   # Top navigation
│   │   │   ├── HeroSection.tsx              # Landing hero
│   │   │   ├── AboutSection.tsx             # About college
│   │   │   ├── CoursesSection.tsx           # Program listings
│   │   │   ├── MentorsSection.tsx           # Faculty showcase
│   │   │   ├── HiringStatsSection.tsx       # Placement data
│   │   │   ├── EventsGallery.tsx            # Campus events
│   │   │   ├── StudentLifeSection.tsx       # Campus life
│   │   │   ├── AchievementsSection.tsx      # Achievements
│   │   │   ├── QuotesSection.tsx            # Testimonials
│   │   │   ├── CounselorCTA.tsx             # Call to action
│   │   │   ├── SignupPopup.tsx              # Signup modal
│   │   │   ├── CallPopup.tsx                # Counselor booking
│   │   │   └── Footer.tsx                   # Footer
│   │   ├── pages/                  # 📄 Page Components
│   │   │   ├── HomePage.tsx               # Main landing page
│   │   │   ├── LoginPage.tsx              # User login
│   │   │   └── SignupPage.tsx             # User signup
│   │   ├── context/                # 🔄 State Management
│   │   │   └── AuthContext.tsx            # Auth state & functions
│   │   ├── services/               # 🌐 API Services
│   │   │   ├── api.ts                    # API client setup
│   │   │   └── auth.service.ts           # Auth API calls
│   │   ├── data/                   # 📊 Content & Config
│   │   │   └── content.ts                # Site content, images, config
│   │   ├── assets/                 # 🖼️ Static Assets
│   │   │   ├── hero.png                 # Hero section image
│   │   │   ├── react.svg                # React logo
│   │   │   └── vite.svg                 # Vite logo
│   │   ├── App.tsx                 # 🎯 Root component
│   │   ├── App.css                 # App styling
│   │   ├── index.css               # Global styles
│   │   └── main.tsx                # Entry point
│   ├── public/                     # 🌐 Public Assets
│   │   ├── favicon.svg             # Site favicon
│   │   └── icons.svg               # Icon sprite sheet
│   ├── package.json                # 📦 Dependencies
│   ├── tsconfig.json               # 🔧 TypeScript config
│   ├── tsconfig.app.json           # App TypeScript rules
│   ├── tsconfig.node.json          # Node TypeScript rules
│   ├── vite.config.ts              # ⚙️ Vite configuration
│   ├── eslint.config.js            # 🔍 ESLint rules
│   └── index.html                  # HTML template
│
└── server/                         # Node.js Backend
    ├── src/
    │   ├── app.ts                  # Express app setup
    │   ├── server.ts               # Server entry point
    │   ├── config/
    │   │   └── database.config.ts   # Database configuration
    │   ├── controllers/
    │   │   └── auth.controller.ts   # Auth logic
    │   ├── middleware/
    │   │   ├── auth.middleware.ts   # Auth verification
    │   │   └── error-handler.middleware.ts
    │   ├── models/
    │   │   └── user.model.ts        # User schema
    │   ├── routes/
    │   │   └── auth.routes.ts       # Auth endpoints
    │   ├── services/
    │   ├── utils/
    │   │   ├── jwt.util.ts          # JWT utilities
    │   │   └── password.util.ts     # Password hashing
    │   └── knowledge-base/
    ├── package.json
    └── tsconfig.json
```

---

## 🎓 Campus Highlights

### 📊 By the Numbers

<table align="center">
<tr>
<td align="center" width="25%">
<h3>150+</h3>
<p>Experienced Professors</p>
</td>
<td align="center" width="25%">
<h3>15:1</h3>
<p>Student-Faculty Ratio</p>
</td>
<td align="center" width="25%">
<h3>Top 50</h3>
<p>In Telangana</p>
</td>
<td align="center" width="25%">
<h3>10,000+</h3>
<p>Alumni Worldwide</p>
</td>
</tr>
</table>

### 🏆 Placement Excellence

| Metric | Value |
|--------|-------|
| 🎯 **Placement Rate** | **92%** |
| 💰 **Highest Package** | **₹42 LPA** |
| 🏢 **Companies Visiting** | **150+** |
| 📨 **Total Offers** | **850+** |
| 📍 **Campus Size** | **25 acres** |

---

## 📊 Key Statistics

### Academic Programs Overview

#### 🖥️ B.Tech Programs (6 Specializations)

| Program | Seats | Average Package |
|---------|-------|-----------------|
| **Computer Science & Engineering** | 180 | ₹10.2 LPA |
| **AI & Data Science** | 60 | ₹11.5 LPA ⭐ |
| **Information Technology** | 120 | ₹8.8 LPA |
| **Electronics & Communication** | 120 | ₹7.2 LPA |
| **Mechanical Engineering** | 60 | ₹5.5 LPA |
| **Civil Engineering** | 60 | ₹5.0 LPA |

#### 📚 M.Tech Programs

| Program | Seats |
|---------|-------|
| **Computer Science** | 30 |
| **VLSI Design** | 18 |
| **Structural Engineering** | 18 |

#### 💼 MBA Program

| Program | Seats | Average Package |
|---------|-------|-----------------|
| **MBA** (Finance, Marketing, HR, IT) | 60 | ₹8.0 LPA |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your system:

- **Node.js** (v18.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v9.0.0 or higher) or **yarn**
- **Git** for version control

Verify your installations:

```bash
node --version    # v18.x.x or higher
npm --version     # v9.x.x or higher
git --version     # Any recent version
```

### Environment Configuration

Create a `.env` file in the `client` directory:

```env
# API Configuration
VITE_API_URL=http://localhost:3000/api

# App Configuration
VITE_APP_NAME=EduReach
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_NOTIFICATIONS=true
```

---

## 📦 Installation

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/edureach-platform.git

# Navigate to project directory
cd edureach-platform

# Navigate to client folder
cd client
```

### Step 2: Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install

# Or using pnpm
pnpm install
```

### Step 3: Verify Installation

```bash
# Check installed packages
npm list

# Verify key dependencies
npm list react typescript vite
```

### Step 4: Verify Project Structure

```bash
# Check if all important files exist
ls -la src/
ls -la public/
cat package.json
```

---

## 🏃 Running the Project

### Start Development Server

```bash
npm run dev
```

**Output:**
```
VITE v5.0.0  ready in 250 ms

➜  Local:   http://localhost:5173/
➜  Press h + enter to show help
```

Visit `http://localhost:5173` in your browser to see the application.

### Build for Production

```bash
# Create optimized production build
npm run build
```

**Output files created in `dist/` directory**

### Preview Production Build

```bash
# Preview the production build locally
npm run preview
```

Visit `http://localhost:4173` to preview the production build.

### Run Linting

```bash
# Check code quality with ESLint
npm run lint
```

---

## 📚 Usage Examples

### Authentication Flow

```typescript
// Login
const { login } = useAuth();
await login(email, password);

// Signup
const { signup } = useAuth();
await signup(userData);

// Logout
const { logout } = useAuth();
logout();
```

### Fetching Data

```typescript
import { api } from './services/api';

// Get courses
const courses = await api.get('/courses');

// Get mentors
const mentors = await api.get('/mentors');

// Book counselor call
await api.post('/counselor-call', { date, time });
```

---

## 🔒 Security Features

- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Password Hashing** - Bcrypt password encryption
- ✅ **Protected Routes** - Auth middleware protection
- ✅ **HTTPS Ready** - SSL/TLS support
- ✅ **CORS Enabled** - Cross-origin request handling
- ✅ **Input Validation** - Server-side validation

---

## 🤝 Contributing

We love contributions! Here's how you can help:

### Fork the Repository

```bash
# Click the Fork button on GitHub
```

### Create a Feature Branch

```bash
git checkout -b feature/AmazingFeature
```

### Make Your Changes

```bash
# Edit files and implement your feature
```

### Commit Your Changes

```bash
git add .
git commit -m "Add AmazingFeature"
```

### Push to Your Fork

```bash
git push origin feature/AmazingFeature
```

### Open a Pull Request

Go to GitHub and create a pull request with:
- Clear title
- Detailed description
- Screenshots if applicable
- Reference to related issues

### Code Style Guidelines

- Use TypeScript for all new code
- Follow existing code patterns
- Add comments for complex logic
- Write meaningful commit messages
- Keep components focused and reusable

---

## 📧 Contact & Support

### 🏢 College Information

| Contact | Details |
|---------|---------|
| 📧 **Email** | info@edureach.com |
| 📱 **Phone** | +91-XXXX-XXXX-XXXX |
| 🌐 **Website** | [www.edureach.com](https://www.edureach.com) |
| 📍 **Address** | Hyderabad, Telangana, India |

### 🤝 Connect With Us

- 🐦 **Twitter**: [@EduReach](https://twitter.com)
- 💼 **LinkedIn**: [EduReach College](https://linkedin.com)
- 📸 **Instagram**: [@EduReach](https://instagram.com)
- 👥 **Facebook**: [EduReach Official](https://facebook.com)

### 💬 Need Help?

- 📖 Check our [Documentation](#)
- 🐛 [Report a Bug](https://github.com/yourusername/edureach-platform/issues)
- ✨ [Request a Feature](https://github.com/yourusername/edureach-platform/issues)
- 💌 [Send us an Email](mailto:support@edureach.com)

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2024 EduReach College

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

See the [LICENSE](LICENSE) file for complete details.

---

## 🙏 Acknowledgments

- ❤️ **React.js Community** - Amazing framework and ecosystem
- ⚡ **Vite Team** - Lightning-fast build tool
- 🎨 **TypeScript Team** - Type safety and developer experience
- 👥 **Our Contributors** - Making this project amazing
- 🎓 **EduReach Faculty** - Expert knowledge and guidance
- 🌍 **Our Alumni** - Success stories and inspiration

---

## 📈 Project Stats

![GitHub stars](https://img.shields.io/badge/stars-⭐⭐⭐⭐⭐-blue?style=flat)
![GitHub forks](https://img.shields.io/badge/forks-100+-blue?style=flat)
![GitHub issues](https://img.shields.io/badge/issues-10+-red?style=flat)
![GitHub PRs](https://img.shields.io/badge/PRs%20welcome-yes-brightgreen?style=flat)

---

<div align="center">

### 🌟 If you found this helpful, please consider giving us a star!

**Made with ❤️ by the EduReach Team**

[⬆ Back to Top](#-edureachplatform---your-gateway-to-smarter-education-decisions)

---

**Last Updated**: May 2024 | **Version**: 1.0.0

</div>