# THINKTWICE 🛡️
### AI-Powered Scam Detection & Online Safety Platform

THINKTWICE is an AI-powered scam detection platform designed to help people identify fraudulent job offers, investment schemes, suspicious URLs, emails, and SMS messages.

Our goal is to make the internet safer by helping users recognize potential scams before they become victims.

---

## 🚀 Project Overview

Online scams are increasing rapidly, especially in job recruitment, online investments, phishing links, emails, and SMS messages.

THINKTWICE aims to provide an intelligent platform where users can submit suspicious content and assess its potential risk using AI-powered analysis.

## ✨ Key Features

- **Job Scam Detection** – Analyze suspicious job offers and recruitment messages.
- **Investment Scam Detection** – Identify potential fraudulent investment opportunities.
- **URL Verification** – Check suspicious website links.
- **Email Scam Detection** – Analyze suspicious emails and phishing attempts.
- **SMS Scam Detection** – Examine suspicious text messages.
- **Image and File Upload** – Submit supporting content for analysis.
- **Risk Assessment** – Present scam risk information to users.
- **Scan History** – View previous scam checks.
- **Scam Reporting** – Report suspicious activities.
- **User Authentication** – Login and registration interface.

*Features requiring backend integration may still be under development.*

## 🛠️ Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS

### Backend (In Development)
- Python
- FastAPI
- REST API

### Database (Planned)
- PostgreSQL

### AI Integration
- Google Gemini API

### Deployment (Planned)
- Vercel – Frontend hosting
- Render – Backend hosting
- Neon – PostgreSQL hosting

## 📁 Project Structure

```text
THINKTWICE/
│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── services/
│   └── types/
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

*The backend and database directories will be added as development progresses.*

## 💻 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/monagunda7-gif/THINKTWICE.git
```

### 2. Navigate to the project

```bash
cd THINKTWICE
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file using `.env.example` as a reference.

Configure the required environment variables.

Never expose private API keys in frontend code or commit secret files to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔐 Security

- Protect sensitive API credentials.
- Validate user-submitted content.
- Use secure authentication.
- Restrict access to user-specific scan history.
- Avoid treating AI predictions as guaranteed results.

## 🎯 Project Objective

The main objective of THINKTWICE is to create awareness about online fraud and provide an accessible AI-powered tool that helps users make safer decisions online.

**Think Twice Before You Trust. Verify Before You Invest.**

## 👨‍💻 Developer

**GitHub:** [monagunda7-gif](https://github.com/monagunda7-gif)

## 📄 License

This project is currently under development. A license can be added when the project licensing terms are decided.

---

⭐ If you find this project useful, consider starring the repository!
