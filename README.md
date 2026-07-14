# Tech Verse Rehman Social Media Hub

This repository contains the premium, dark-themed, futuristic portfolio website for **Tech Verse Rehman** (Abdur Rehman). It showcases their YouTube, TikTok, Instagram, and LinkedIn channels alongside custom tech tools recommendations, blog previews, journey milestones, and interactive contact blocks.

## 🚀 Features

- **Futuristic Dark Design**: Built with premium obsidian layouts, glowing electric blue highlights, and elegant glassmorphism.
- **Dynamic Content Showcase**:
  - Interactive **AI Tools Showcase** with category filtering.
  - Interactive **YouTube Playlist Embed** with a sidebar selector.
- **Scroll & Page Animations**: 
  - Dynamic ambient particle background in the Hero section.
  - Count-up statistics on scroll.
  - One-open-at-a-time accordion system for FAQs.
  - Autoplay-enabled Testimonial carousel.
  - Smooth fade-in scroll reveal animations.
- **Fully Responsive & Accessibility Friendly**: Tailored layouts optimized for Mobile, Tablet, and Desktop screens. Supports keyboard accessibility and respects `prefers-reduced-motion` settings.
- **Bilingual & SEO Optimized**: Features high-fidelity Schema.org structured JSON-LD data for person, website, and organization profiles alongside meta-tags for OpenGraph and Twitter cards.
- **Light & Dark Theme Toggle**: Easily swap between dark futuristic theme and a clean light theme with state persistence in `localStorage`.

---

## 📁 File Structure

```text
tech-verse-rehman/
├── assets/
│   └── logo.png        # Generated digital brain brand logo & avatar
├── index.html          # Main hub entry point
├── 404.html            # Custom error page
├── privacy.html        # Standalone privacy policy page
├── terms.html          # Standalone terms of service page
├── styles.css          # Vanilla stylesheet with custom CSS variables
├── script.js           # Interactive functionality code
├── manifest.json       # Progressive Web App Manifest
├── robots.txt          # Crawler instructions
├── sitemap.xml         # XML sitemap for SEO indexers
└── README.md           # Project guide
```

---

## 🛠️ How to Run Locally

Since the project uses ES6 features and fetches resources locally, we recommend hosting it with a local development server:

### Option 1: VS Code Live Server (Recommended)
1. Open the folder in **VS Code**.
2. Click **Go Live** at the bottom status bar, or right-click `index.html` and select **Open with Live Server**.

### Option 2: Python Web Server
If you have Python installed, open terminal inside the project directory and run:
```bash
# For Python 3
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

### Option 3: Node.js http-server
Run the following commands:
```bash
npm install -g http-server
http-server . -p 8000
```
Then open `http://localhost:8000` in your web browser.

---

## 🔧 Future Integrations & Scaling

The codebase has been designed in a highly modular way to allow seamless backend integration later:

### ✉️ Integrating Real Email Forms (EmailJS / Formspree)
Currently, form validation triggers custom success notifications locally. To receive emails directly:
1. **Formspree**:
   Modify the `<form id="contact-form">` tag inside [index.html](file:///C:/Users/Aliza/.gemini/antigravity/scratch/tech-verse-rehman/index.html):
   ```html
   <form id="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
   Then configure `script.js` to dispatch standard FormData values to the endpoint via a fetch request.

2. **EmailJS**:
   Load the EmailJS SDK in the HTML head:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
   ```
   Initialize and trigger `emailjs.sendForm()` inside [script.js](file:///C:/Users/Aliza/.gemini/antigravity/scratch/tech-verse-rehman/script.js)'s form submit event handler.

### 📊 Google Analytics Setup
Add your global site tag (gtag.js) script at the top of the `<head>` section inside [index.html](file:///C:/Users/Aliza/.gemini/antigravity/scratch/tech-verse-rehman/index.html):
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```
