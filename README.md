# 💖 Pranali — A Digital Memory Book

An award-winning, premium 3D interactive website dedicated to your best friend Pranali.

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎨 How to Customize

### Everything lives in `lib/data.ts`

Open `lib/data.ts` and edit:

| Section | What to change |
|---|---|
| `siteConfig` | Name, tagline, **secret password** |
| `aboutCards` | Personality traits, favorite things, etc. |
| `memories` | Timeline events with dates and descriptions |
| `friendshipNotes` | Flip card messages |
| `specialMessage` | Full special message (typewriter effect) |
| `heartLetterContent` | The heart letter content |
| `secretPageContent` | Private page letter and memory wall notes |

### Adding Photos to the Gallery

In `components/sections/GallerySection.tsx`, find `galleryPhotos` and replace `src: null` with the path to your image:

```ts
{ id: 1, src: "/images/photo1.jpg", emoji: "🌸", label: "Beautiful Day", category: "Memories" },
```

Place images in `public/images/` folder.

### Changing the Secret Password

In `lib/data.ts`, change:
```ts
password: "pranali2024", // ← Change this
```

---

## 📱 Pages

| Route | Description |
|---|---|
| `/` | Main site (Home, About, Gallery, Memories, Notes, Message, Heart Letter) |
| `/secret` | Password-protected private space |

---

## 🛠️ Tech Stack

- **Next.js 15** — App Router
- **React 19** — UI
- **Tailwind CSS v4** — Styling
- **Framer Motion** — Animations
- **GSAP** — Advanced animations
- **Three.js / React Three Fiber** — 3D effects
- **Lenis** — Smooth scrolling

---

## ✨ Features

- 💖 Cinematic loading screen with animated heart
- 🌟 Full-screen hero with 3D floating hearts and typewriter effect
- 🪄 Glassmorphism navigation bar (floating, glowing)
- 🃏 5 tilt-interactive About cards with 3D hover
- 📸 3D photo gallery with categories, lightbox, and hover effects
- ⏳ Scroll-animated memories timeline with heart indicators
- 📝 Flip-card friendship notes with paper texture
- 💌 Special message with full typewriter animation
- 💝 Interactive 3D heart letter (splits open, envelope, typewriter)
- 🔐 Password-protected secret page
- 🎵 Music player in secret space
- 🎉 Confetti burst button
- 👁️ Visitor counter
- 🌸 Rose petals falling animation
- ⭐ Star fields and floating particles
- 🦋 Smooth scroll with Lenis
- 📱 Fully responsive on mobile, tablet, desktop

---

Made with 💕 for Pranali
