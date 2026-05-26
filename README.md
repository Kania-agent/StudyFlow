# 📚 StudyFlow - Smart Study Planner

> AI-powered study session planner with pomodoro timer, progress tracking, and subject analytics.

**Built by MiMo** | AI-Powered Development

---

## 📸 Screenshots

### Dashboard Overview
![Dashboard Full](screenshots/dashboard_full.png)

### Dashboard View
![Dashboard View](screenshots/dashboard_view.png)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    StudyFlow Architecture                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────┐    ┌──────────────┐    ┌───────────────────┐      │
│  │  User    │───▶│  Frontend    │───▶│  Dashboard Engine  │      │
│  │  Input   │    │  (HTML/CSS)  │    │  (JavaScript)      │      │
│  └──────────┘    └──────────────┘    └───────────────────┘      │
│                          │                      │               │
│                          ▼                      ▼               │
│                  ┌──────────────┐    ┌───────────────────┐      │
│                  │  UI Render   │    │  Data Processing   │      │
│                  │  Engine      │    │  & Analytics       │      │
│                  └──────────────┘    └───────────────────┘      │
│                          │                      │               │
│                          ▼                      ▼               │
│                  ┌──────────────┐    ┌───────────────────┐      │
│                  │  Component   │    │  Chart/Canvas      │      │
│                  │  Manager     │    │  Renderer          │      │
│                  └──────────────┘    └───────────────────┘      │
│                          │                      │               │
│                          └──────────┬───────────┘               │
│                                     ▼                           │
│                          ┌───────────────────┐                  │
│                          │  State Manager     │                  │
│                          │  & Event System    │                  │
│                          └───────────────────┘                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## ✨ Features

- ✅ Pomodoro timer with start/pause/reset
- ✅ Subject progress tracking with completion %
- ✅ Weekly study hours visualization
- ✅ Study streak counter
- ✅ Session history and analytics
- ✅ AI-powered study recommendations

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Charts**: Canvas API for data visualization
- **Design**: Dark theme with responsive layout
- **Architecture**: Single-page application (SPA)

---

## 🤖 AI Agents Used

- **Agent Tools**: claude-code,opencode
- **Models**: claude-series,gemini-series

---

## 🚀 Getting Started

1. Clone the repository
2. Open `index.html` in your browser
3. No build step or dependencies required!

---

## 📄 License

MIT License - Built with ❤️ by AI Agents
