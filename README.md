# React Music Player

A "warm minimalist" music player built to demonstrate the power of React in controlling the browser's native Media API. This project focuses on a seamless user experience, sophisticated typography, and zero-backend portability.

## Features

- **Warm Minimalist Design**: A curated palette of cream and terracotta, paired with Noto Serif and Inter typography for an editorial feel.
- **Full Media Control**: Play, pause, skip, shuffle, and three-stage repeat modes.
- **Interactive Scrubbing**: Custom-styled range sliders for both track progress and volume, allowing for precise control.
- **Dynamic Library & Queue**: A retractable sidebar library and a real-time "Up Next" queue that stays in sync with your playback.
- **Zero-Backend Architecture**: Manage your entire library by simply dropping files into a folder.

## How to Use

### 1. Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
bun install # or npm install
```

### 2. Adding Your Own Music

This project is designed to be a "portable player" for your local collection:

1. **Audio**: Drop your `.mp3` files into the `/public/music/` directory.
2. **Covers**: Drop your album artwork into the `/public/covers/` directory.
3. **Data**: Open `src/data/tracks.ts` and add your track information.
   - Example path: `audioUrl: "/music/your-song.mp3"`

### 3. Running Locally

```bash
bun dev # Starts the Vite development server
```

---

## Learning Outcomes: React & Media Control

Building or studying this project helps master several advanced web development concepts:

### 1. The React-Media Bridge

Learning how to synchronize the "declarative" world of React (state) with the "imperative" world of the browser's `HTMLAudioElement`. You'll see how `useRef` and `useEffect` are used to manage a persistent audio engine that lives outside the normal render cycle.

### 2. Global State Management

Using **React Context** to keep a complex UI in sync. The Sidebar, NowPlaying, and Queue components all "listen" to the same central brain, ensuring that changing a song in the Sidebar instantly updates the artwork in the center and the list on the right.

### 3. Custom Hooks

The `useMusic` hook demonstrates how to encapsulate complex logic (like shuffle math or repeat logic) into a clean, reusable interface that keeps components small and readable.

### 4. Advanced Tailwind CSS v4

Mastering the new **Tailwind v4** `@theme` architecture. This project shows how to define a cohesive design system (custom colors, fonts, and radii) and apply it using utility classes for a pixel-perfect, responsive layout.

### 5. UX for Media

Understanding how to handle "scrubbing" (dragging progress bars), formatting time strings, and providing visual feedback for states like "Repeat One" or "Shuffle Active".

---
