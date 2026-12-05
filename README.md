# DEEN Anime Streaming App — Official Website (v3.0)

This folder contains the complete, production-ready landing page website for the **DEEN Anime Streaming Application** ([https://github.com/Deep007h/DEEN](https://github.com/Deep007h/DEEN)).

---

## 📁 Project Structure on Desktop

```
/home/deep/Desktop/
├── deen-website/                      # 📦 Dedicated Full Website Package
│   ├── index.html                     # Main landing page HTML with 3D parallax scenes & hotspots
│   ├── css/
│   │   └── style.css                  # Obsidian Dark theme, 3D multi-plane depth, hotspots & responsive rules
│   ├── js/
│   │   └── main.js                    # Parallax engine, tab slider pill, hotspots, magnetic physics & releases fetcher
│   ├── assets/
│   │   ├── deen-home.png              # App Home Screen (Watch Now & Spotlight)
│   │   ├── deen-player.png            # Cinema Video Player (Landscape with audio & settings tray)
│   │   ├── deen-player-landscape.png  # Landscape player mirror
│   │   ├── new_landscape.jpg          # Original high-res screenshot
│   │   ├── deen-details.png           # Show Hub & Episode Grid (Details & Sources)
│   │   └── favicon.svg                # Stylized neon DEEN icon & favicon
│   └── README.md                      # Project documentation & deployment guide
├── index.html                         # Direct desktop copy (opens instantly)
├── css/                               # Desktop root stylesheet mirror
│   └── style.css
├── js/                                # Desktop root script mirror
│   └── main.js
└── assets/                            # Desktop root assets mirror
    ├── deen-home.png
    ├── deen-player.png
    ├── deen-player-landscape.png
    ├── new_landscape.jpg
    ├── deen-details.png
    └── favicon.svg
```

---

## ⚡ Dynamic Features & Micro-Interactions

1. **Multi-Plane 3D Spatial Parallax Engine**:
   - **Hero Smartphone**: The device frame tilts in 3D perspective (`perspective(1200px)`), with specular glare coordinates dynamically following the cursor.
   - **Interactive Floating Badges**: Badges (`#1 Trending: Overgeared` and `Zero Paywalls or Fees`) float in front of the screen with individual Z-depths (`75px` and `90px`) and translate along X/Y axes with cursor inertia.
   - **Showcase Tabs**: All 3 showcase tabs feature the exact same 3D interaction and floating glassmorphic badges.

2. **Landscape Cinema Player & Interactive Hotspots**:
   - Integrated the latest landscape player screenshot (`assets/deen-player.png`) showcasing the gesture controls, audio track selector, and playback settings tray.
   - **Interactive Radar Pins**: Pulsing neon beacons highlight key playback features (Dual Audio & English Dub, Settings Tray, Adaptive HLS, and Touch Scrubber).
   - Tapping or hovering a pin triggers a glassmorphic popover tooltip with feature explanations.

3. **Showcase Tab Sliding Pill**:
   - Apple/Vercel-inspired floating highlight pill smoothly glides beneath active tabs (`translateX` and dynamic width transitions).

4. **Magnetic Buttons & Micro-Animations**:
   - High-priority CTAs (`.magnetic-btn`) smoothly gravitate toward cursor hover coordinates.
   - **Scroll Progress Tracker**: Top neon gradient bar reflects real-time page scroll percentage.
   - **Card Border Spotlights**: Hovering feature cards dynamically illuminates border gradients via CSS custom variables (`--mouse-x`, `--mouse-y`).

5. **Automatic Latest APK Download Engine**:
   - Directly integrated with `https://api.github.com/repos/Deep007h/DEEN/releases/latest`.
   - Automatically detects and displays the latest release (currently `v2`), file size, and architecture (`ARM64`, `ARMv7`, `x86_64`).
   - One-tap APK download trigger with status modal and architecture switcher.

6. **Zero Mention of Ads**:
   - Entirely focused on: **100% Free & Open Source**, **Zero Paywalls**, **Pure Obsidian Luxury OLED UI**, and **Cinema-Grade Gesture Playback**.

7. **Full Responsive Optimization**:
   - **Desktop (> 1024px)**: Full multi-plane 3D tilt, magnetic buttons, and mouse spotlights.
   - **Tablet / iPad (768px – 1024px)**: Touch-optimized ergonomic 2-column layouts.
   - **Mobile (< 768px)**: Fluid single-column stacking, touch hotspot tooltips, and animated mobile navigation drawer.

---

## 🚀 How to Run Locally

Open the website in your browser:

```bash
# Open using Brave Browser
brave /home/deep/Desktop/deen-website/index.html

# Or with default system opener
xdg-open /home/deep/Desktop/deen-website/index.html
```

---

## 🌐 1-Click Deployment

- **Vercel / Netlify**: Drag-and-drop the `deen-website` folder directly into [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
- **GitHub Pages**: Push this folder or repository to GitHub and enable Pages in settings.
