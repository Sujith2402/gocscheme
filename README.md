# GovScheme Mapper

A full-stack government welfare scheme discovery platform built with React.js and Firebase. Helps citizens identify and access government schemes based on their eligibility profile.

## 🚀 Features

### User Module
- **Smart Eligibility Matching** - AI-powered engine matches user profiles to eligible schemes
- **Personalized Dashboard** - View eligible, recommended, and trending schemes
- **Advanced Search** - Filter schemes by category, state, gender, age, income
- **Multilingual Support** - English, Hindi, Tamil, Telugu, Malayalam
- **PWA Support** - Install as mobile app, works offline

### Admin Module
- **Analytics Dashboard** - Charts showing scheme views, category distribution
- **Scheme Management** - Full CRUD operations for schemes
- **Eligibility Rules** - Configure matching criteria per scheme

## 🛠 Tech Stack

- **Frontend**: React.js 18 + Vite
- **Styling**: Custom CSS with design system
- **State**: React Context API
- **Backend**: Firebase (Auth, Firestore)
- **Charts**: Recharts
- **i18n**: react-i18next

## 📁 Project Structure

```
src/
├── components/         # Button, Input, Card, Modal, Header, Footer
├── context/            # AuthContext, SchemeContext
├── pages/user/         # Home, Login, Register, Dashboard, SchemeSearch
├── pages/admin/        # AdminDashboard, SchemeManagement
├── services/           # Firebase configuration
├── utils/eligibility/  # Eligibility engine
├── i18n/               # Translations
└── data/               # Sample schemes
```

## 🔧 Setup

```bash
npm install
npm run dev
```

Configure Firebase in `.env`:
```env
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_PROJECT_ID=your_project
```

## 🔐 Admin Access

1. Register normally
2. In Firestore `users` collection, set `role: "admin"`
3. Access `/admin`

---
Built with ❤️ for Digital India
