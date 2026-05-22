# WoodConnect - Professional Carpentry & Furniture Marketplace

WoodConnect is a premium full-stack marketplace designed to bridge the gap between high-quality carpenters, furniture shops, and customers. It features a sophisticated "Dark Blue and Wood" theme, optimized for both artisan professionals and design-conscious shoppers.

## 🚀 Features

- **Responsive Landing Page**: High-impact hero section with smooth animations.
- **Furniture Marketplace**: Browse products by categories with real-time cart functionality.
- **Carpenter Directory**: Find and contact verified professionals via direct WhatsApp integration.
- **Cart Management**: Persistent state for shopping items using React Context.
- **Custom Design System**: Tailwind CSS theme custom-built with `wood-primary` and `navy-deep` palettes.
- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Framer Motion.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State Management**: React Context API

## 📋 Prerequisites

- Node.js (v18.x or higher)
- npm or yarn

## ⚙️ Installation

1. Create a new project directory:
    mkdir woodconnect
    cd woodconnect

2. Initialize the project:
    npm install

3. Run the development server:
    npm run dev

The application will be available at `http://localhost:3000`.

## 📂 Project Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components (ProductCard, CarpenterCard, Navbar, etc.).
- `src/context`: Application state (Cart Context).
- `src/lib`: Data mocks, type definitions, and utility functions.
- `tailwind.config.ts`: Custom theme configuration.

## 🔗 Firebase Integration (Future Proofing)

The current implementation uses local state and mock data for immediate runnability. To connect to Firebase:

1. Install Firebase: `npm install firebase`
2. Create a `firebaseConfig.ts` in `src/lib`.
3. Swap the `PRODUCTS` and `CARPENTERS` exports in `src/lib/data.ts` with Firestore `getDocs` calls.
4. Implement `signInWithPopup` in the Login button component.

## 🛠 Troubleshooting

- **Images not loading**: All images use Unsplash CDN. Ensure you have an active internet connection.
- **Cart not updating**: Ensure `CartProvider` is wrapping the `layout.tsx` children.
- **Tailwind colors missing**: Check `tailwind.config.ts` to ensure the `wood-*` and `navy-*` hex codes are defined.

