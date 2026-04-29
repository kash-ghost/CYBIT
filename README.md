# 🛡️ Cybit – Cybersecurity Awareness Platform
Cybit is a web-based cybersecurity learning platform designed to educate users about common cyber threats such as phishing, password attacks 
and safe browsing practices through interactive modules and quizzes.
## 🚀 Live Demo
https://cybit.vercel.app/
## 📌 Features
- 🔐 User Signup & Login system (LocalStorage-based authentication)
- 🧠 Cybersecurity learning modules
- 📝 Interactive quizzes for knowledge testing
- 📊 User dashboard
- 🌙 Dark mode support
- 🔒 Protected routes for authenticated users
- ⚡ Fast and responsive UI
- ☁️ Deployed on Vercel with GitHub integration
## 🛠️ Tech Stack
- React.js
- React Router DOM
- JavaScript (ES6+)
- HTML5 & CSS3
- LocalStorage (for authentication)
- Vercel (deployment)
## 📁 Project Structure
src/
│
├── components/
├── pages/
│ ├── Home.jsx
│ ├── Login.jsx
│ ├── Signup.jsx
│ ├── Dashboard.jsx
│ ├── Modules.jsx
│ ├── Quiz.jsx
│
├── data/
├── styles/
├── App.jsx
└── main.jsx
## 🔐 Authentication Flow
- Users register via Signup page
- User data is stored in browser LocalStorage
- Login verifies credentials from stored data
- Logged-in user is saved as current session
- Protected routes restrict unauthorized access
## 📦 Installation & Setup

```bash
# Clone repository
git clone https://github.com/your-username/cybit.git

# Navigate to project folder
cd cybit

# Install dependencies
npm install

# Run development server
npm run dev
```

Author=
Rexy
GitHub: https://github.com/your-username
Project: Cybit Cybersecurity Platform
📜 License
This project is licensed for educational and personal portfolio use.
