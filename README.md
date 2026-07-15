# 🌌 Akshita Jariwala | Personal Portfolio

A premium, interactive developer portfolio showcasing my work, projects, internships, and skill set. Built with a modern dark-theme design system, featuring fluid animations and a fully functional serverless contact system.

**Live Link:** [https://akshita-142.vercel.app](https://akshita-142.vercel.app) *(or your deployed Vercel URL)*

---

## 👤 About Me
I'm a **Computer Science and Engineering** student at **GIET University** (graduating in 2026), focusing on full-stack web development and AI/ML systems. I enjoy bridging the gap between robust backends and machine learning algorithms to solve real-world problems.

* 💼 **Internship Experience:** Tata Steel, Edu-versity, 1Stop AI
* 🚀 **Projects Built:** 5+ Shipped (ranging from desktop workflow apps to ML pipeline dashboards)
* 💡 **Interests:** Data Structures & Algorithms, Full-Stack Architecture, and AI-assisted workflows

---

## 🛠️ Tech Stack & Features

### Portfolio Technologies
* **Framework:** React 19 + Vite 8 (Ultra-fast HMR and build performance)
* **Styling:** CSS3 + TailwindCSS v4
* **Animations:** Framer Motion (smooth, responsive scroll-driven transitions and micro-interactions)
* **Icons:** React Icons
* **Contact Integration:** EmailJS (direct browser-to-inbox serverless routing)

### Key Features
* 📱 **Fully Responsive Layout:** Optimized for mobile, tablet, and desktop views.
* 🔮 **Vibrant Glassmorphism & Glow Effects:** Modern aesthetics using CSS backdrop-filters, custom grids, and tailored gradients.
* 📈 **Interactive Timeline:** A structured journey of my internship and academic history.
* 📁 **Selected Projects Section:** Highlights built products complete with tech pill tags, progress status indicators (MVP, LIVE, PROTOTYPE), and GitHub links.
* 📨 **Functional Contact Form:** Connects directly to Gmail via EmailJS with form validation and real-time status feedback.

---

## 📂 Project Structure

```bash
├── src/
│   ├── assets/             # Media and static assets (images, logos)
│   ├── components/         # Reusable UI elements and sections
│   │   ├── sections/       # Hero, About, Projects, Skills, Timeline, Certifications, Contact
│   │   └── ui/             # Card, Pill, Button, Backgrounds
│   ├── data/               # Static configuration files (experience, projects, skills)
│   ├── App.jsx             # Main application layout
│   └── main.jsx            # Entry point
├── public/                 # Favicons and manifest files
├── .env.example            # Environment variables template
├── tailwind.config.js      # Custom styling tokens (if applicable)
├── vite.config.js          # Vite configurations
└── package.json            # Scripts & project dependencies
```

---

## 🚀 Getting Started

Follow these steps to run the portfolio on your local machine:

### 1. Prerequisites
Make sure you have Node.js (version 18 or above) installed.

### 2. Installation
Clone the repository and install the dependencies:
```bash
git clone https://github.com/AKSHITA142/Akshita_142.git
cd Akshita_142
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory by copying the example:
```bash
cp .env.example .env
```
Open the `.env` file and replace the placeholders with your **EmailJS** credentials (see the [EmailJS Dashboard](https://dashboard.emailjs.com/) to retrieve these):
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 4. Running Locally
Start the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the site.

### 5. Build for Production
To bundle the application into static files for deployment:
```bash
npm run build
```
The production-ready assets will be created in the `dist/` directory.

---

## 🌐 Deployment
This portfolio is configured for zero-config deployments to **Vercel**:

1. Push your changes to GitHub.
2. Link your repository in the Vercel Dashboard.
3. Add your EmailJS parameters under **Project Settings > Environment Variables** using the exact same keys as in the `.env` file.
4. Click **Deploy**. Vercel will build the Vite project and host it automatically.

---

## 🤝 Connect with Me
* **LinkedIn:** [Akshita Jariwala](https://linkedin.com/in/yourusername)
* **GitHub:** [@AKSHITA142](https://github.com/AKSHITA142)
* **LeetCode:** [Profile](https://leetcode.com/yourusername)
* **Email:** [akshitajariwala07@gmail.com](mailto:akshitajariwala07@gmail.com)
