# Photo Gallery Web App

A responsive, feature-rich photo gallery built with React, Vite, and Tailwind CSS.

## ✨ Features

- **Fetch 30 Photos** - From Picsum Photos API with loading spinner & error handling
- **🔍 Real-time Search** - Filter photos by author name instantly (no API calls)
- **❤️ Favorites System** - Mark/unmark favorites with localStorage persistence
- **📸 Photo Modal** - View full-size photos with detailed information
- **⬇️ Download Photos** - Download any photo at full resolution
- **🎨 Photo Details** - Display photo ID, dimensions, and megapixels
- **📱 Fully Responsive** - Desktop (4 cols) → Tablet (2 cols) → Mobile (1 col)
- **⚙️ View Modes** - Toggle between "All Photos" and "Favorites" view
- **🎯 Retry Button** - Re-fetch photos if initial load fails
- **⌨️ Keyboard Support** - Press ESC to close photo modal
- **🎨 Modern UI** - Gradient backgrounds, smooth animations, hover effects

## Tech Stack

- **React 18** - UI framework with hooks (useReducer, useCallback, useMemo)
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Picsum Photos API** - Free public photo source

## Installation & Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:5173` in your browser

3. **Build for production:**

   ```bash
   npm run build
   ```

   The optimized build will be in the `dist/` directory

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Project Structure

```
src/
├── components/
│   ├── Gallery.jsx          # Main gallery with search, view modes, favorites
│   ├── PhotoCard.jsx        # Individual photo card component
│   └── PhotoModal.jsx       # Full-size photo viewer with details
├── hooks/
│   └── useFetchPhotos.js    # Custom hook for API data fetching
├── styles/
│   └── index.css            # Tailwind CSS imports
├── App.jsx                  # Root component
└── main.jsx                 # Application entry point
```

## Key Features Explained

### 📸 Photo Modal

- Click any photo to view it at full size
- Display complete photo details (ID, dimensions, resolution)
- Quick favorite toggle without closing modal
- Download button for high-resolution image
- Press ESC or click backdrop to close
- Direct link to original photo source

### ❤️ Favorites Management

- **useReducer** for structured state management
- **localStorage** for persistence across page refreshes
- Toggle view between "All Photos" and "Favorites"
- Favorites counter in header

### 🔍 Search & Filter

- **useCallback** on search handler prevents unnecessary re-renders
- **useMemo** optimizes filtered list calculation
- Real-time filtering as you type
- Search across favorites or all photos depending on view mode
- Clear button (✕) to reset search

### 📦 Custom Hook

`useFetchPhotos` handles:

- API data fetching
- Loading state management
- Error handling
- Retry functionality

Returns: `{ photos, loading, error, retry }`

### 🚀 Performance Optimizations

- `useCallback` on event handlers
- `useMemo` for expensive filter operations
- Component memoization where appropriate
- CSS transitions for smooth animations

## API Usage

**Picsum Photos API** endpoint:

```
https://picsum.photos/v2/list?limit=30
```

Each photo object contains:

- `id` - Unique identifier
- `author` - Photographer name
- `width`, `height` - Image dimensions
- `url` - Source URL
- `download_url` - Direct image download URL

## Features for Interview Preparation

### Why useCallback?

The search handler is wrapped in `useCallback` to maintain a stable reference across renders. This prevents unnecessary child component re-renders and improves performance when the handler is passed as a prop.

### Why useMemo?

The filtered photo list computation is memoized because filtering requires iterating through the entire photos array and performing string comparisons for each item. Memoization prevents this expensive operation from running unless the dependencies (photos, searchQuery, viewMode) actually change.

### Why useReducer?

Favorites state is managed with `useReducer` instead of `useState` because:

- The action is toggle-based (add/remove)
- It provides a clear action type interface
- It scales better for complex state logic
- It's a professional pattern used in production codebases

## Browser Compatibility

Works on all modern browsers with:

- ES6+ support
- Fetch API
- localStorage
- CSS Grid & Flexbox
- CSS transitions & animations

## Future Enhancement Ideas

- ✅ Lazy loading for infinite scroll
- ✅ Image filters (brightness, saturation)
- ✅ Multiple sort options (date, popularity)
- ✅ Share functionality
- ✅ Dark mode toggle
- ✅ Keyboard navigation (arrow keys)
