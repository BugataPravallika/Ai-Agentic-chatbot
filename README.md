# 🎓 EduReach Platform

> **Your Gateway to Smarter Education Decisions** — Est. 2005

**Repository:** [github.com/BugataPravallika/Ai-Agentic-chatbot](https://github.com/BugataPravallika/Ai-Agentic-chatbot)

<div align="center">

![EduReach Banner](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014920/campus_lnna9a.avif)

![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Version](https://img.shields.io/badge/Version-1.0.0-orange)

[📖 Documentation](#documentation) • [🚀 Quick Start](#quick-start) • [🏗️ Architecture](#architecture) • [📋 Features](#features)

</div>

---

## 📌 About EduReach

EduReach College is a premier engineering and technology institution offering world-class education with a focus on innovation, industry collaboration, and student success. Our mission is to empower students with quality education and professional skills.

**Est. 2005** | **Location:** Hyderabad, Telangana | **Affiliation:** JNTU Hyderabad | **Approval:** AICTE, New Delhi

---

## ✨ Key Features

### 🎯 Academic Excellence
- **Smart Classrooms** with modern teaching technologies
- **Advanced Laboratories** for hands-on learning
- **Central Library** with 50,000+ books and digital resources
- **Expert Faculty** with industry experience

### 🤝 Industry Connect
- **Placement Cell** with 100+ recruiting companies
- **Internship Opportunities** with top MNCs
- **Industry Mentorship** programs
- **Skill Development** workshops and training

### 🌟 Campus Life
- **Annual Fests** and cultural programs
- **Student Clubs** for various interests
- **Sports Facilities** for all-round development
- **Hostel Facilities** for outstation students

### 💻 Technology Stack
- **Modern Tech Labs** with latest equipment
- **Cloud Computing** infrastructure
- **AI & ML** research centers
- **Cybersecurity** programs

---

## 🎓 Academic Programs

<div align="center">

| Program | Duration | Intake | Focus Area |
|---------|----------|--------|-----------|
| **B.Tech** | 4 Years | 600+ | Engineering & Technology |
| **M.Tech** | 2 Years | 150+ | Advanced Technology |
| **Certification** | 6-12 Months | Unlimited | Professional Skills |

</div>

---

## 📊 Campus Highlights

### 🏢 Infrastructure

<div align="center">

![Campus 1](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014920/campuss_uehbkc.avif)
![Campus 2](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014917/campus2_zf54py.jpg)

**25-acre Green Campus** with state-of-the-art facilities

</div>

### 👨‍🎓 Student Community

<div align="center">

![Students](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014918/students_mxoblc.avif)

Diverse student body from 15+ states and 5+ countries

</div>

### 🎉 Campus Events

<div align="center">

![Fest](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014920/fest_us0xrh.avif)
![University Fest](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014920/university_fest_yfozy0.avif)

Annual cultural fests, sports meet, and technical symposiums

</div>

---

## 🏆 Placement Statistics

<div align="center">

| Metric | Achievement |
|--------|-------------|
| **Placement Rate** | 98.5% |
| **Average Package** | ₹8.5+ LPA |
| **Highest Package** | ₹32 LPA |
| **Top Recruiters** | Google, Microsoft, Amazon, TCS, Infosys |

</div>

### 🤝 Our Recruiters

<div align="center">

![Recruiters 1](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772099817/comapny2_bxy1wd.png)
![Recruiters 2](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772100414/mnc_comapnies_k3o8pm.png)

Partnered with 100+ leading organizations

</div>

---

## 👨‍🏫 Expert Faculty

Our experienced mentors guide students to excellence:

<div align="center">

![Teachers](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014915/teacher2_dgauam.jpg)

**Ph.D. Qualified Faculty** with 15+ years industry experience

</div>

---

## 💡 Technology & Innovation

<div align="center">

![Technology 1](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014921/technology1_pyglce.png)
![Technology 2](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014918/technology_2_ygoerk.jpg)
![Technology 3](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014918/technology3_adezvo.jpg)
![Technology 4](https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014919/tech4_grbl1u.jpg)

Cutting-edge labs and research facilities

</div>

---

## 🚀 Quick Start

### Prerequisites
- Node.js 24+ (server uses native TypeScript)
- MongoDB Atlas cluster (or local MongoDB)
- [Google AI Studio API key](https://aistudio.google.com/apikey) (for RAG chatbot)
- npm and Git

### Installation

```bash
git clone https://github.com/BugataPravallika/Ai-Agentic-chatbot.git
cd Ai-Agentic-chatbot
```

#### Server
```bash
cd server
npm install
cp .env.example .env   # then fill in your values
npm run dev
```

#### Client
```bash
cd client
npm install
npm run dev
```

### Running Locally

**Development Server:**
```bash
# Terminal 1: Start client
cd client
npm run dev
# Runs on http://localhost:5173

# Terminal 2: Start server
cd server
npm run dev
# Runs on http://localhost:5000
```

**Production Build:**
```bash
# Client
cd client
npm run build

# Server
cd server
npm run build
npm start
```

---

## 📁 Project Structure

```
edureach-platform/
├── client/                          # React + TypeScript Frontend
│   ├── src/
│   │   ├── components/             # Reusable components
│   │   │   ├── Navbar.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── CoursesSection.tsx
│   │   │   ├── MentorsSection.tsx
│   │   │   ├── HiringStatsSection.tsx
│   │   │   ├── EventsGallery.tsx
│   │   │   ├── StudentLifeSection.tsx
│   │   │   ├── AchievementsSection.tsx
│   │   │   ├── QuotesSection.tsx
│   │   │   ├── CounselorCTA.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── SignupPopup.tsx
│   │   │   └── CallPopup.tsx
│   │   ├── pages/                  # Page components
│   │   │   ├── HomePage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   └── SignupPage.tsx
│   │   ├── context/                # React Context
│   │   │   └── AuthContext.tsx
│   │   ├── services/               # API services
│   │   │   ├── api.ts
│   │   │   └── auth.service.ts
│   │   ├── data/                   # Static content
│   │   │   └── content.ts
│   │   ├── assets/                 # Images & media
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── public/                     # Static files
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── server/                          # Express + TypeScript Backend
│   ├── src/
│   │   ├── controllers/            # Route handlers
│   │   │   └── auth.controller.ts
│   │   ├── models/                 # Data models
│   │   │   └── user.model.ts
│   │   ├── routes/                 # API routes
│   │   │   └── auth.routes.ts
│   │   ├── middleware/             # Express middleware
│   │   │   ├── auth.middleware.ts
│   │   │   └── error-handler.middleware.ts
│   │   ├── services/               # Business logic
│   │   ├── utils/                  # Helper functions
│   │   │   ├── jwt.util.ts
│   │   │   └── password.util.ts
│   │   ├── config/                 # Configuration
│   │   │   └── database.config.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── knowledge-base/
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

---

## 🏗️ Architecture

### Technology Stack

**Frontend:**
- ⚛️ React 18 with TypeScript
- 🚀 Vite (Next-generation build tool)
- 🎨 Modern CSS with responsive design
- 📦 Context API for state management

**Backend:**
- 🖥️ Node.js with Express.js
- 📝 TypeScript for type safety
- 🔐 JWT Authentication
- 🗄️ SQL/NoSQL database support

**Tools & Services:**
- 📸 Cloudinary for image hosting
- 🔧 ESLint for code quality
- 📋 Git for version control

---

## 📚 Documentation

### Authentication
- JWT-based authentication system
- Secure password hashing with salt rounds
- Token refresh mechanism

### API Endpoints

**Auth Routes:**
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - User login
GET    /api/auth/me            - Get current user (Bearer token)
```

**Chat Routes:**
```
POST   /api/chat/message        - AI counselor message (RAG)
```

### Environment Variables

Copy `server/.env.example` to `server/.env` and set:

```env
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GOOGLE_API_KEY=your_google_api_key
```

The client calls `http://localhost:5000/api` by default (`client/src/services/api.ts`).

### MongoDB connection (Windows)

If you see `querySrv ECONNREFUSED`, whitelist your IP in MongoDB Atlas **Network Access** and see `MONGODB_FIX.md`. The server uses public DNS (`8.8.8.8`) to resolve Atlas SRV records on Windows.

---

## 🎯 Features Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced student dashboard
- [ ] Virtual classroom integration
- [ ] AI-powered course recommendations
- [ ] Multi-language support
- [ ] Payment gateway integration
- [ ] Analytics and reporting

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write clean, readable code
- Add comments for complex logic
- Test before submitting PR
- Update documentation as needed

---

## 🐛 Bug Reports

Found a bug? Please create an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

---

## 📞 Contact & Support

### Get in Touch
- 📧 **Email:** info@edureach.edu.in
- 📱 **Phone:** +91-9876-543-210
- 🌐 **Website:** www.edureach.edu.in
- 📍 **Address:** Hyderabad, Telangana, India

### For Admissions
- 📧 admissions@edureach.edu.in
- ☎️ +91-1800-EDUREACH

### Technical Support
- 📧 support@edureach.edu.in
- 💬 Live Chat: Available 9 AM - 6 PM

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- 👏 All our dedicated faculty and staff
- 🌟 Our amazing students
- 🤝 Industry partners and recruiters
- 💻 The open-source community

---

## 📈 Project Stats

![GitHub repo size](https://img.shields.io/github/repo-size/your-username/edureach-platform)
![GitHub stars](https://img.shields.io/github/stars/your-username/edureach-platform?style=social)
![GitHub forks](https://img.shields.io/github/forks/your-username/edureach-platform?style=social)

---

<div align="center">

### Made with ❤️ by the EduReach Team

**© 2025 EduReach College. All rights reserved.**

[⬆ Back to top](#-edureach-platform)

</div>
