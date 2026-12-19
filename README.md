# 🚆 Dublin On Rails

**Dublin On Rails** is a real-time **Progressive Web App (PWA)** designed for passengers and tourists travelling on Dublin's **DART** rail network. Built with **Astro**, **React**, and **Nanostores**, it combines live GPS station tracking, branch-aware routing, bilingual support (EN/ES), and station audioguides in a fast, offline-ready mobile experience.

---

## ✨ Key Features

* **📍 Real-Time GPS Tracking & Transit States:** Automatically detects your current station (`StationPage`), upcoming destination (`TravellingPage`), or closest station (`WelcomePage`) using the browser's Geolocation API.
* **🔀 Branch-Aware Routing:** Intelligently handles DART rail bifurcations (**Malahide** vs. **Howth** branches), filtering out opposite-branch stops and calculating accurate travel times along the active line.
* **💾 In-Transit State Persistence:** Retains the last known station using persistent Nanostores and React refs when travelling between GPS geofences to prevent UI flickering or resets.
* **🌍 Dynamic Bilingual Support (i18n):** Instant switching between **English (`EN`)** and **Spanish (`ES`)** without reloading the page—dynamically updating UI text, station metadata, and audioguide tracks.
* **🎧 Multimedia & Modular Modals:**
  * Dedicated static routes (`/stations/[station]`) with photo galleries and categorized Points of Interest (**Places to Visit** & **Places to Eat**).
  * Native HTML5 `<dialog>` modals with background scroll-lock and CSS `::backdrop`.
  * Embedded bilingual **audioguide player** and decoupled **video overlay** (`PlaceVideoOverlay`).
* **📱 Offline-Ready PWA:** Designed with a Mobile-First approach, GPU-accelerated transitions, and local asset caching for low-connectivity rail zones.

---

## 🛠️ Tech Stack

* **Framework:** [Astro](https://astro.build/) (Static Site Generation & Islands Architecture)
* **UI Library:** [React](https://react.dev/) (Client Islands with selective hydration)
* **State Management:** [Nanostores](https://github.com/nanostores/nanostores) (`@nanostores/core`, `@nanostores/react`, `@nanostores/persistent`)
* **Language:** TypeScript & JavaScript (ES6+)
* **Styling:** Modern CSS3 (Keyframes, GPU-only `opacity`/`transform` transitions, CSS Variables)
* **Web APIs:** Geolocation API, Native `<dialog>` API, HTML5 Audio/Video API
* **Asset Management:** Git & Git LFS (for `.mp4` videos and `.mp3` audioguides)

---

## 📂 Project Structure

```text
├── public/
│   └── stations-content/       # Dynamic media assets organized by station name
│       └── [station]/          # bg-[station].jpg, gallery images, audio-(en|es).mp3, videos
├── src/
│   ├── components/             # React Islands & UI components
│   │   ├── audioStation.jsx    # Reactive bilingual audioguide player
│   │   ├── EstacionesLinea.jsx # Read-only 3-stop live rail tracker
│   │   ├── Header.jsx          # Logotype & EN/ES language toggle
│   │   ├── MainContent.jsx     # State controller (Welcome / Travelling / Station)
│   │   ├── PlaceVideoOverlay.jsx # Decoupled full-screen video player overlay
│   │   └── stationPlaces.jsx   # POI lists & native <dialog> modals
│   ├── data/
│   │   └── stationsData.ts     # Typed DART station dataset & MultiLangString objects
│   ├── layouts/
│   │   └── layout.astro        # Base HTML layout & global styles
│   ├── pages/
│   │   ├── main-page.astro     # Live transit dashboard
│   │   └── stations/
│   │       └── [station].astro # Pre-rendered static station detail routes
│   └── utils/
│       ├── store.js            # Nanostores global & persistent atoms
│       └── traslation.js       # UI translation dictionary (EN / ES)
```
