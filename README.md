# Soltrix Solutions

Soltrix Solutions is a modern web application featuring a unified **Admin Panel** and **User Panel**. Built with the latest next-generation web technologies, it provides a high-performance, responsive experience for administrators and end users alike.

---

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 19, React Compiler)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with PostCSS & Vanilla CSS Custom Properties
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Package Manager & Runtime**: npm and [Node.js](https://nodejs.org/) 24.x

---

## 📦 Directory Structure

Below is the directory structure for the project:

```text
├── .next/                  # Next.js build output
├── app/                    # Next.js App Router root
│   ├── globals.css         # Tailwind v4 import & global styles
│   ├── layout.js           # Root layout component
│   └── page.js             # Main landing/routing page
├── public/                 # Static assets (images, fonts, icons)
├── jsconfig.json           # Path mapping & JS compiler configuration
├── next.config.mjs         # Next.js configuration
├── postcss.config.mjs      # PostCSS config (Tailwind PostCSS plugin)
├── package.json            # Dependencies and scripts
└── README.md               # Project documentation
```

### Planned Panel Directory Setup
To separate the **Admin Panel** and **User Panel** cleanly under Next.js App Router, structure your folders as follows:
```text
app/
├── (admin)/                # Route group for Admin Portal
│   ├── admin/dashboard/
│   │   └── page.js
│   ├── admin/users/
│   │   └── page.js
│   └── layout.js           # Shared layout for Admin pages (Sidebar, Navbar)
├── (user)/                 # Route group for User Portal
│   ├── user/profile/
│   │   └── page.js
│   ├── user/settings/
│   │   └── page.js
│   └── layout.js           # Shared layout for User pages
```

---

## 🛠️ Getting Started

### Prerequisites

Use Node.js 24.x with npm to match the Hostinger deployment.

### Installation

Clone the repository and install the dependencies:

```bash
# Clone the repository
git clone https://github.com/DigitalDoseAgency/SoltrixSolutions.git
cd SoltrixSolutions

# Install dependencies from package-lock.json
npm ci
```

### Development Server

Run the development server locally:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

### Build and Deploy

Set `NEXT_PUBLIC_APP_URL` to the public site URL before building. For production, use `https://soltrixsolutions.com`. The server needs `MONGODB_URI` (or `MONGO_URI`) for database access and `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` for uploads. Configure these in Hostinger's environment variables and keep secrets out of Git.

To build the application for production:

```bash
npm run build
```

To run the built production server:

```bash
npm run start
```

---

## 🎨 Tailwind CSS v4 & Styling Guidelines

This project utilizes **Tailwind CSS v4** via the `@tailwindcss/postcss` plugin. 

### Customizing the Theme

In Tailwind CSS v4, theme configuration is done directly in the main CSS file using CSS variables and the `@theme` directive, rather than a `tailwind.config.js` file:

Open `app/globals.css`:
```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
  
  /* Add custom theme variables here */
  --color-primary-500: #3b82f6;
  --color-admin-brand: #4f46e5;
  --color-user-brand: #0ea5e9;
}
```

---

## 💾 State Management (Zustand)

State management is handled externally by **Zustand**, which offers ultra-lightweight, reactive, and boilerplate-free state containers.

### Recommended Store Pattern

For the **Admin** and **User** panels, you can maintain separate stores for modularity:

#### 1. Admin Store (`store/adminStore.js`)
```javascript
import { create } from 'zustand';

export const useAdminStore = create((set) => ({
  adminUser: null,
  activeSidebarTab: 'dashboard',
  systemLogs: [],
  setAdminUser: (user) => set({ adminUser: user }),
  setActiveSidebarTab: (tab) => set({ activeSidebarTab: tab }),
  addSystemLog: (log) => set((state) => ({ systemLogs: [...state.systemLogs, log] })),
  clearAdminState: () => set({ adminUser: null, activeSidebarTab: 'dashboard', systemLogs: [] }),
}));
```

#### 2. User Store (`store/userStore.js`)
```javascript
import { create } from 'zustand';

export const useUserStore = create((set) => ({
  profile: null,
  preferences: { theme: 'light', notifications: true },
  setProfile: (profile) => set({ profile }),
  updatePreferences: (updates) => set((state) => ({
    preferences: { ...state.preferences, ...updates }
  })),
  clearUserState: () => set({ profile: null, preferences: { theme: 'light', notifications: true } }),
}));
```

### Using Stores in Components

```jsx
'use client';

import { useUserStore } from '@/store/userStore';

export default function UserProfileWidget() {
  const { profile, updatePreferences } = useUserStore();

  return (
    <div>
      <p>Welcome back, {profile?.name || 'Guest'}!</p>
      <button onClick={() => updatePreferences({ theme: 'dark' })}>
        Switch to Dark Mode
      </button>
    </div>
  );
}
```

---

## 📝 Scripts Reference

The following npm scripts are available in the project:

- `npm run dev` runs the development server.
- `npm run build` creates an optimized production build of the Next.js application.
- `npm run start` starts the Next.js server in production mode.
- `npm run lint` runs ESLint to identify code quality and styling issues.
