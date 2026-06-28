# SafeHer - AI-Powered Personal Safety Infrastructure

> **One Tap. Your People Know. Help Is On The Way.**
> 
> *Built for the AI Bhoomi Startup Weekend*

SafeHer is not just a women's safety app. It is an **AI-powered personal safety infrastructure platform** designed to keep women, college students, night-shift employees, senior citizens, solo travelers, and families aware, connected, and protected before, during, and after transit.

---

## 🌟 Pitch Story & Mission

**Mission:** *"To build India's trusted personal safety infrastructure that helps users stay aware, connected, and protected before, during, and after emergencies."*

### The Problem
India records over 4.4 lakh crimes against women annually (NCRB reports). Existing safety apps are purely **reactive** (they alert after danger occurs). SafeHer is **proactive** (helps users avoid dangerous situations before they happen).

### The Solution
SafeHer combines **Prevention** (AI Safety Score & Route Recommender), **Protection** (Safety Check-in & Ride Guardian tracking), and **Emergency Response** (one-tap SOS with actual SMS/WhatsApp deep links and offline media evidence recording).

---

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 + Vite (optimized bundling)
- **Styling**: Tailwind CSS v3 (curated palette: Background `#FAF9F6`, Dark `#1A1B25`, SOS `#FF4D6D`, AI `#2EC4B6`, Secondary `#6C63FF`)
- **Animations**: Framer Motion (micro-interactions and staggered pulses)
- **Maps & GIS**: Leaflet.js + React Leaflet (fully offline vector icons, no broken map tiles)
- **Local Storage & Database**: `localStorage` + `IndexedDB` (100% client-side, offline-first)
- **Browser Device APIs**:
  - Geolocation API (continuous GPS tracking with last-known-location caching)
  - Web Audio API + MediaRecorder (local ambient sound recording)
  - WebRTC (camera preview and snapshot evidence capture)
  - Clipboard & Web Share APIs (emergency coordinates broadcast)

---

## 📁 Folder Structure

```
safeher/
├── public/
│   ├── manifest.json                  # PWA Manifest
│   ├── icons/
│   │   └── icon.svg                   # PWA Scalable Vector Icon
│   └── offline-map-placeholder.svg    # Responsive Offline Map Fallback
├── src/
│   ├── components/
│   │   ├── SOSButton.jsx              # Giant animated pulsing SOS trigger
│   │   ├── CountdownRing.jsx          # SVG 3-second cancel countdown
│   │   ├── SafetyInsight.jsx          # AI recommendations widget
│   │   ├── LocationChip.jsx           # Coordinates display with GPS status
│   │   ├── BottomNav.jsx              # Tab navigation bar
│   │   ├── ContactCard.jsx            # Trusted contact card (SMS/WA/Call)
│   │   ├── EmptyState.jsx             # Reusable empty list placeholder
│   │   ├── SafeMap.jsx                # Leaflet map with safe/caution zones
│   │   ├── RouteRecommender.jsx       # Ride Guardian route comparisons
│   │   ├── MediaRecorder.jsx          # Web Audio & WebRTC recorders
│   │   └── ConfirmDialog.jsx          # Custom confirm overlay modal
│   ├── pages/
│   │   ├── Home.jsx                   # Primary SOS flow, quick check-ins
│   │   ├── MapPage.jsx                # SafeMap and Route Recommender page
│   │   ├── Contacts.jsx               # Trusted network configuration
│   │   ├── Reports.jsx                # Local incident logging ledger
│   │   └── Profile.jsx                # Settings, JSON Backups, Reset App
│   ├── hooks/
│   │   ├── useGeolocation.js          # GPS tracker with caching
│   │   ├── useDarkMode.js             # 7 PM Auto Dark Mode toggle
│   │   └── useLocalStorage.js         # LocalStorage sync
│   ├── services/
│   │   ├── safetyEngine.js            # Transparent AI Rule Engine
│   │   ├── storage.js                 # Local cache, media log & import/export
│   │   └── mockIncidentData.js        # Seed reports and category list
│   ├── context/
│   │   └── AppContext.jsx             # Global state and timer controller
│   ├── data/
│   │   └── demoZones.js               # Safe and caution boundaries
│   ├── App.jsx                        # Layout shell and transition router
│   ├── main.jsx                       # App entry point
│   └── index.css                      # Tailwind imports and custom styles
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 🚀 Installation & Local Development

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/akshitha9805/Safe-Her.git
   cd Safe-Her
   ```

2. **Install Dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the Dev Server:**
   ```bash
   npm run dev
   ```

4. **Compile Production Build (Vercel Ready):**
   ```bash
   npm run build
   ```

---

## 💼 Business Model & Startup Strategy

### 1. Free Tier
- One-Tap SOS alerts, basic contacts, and local GPS logging.

### 2. Premium Subscription (₹49 - ₹99/month)
- **Ride Guardian** anomaly detection, advanced AI route recommendations, unlimited contacts, and a family safety dashboard.

### 3. B2B Institutional Offerings
- **Colleges**: Campus student safety dashboard and hostel check-in monitors.
- **Corporates**: Night-shift employee transit tracking and safety analytics.
- **Transport**: White-label safety SDKs for cab and auto aggregators.

---

## 📄 Startup Hackathon Deliverables (Docs)

Check the following files in the project folder for the complete pitch materials:
- **AI Impact Statement**: [`AI_IMPACT_STATEMENT.md`](./AI_IMPACT_STATEMENT.md)
- **Pitch Deck Outline**: [`PITCH_DECK.md`](./PITCH_DECK.md)
- **Architecture & Diagrams**: [`ARCHITECTURE.md`](./ARCHITECTURE.md)
- **Demo Script (3-min Pitch)**: [`DEMO_SCRIPT.md`](./DEMO_SCRIPT.md)
- **Business & Revenue Model**: [`BUSINESS_MODEL.md`](./BUSINESS_MODEL.md)
- **Judge & Investor Q&A Prep**: [`JUDGE_QA.md`](./JUDGE_QA.md)

---

## 🛡️ License
Distributed under the MIT License. See `LICENSE` for more information.
