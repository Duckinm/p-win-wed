# 🌸 Soft Winter Garden Lucky Draw

A beautiful, single-page wedding lucky draw web application with falling petals and elegant animations. Built for Toon ❤ Win's wedding on 29.11.2025.

## ✨ Features

- 🎲 Random number drawing with duplicate prevention
- 🌸 Beautiful falling petal animation using Three.js
- 💫 Smooth animations with Framer Motion
- 📱 Fully responsive design
- 🎨 Soft winter garden aesthetic with pastel colors
- 💾 Persistent draw history (localStorage)
- 🔄 Reset functionality for organizers

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh) runtime installed

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd p-win-wed
```

2. Install dependencies:
```bash
bun install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. (Optional) Edit configuration in `.env`:
```env
VITE_MAX_DRAW_NUMBER=100
VITE_COUNTDOWN_SECONDS=5
```

### Development

Start the development server:
```bash
bun dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:
```bash
bun run build
```

Preview the production build:
```bash
bun run preview
```

## 🎨 Theme

- **Colors**: Soft pink (#f4c7d0), lavender (#d4c5e2), pastel green (#b8d8ba), cream (#fef9f3)
- **Flowers**: Hydrangea, daisy, camomile, camellia inspired petals
- **Font**: Quicksand (soft, rounded, minimal)
- **Mood**: Calm, elegant, romantic winter garden

## 🔧 Configuration

### Environment Variables

You can configure the app using environment variables:

#### Method 1: .env File (Recommended for Local Development)

Create a `.env` file in the project root:
```env
VITE_MAX_DRAW_NUMBER=100
VITE_COUNTDOWN_SECONDS=5
```

**Available Variables:**
- `VITE_MAX_DRAW_NUMBER`: Maximum number for drawing (default: 100)
- `VITE_COUNTDOWN_SECONDS`: Countdown duration before revealing number (default: 5)

#### Method 2: Vercel Environment Variables

When deploying to Vercel, set environment variables in your project settings:
- `VITE_MAX_DRAW_NUMBER` = 100 (or your desired maximum)
- `VITE_COUNTDOWN_SECONDS` = 5 (or your desired countdown)

## 📦 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

Or manually:

1. Install Vercel CLI:
```bash
bun add -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
   - `VITE_MAX_DRAW_NUMBER` = 100 (or your desired max)
   - `VITE_COUNTDOWN_SECONDS` = 5 (or your desired countdown)

### Other Platforms

The app is a static site and can be deployed to any static hosting service:
- Netlify
- GitHub Pages
- Cloudflare Pages
- etc.

Just ensure you set the `VITE_MAX_DRAW_NUMBER` environment variable during build.

## 🎯 How to Use

1. **Start Draw**: Click the "Start Lucky Draw" button
2. **View Result**: The drawn number appears with a beautiful animation
3. **Continue**: Click again to draw another number (no duplicates)
4. **Reset**: Click "Reset All" to clear all drawn numbers (requires confirmation)

## 🗂️ Project Structure

```
src/
├── components/
│   ├── header.tsx           # Wedding title and date
│   ├── draw-result.tsx      # Animated number display
│   ├── draw-button.tsx      # Main draw button
│   ├── reset-button.tsx     # Reset functionality
│   └── petal-scene.tsx      # Three.js falling petals
├── lib/
│   ├── storage.ts           # localStorage utilities
│   └── draw-logic.ts        # Random number generation
├── styles/
│   └── global.css           # Global styles and theme
├── App.tsx                  # Main application
└── main.tsx                 # Entry point
```

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **3D Graphics**: Three.js, React Three Fiber
- **Animations**: Framer Motion
- **Styling**: CSS (inline + global)
- **Storage**: localStorage
- **Deployment**: Vercel

## 📝 License

Built with love for Toon ❤ Win's special day 💕

## 🎊 Credits

Theme inspired by soft winter garden weddings and English garden aesthetics.
