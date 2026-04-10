# ☯ Lo Shu Insight

> Ancient Numerology Decoded — A premium static web app for Lo Shu Grid analysis

[![Deploy to GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-blue?logo=github)](https://pages.github.com/)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 🚀 Live Demo

Deploy on GitHub Pages in under 2 minutes — see instructions below.

---

## ✨ Features

- **Lo Shu Grid Generator** — Enter any date of birth to generate an accurate 3×3 numerological chart
- **Personality Analysis** — Strengths, growth areas, planes (Mental / Emotional / Physical), driver number
- **Compatibility Analyzer** — Side-by-side grid comparison, compatibility score (0–10), emotional & communication match
- **Radar Charts** — Visual number strength profiles powered by Chart.js
- **PDF Export** — Download personal or compatibility reports via jsPDF
- **Local Storage** — Save and reload previous reports
- **Dark Mode** — Elegant dark theme toggle
- **Animated Grid** — Numbers animate into cells with staggered reveal
- **Tooltips** — Hover any number for instant meaning
- **Fully Responsive** — Mobile-first design

---

## 📁 Project Structure

```
loshu-insight/
├── index.html     ← Single-page app (all sections)
├── style.css      ← Theme variables, layout, animations
├── script.js      ← All logic: parsing, grid, analysis, charts, PDF
└── README.md
```

---

## 🖥️ Deploy on GitHub Pages

### Step 1 — Create a GitHub repository
1. Go to [github.com](https://github.com) and sign in
2. Click **+ New repository**
3. Name it `loshu-insight` (or any name you like)
4. Set it to **Public**
5. Click **Create repository**

### Step 2 — Upload files
**Option A — GitHub Web UI (easiest):**
1. On your new repo page, click **Add file → Upload files**
2. Drag and drop all 3 files: `index.html`, `style.css`, `script.js`
3. Click **Commit changes**

**Option B — Git CLI:**
```bash
git init
git add .
git commit -m "Initial commit: Lo Shu Insight"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/loshu-insight.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. In your repository, click **Settings**
2. Scroll to **Pages** (left sidebar)
3. Under **Source**, select `main` branch and `/ (root)` folder
4. Click **Save**
5. Wait ~60 seconds, then visit: `https://YOUR_USERNAME.github.io/loshu-insight`

---

## 🧮 How Lo Shu Grid Works

1. Take your full date of birth (e.g. `15/05/1990`)
2. Extract all digits: `1, 5, 0, 5, 1, 9, 9, 0`
3. Remove all zeros: `1, 5, 5, 1, 9, 9`
4. Count occurrences of each digit 1–9
5. Map counts into the Lo Shu grid:

```
[ 4 ] [ 9 ] [ 2 ]   ← Mental Plane
[ 3 ] [ 5 ] [ 7 ]   ← Emotional Plane
[ 8 ] [ 1 ] [ 6 ]   ← Physical Plane
```

Numbers that appear are **present** (filled), those that don't are **missing** (dashed border), and numbers appearing 3+ times are **strong** (highlighted).

---

## 🛠️ Tech Stack

| Technology | Use |
|------------|-----|
| HTML5      | Structure |
| CSS3       | Styling, animations, CSS variables |
| Vanilla JS | All logic — no frameworks |
| Chart.js   | Radar charts |
| jsPDF      | PDF generation |
| Google Fonts | Cinzel (display) + DM Sans (body) |

---

## 📜 License

MIT — free to use, share, and modify.

---

## 🙏 Credits

Built with ♡ for seekers of self-knowledge.  
Lo Shu numerology is a traditional system intended for self-reflection and entertainment only.
