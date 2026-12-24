# 🔒 Security Portfolio - ytsuboi0322

A cybersecurity-themed portfolio website showcasing security research, development expertise, and bug hunting skills.

## 🌐 Live Demo

Visit your portfolio at: **https://ytsuboi0322.github.io**

## ✨ Features

- **Cyber-Aesthetic Design**: Terminal window interface, neon colors, scanlines effect
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Navigation**: Smooth scroll with active section tracking
- **Interactive Elements**: Glitch effects, hover animations, terminal animations
- **Terminal Simulation**: Authentic terminal window with typing effect
- **Easter Egg**: Secret Konami code activation 🎮

## 🛠 Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Advanced animations, gradients, glassmorphism
- **JavaScript**: Vanilla JS for interactivity
- **Font Awesome**: Icon library

## 📁 Project Structure

```
.
├── index.html       # Main portfolio page
├── styles.css       # Styling and animations
├── script.js        # Interactive functionality
└── README.md        # This file
```

## 🎨 Color Scheme

- **Primary (Neon Green)**: `#00ff88`
- **Secondary (Neon Cyan)**: `#00d4ff`
- **Accent (Neon Pink)**: `#ff006e`
- **Background Dark**: `#0a0e27`
- **Background Darker**: `#050811`

## 🚀 Getting Started

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/ytsuboi0322/ytsuboi0322.github.io.git
cd ytsuboi0322.github.io
```

2. Open `index.html` in your browser or use a local server:
```bash
# Using Python
python3 -m http.server 8000

# Using Node.js (if http-server is installed)
npx http-server
```

3. Visit `http://localhost:8000`

### Deployment

The site is automatically deployed to GitHub Pages when you push to the `master` branch.

## 🔧 Customization

### Add New Projects

Edit the **Projects Section** in `index.html`:

```html
<div class="project-card">
    <div class="project-status"><span class="status-active">●</span> ACTIVE</div>
    <h3>Your Project Name</h3>
    <p>Project description goes here...</p>
    <div class="project-tags">
        <span class="tag">Technology</span>
    </div>
    <a href="#" class="project-link">View Project <i class="fas fa-external-link-alt"></i></a>
</div>
```

### Update Skills

Modify the **Skills Section** in `index.html` to add or remove skills.

### Change Color Scheme

Update CSS variables in `styles.css`:

```css
:root {
    --primary-color: #00ff88;
    --secondary-color: #00d4ff;
    --accent-color: #ff006e;
    /* ... other variables ... */
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and up
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🎮 Easter Egg

Try the Konami code: ⬆️ ⬆️ ⬇️ ⬇️ ⬅️ ➡️ ⬅️ ➡️ B A

## 🔐 Security Notes

This portfolio demonstrates front-end security best practices:
- No sensitive information in client-side code
- Secure external links with proper attributes
- Content Security Policy friendly

## 📄 License

MIT License - Feel free to use this template for your own portfolio!

## 🤝 Connect

- **GitHub**: [@ytsuboi0322](https://github.com/ytsuboi0322)
- **Email**: ytsuboi0322@example.com

---

**Built with** 🔒 security mindset and 💻 passion for coding
