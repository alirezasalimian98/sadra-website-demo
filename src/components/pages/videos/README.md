# Videos Page Components

This directory contains all components for the videos page feature.

## Components

### 1. **VideosHero.tsx**
- Hero section with gradient background
- Displays page title and description
- Matches the design system with consistent spacing

### 2. **VideoCard.tsx**
- Individual video card component
- Features:
  - Responsive thumbnail with placeholder support
  - Hover effect with blur overlay and play button
  - Duration label (bottom-left)
  - Category chip (bottom-right)
  - Video title
  - Smooth transitions on all interactive elements
- Placeholder image fallback if no thumbnail provided

### 3. **VideoModal.tsx**
- Full-screen modal for video playback
- Features:
  - Video player with controls
  - Close button (top-right)
  - Click outside to close
  - Escape key to close
  - Body scroll lock when open
  - Backdrop blur effect

### 4. **VideosContent.tsx**
- Main content component with all videos functionality
- Features:
  - **Category filter** dropdown (left)
  - **Sort** dropdown (newest, oldest, popular)
  - **Video grid** - responsive 3-column layout (2xl: 3 cols, md: 2 cols, mobile: 1 col)
  - **Load more** button - loads 9 more videos at a time
  - **Click-outside** handling for dropdowns
  - **State management** for filters, sorting, and pagination

## Data Structure

```typescript
interface Video {
  id: string;
  title: string;
  category: string;
  duration: string; // Format: "MM:SS"
  thumbnail: string;
  videoUrl: string;
  createdAt: Date;
}
```

## Usage

```tsx
import { VideosHero, VideosContent } from "@/components";

export default function VideosPage() {
  return (
    <main className="flex flex-col" dir="rtl">
      <VideosHero />
      <VideosContent />
    </main>
  );
}
```

## Customization

### Adding Real Videos

1. Update the `SAMPLE_VIDEOS` array in `VideosContent.tsx`
2. Replace thumbnail paths with real image URLs
3. Replace videoUrl paths with real video URLs
4. Update categories in `CATEGORIES` array if needed

### Styling

- All colors follow the design system (primary, secondary, grey palette)
- Smooth transitions: `transition-all` or `transition-[property]` with `duration-300`
- Hover effects on all interactive elements
- Responsive design with Tailwind breakpoints

### Width Consistency

The content width matches the navbar pattern:
```tsx
w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px]
```

## Features Checklist

- ✅ Video cards with hover effects
- ✅ Category filtering
- ✅ Sort by newest/oldest/popular
- ✅ Load more pagination
- ✅ Video modal player
- ✅ Smooth transitions
- ✅ Responsive design
- ✅ Click-outside handling
- ✅ Keyboard support (Escape to close modal)
- ✅ Placeholder images
- ✅ RTL support

## Future Enhancements

- Add search functionality
- Implement actual "popular" sorting logic (views/likes)
- Add video duration to data
- Add video descriptions
- Add sharing functionality
- Add video thumbnails generation
- Implement video lazy loading
- Add video progress tracking
- Add favorites/watchlist feature

