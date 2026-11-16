# TileNova — AI Tile & Interior Visualizer
> **Visualize. Transform. Experience.**  
> *Powered by Harsh Marketing*

TileNova is an independent, high-performance architectural tile and interior surface visualization platform. Engineered for architects, interior designers, contractors, and luxury homeowners.

---

## 🏛️ Application Architecture & Page Routes

TileNova is built as a complete multi-page software web application:

1. **Home (`/`)**: Text-based architectural hero, introduction to TileNova, feature capabilities, and seamless navigation.
2. **Visualization Selection (`/visualization`)**: Mode portal choosing between single-photo 2D studio and multi-angle 3D spatial reconstruction.
3. **Normal AI Studio (`/visualize`)**: Working room photograph and tile sample upload interface with real-time preview, remove/replace controls, and Floor/Wall/Both surface selector.
4. **360° Studio (`/visualize-360`)**: Multi-angle guided capture protocol, volumetric 3D reconstruction roadmap, and conceptual walkthrough simulator.
5. **Tile Catalogue (`/tiles`)**: Text-based surface specification registry (Marble, Wood, Ceramic, Glossy, Stone) with dimensions, finishes, and search filters.
6. **My Designs (`/my-designs`)**: Project workspace to manage saved room visualizations and export specification sheets.
7. **Contact (`/contact`)**: Showroom details and project inquiry interface for Harsh Marketing surface advisory.

---

## 🚀 Local Development

To run TileNova locally:

```bash
# Navigate to the application directory
cd harsh-marketing

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## ☁️ Deployment on Vercel

### Option 1: Automatic Root Deployment (Default)
This repository includes a root `vercel.json` and root `package.json` with workspace configuration. You can import `https://github.com/dharmkanjiya/ai-visualizer` directly into Vercel and click **Deploy**.

### Option 2: Subdirectory Deployment (Recommended for Next.js)
1. In Vercel, click **Add New Project** and select `dharmkanjiya/ai-visualizer`.
2. Under **Project Settings**, locate **Root Directory**.
3. Click **Edit** and set Root Directory to:
   ```
   harsh-marketing
   ```
4. Framework will automatically be detected as **Next.js**.
5. Click **Deploy**.

---

## 🛠️ Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Library:** React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Aesthetic:** Luxury Charcoal (`#141414`), Warm Beige (`#FAF8F5`, `#EDE8DE`), and Subtle Gold (`#D4AF37`)
