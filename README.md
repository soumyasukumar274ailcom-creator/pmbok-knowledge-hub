# 🎓 PMBOK Interactive Knowledge Hub

A premium, state-of-the-art interactive study platform designed to master the **Project Management Body of Knowledge (PMBOK® Guide)**. Blending the value-driven approach of the **PMBOK 7th Edition** with the classic structured process framework of the **PMBOK 6th Edition**, this tool offers a comprehensive, highly-visual, and active learning ecosystem.

Designed with a sleek, high-end **dark glassmorphism** aesthetic, harmonious color-coded accents, smooth micro-animations, and full mobile responsiveness.

---

## 🚀 Key Features

### 1. 📂 Core PMBOK 7th Edition Explorer
*   **12 Principles of Project Management:** Active cards detail the ethical, system-thinking, and value-focused pillars of modern project leadership.
*   **8 Performance Domains:** Interactive modules explaining Stakeholders, Team, Planning, Uncertainty, and more.
*   **Mastery Tracking:** Single-click progress indicators save your completed domains and visually update your progress across the app.

### 2. 🧮 Classic 5x10 Process Matrix
*   A fully interactive, responsive grid mapping all **49 PMBOK 6th Edition Processes** across the 5 Process Groups (Initiating, Planning, Executing, Monitoring & Controlling, Closing) and 10 Knowledge Areas.
*   Clicking any process dynamically redirects and loads its complete detail card in the ITTO Explorer.

### 3. 🔄 Interactive ITTO Explorer (Inputs, Tools, Outputs)
*   **Deep-Dive Analysis:** Browse the rich, high-yield databases of core project management operations.
*   **Logical Diagrams:** Structured flow layouts clearly separate Inputs, Tools & Techniques, and Outputs for quick cognitive retention.

### 4. 🧠 Active Learning & Exam Prep Zone
*   **Smart Flashcards:** 3D flipping flashcards with terms like EVM, CPI, SPI, Float, and Progressive Elaboration to reinforce memory.
*   **Situational Quiz Simulator:** Real PMP-style situational mock questions that provide instant feedback and rich, concept-based explanatory rationales.

### 5. 💼 Custom Case Studies Dashboard
*   **Real-World Application:** An interactive CRUD scenario board. 
*   **Full Portability:** LocalStorage persistence keeps custom cases saved across browser reloads.
*   **JSON Backups:** Built-in "Backup" and "Restore" actions to export your data or import scenarios.

### 6. 📚 Expert Knowledge Library
*   **Video Masterclasses:** Integrated high-yield YouTube tutorials pre-loaded with David McLachlan's best-in-class PMBOK 7th tutorials, Agile crash courses, and scenario question walkthroughs.
*   **Academic Case Archive:** Pre-loaded with **20 prestigious research publications** from **MIT Sloan, Stanford GSB, and Oxford Saïd** spanning **28 specific public references**—complete with summary details, real-world examples, and direct links to the articles.

---

## 🛠️ Tech Stack & Design System
*   **Core:** Standard Vanilla HTML5 and ES6+ JavaScript.
*   **Styling:** Custom Vanilla CSS3.
*   **Visual Assets:** Font Awesome CDN integration for micro-icons, Google Fonts (Outfit & Inter), and YouTube thumbnails.
*   **Architecture:** Client-side Single Page Application (SPA) with zero external dependencies, making it blazing fast and easily deployable.

---

## 💻 How to Run Locally

Since this app is built purely with standard web technologies, there are no compilers, packages, or build scripts required!

### Option A: Direct Launch (Easiest)
1. Clone or download the repository.
2. Double-click the `index.html` file to launch it directly in any modern browser.

### Option B: Local Development Server (Recommended)
If you'd like to run it over a local server environment:
```bash
# Using Node/NPM (npx)
npx serve .

# Or using Python 3
python -m http.server 8000
```
Then navigate to `http://localhost:3000` (for `serve`) or `http://localhost:8000` (for python).

---

## 🌐 How to Host Live on GitHub Pages (Free!)

You can host this interactive hub online for free using **GitHub Pages** so you or your peers can access it on any device (including mobile phones).

1. **Create a GitHub Repository:** Go to GitHub and create a new repository (e.g., `pmbok-knowledge-hub`).
2. **Push the Code:** Follow the instructions below to push the repository to GitHub.
3. **Enable GitHub Pages:**
    *   On your GitHub repository page, click on **Settings** (the gear icon).
    *   On the left sidebar under the "Code and automation" section, click on **Pages**.
    *   Under **Build and deployment**, set the Source to **Deploy from a branch**.
    *   Under **Branch**, select `main` (or `master`) and folder `/ (root)`.
    *   Click **Save**.
4. **Access the Website:** In 1–2 minutes, your website will be live at `https://<your-username>.github.io/pmbok-knowledge-hub/`!

---

## 📥 Publishing to GitHub (Terminal Cheat Sheet)

Once you've created your empty repository on GitHub, run these commands in your project folder to push the code:

```bash
# 1. Stage all project files
git add .

# 2. Commit the files
git commit -m "feat: initial commit of the premium PMBOK Interactive Knowledge Hub"

# 3. Rename branch to main
git branch -M main

# 4. Link your remote repository (replace with your actual GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/pmbok-knowledge-hub.git

# 5. Push to GitHub
git push -u origin main
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE). PMBOK® is a registered trademark of the Project Management Institute, Inc.
