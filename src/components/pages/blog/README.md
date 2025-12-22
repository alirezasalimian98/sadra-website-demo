# Blog Page Components

This directory contains all components for the WordPress-powered blog page feature.

## ⚡ Quick Start with Sample Data

The blog is currently configured to use **10 sample posts** for immediate testing. You can:
- ✅ Test all features right now (search, filters, sorting)
- ✅ See the blog in action without WordPress
- ✅ Switch to WordPress API when ready (just change 2 lines)

**To switch to WordPress API:** See `HOW_TO_SWITCH_TO_WORDPRESS_API.md` in the project root.

## Components

### 1. **BlogHero.tsx**
- Hero section with gradient background
- Displays page title and description
- Matches the design system with consistent spacing

### 2. **BlogCard.tsx**
- Individual blog post card component
- Features:
  - Responsive thumbnail with placeholder support
  - Hover effect with blur overlay and read icon
  - Reading time label (with clock icon)
  - Category chip (bottom-right, amber/secondary color)
  - Post title (line-clamped to 2 lines)
  - Post excerpt (line-clamped to 2 lines)
  - Meta information (date and author)
  - Smooth transitions on all interactive elements
  - Links to individual post page
- Placeholder image fallback if no thumbnail provided

### 3. **BlogContent.tsx**
- Main content component with all blog functionality
- Features:
  - **Category filter** dropdown - fetches categories from WordPress API
  - **Sort** dropdown (newest, oldest, popular)
  - **Search box** - searches post titles and content with debouncing (500ms)
  - **Blog grid** - responsive 3-column layout (2xl: 3 cols, md: 2 cols, mobile: 1 col)
  - **Load more** button - loads 6 more posts at a time
  - **Loading state** - animated spinner while fetching data
  - **Empty state** - shown when no posts match filters
  - **Click-outside** handling for dropdowns
  - **State management** for filters, sorting, search, and pagination
  - **WordPress API integration** - fetches real posts from WordPress

## WordPress Integration

The blog system integrates with WordPress REST API using utility functions from `@/lib/wordpress`.

### API Functions Used:
- `getPosts()` - Fetch posts with filtering, sorting, and search
- `getPostBySlug()` - Fetch single post for detail page
- `getCategories()` - Fetch all post categories
- `getFeaturedImageUrl()` - Extract featured image from post
- `getPostCategories()` - Get categories from post
- `getAuthorName()` - Get author name from post
- `formatPersianDate()` - Format date in Persian/Farsi
- `calculateReadingTime()` - Calculate reading time from content
- `stripHtml()` - Remove HTML tags from excerpts

## Data Structure

```typescript
interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: number; // in minutes
  thumbnail: string;
  author: string;
  rawDate: Date;
}
```

## WordPress Post Structure

```typescript
interface WordPressPost {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  date: string;
  modified: string;
  author: number;
  featured_media: number;
  categories: number[];
  tags: number[];
  _embedded?: {
    'wp:featuredmedia'?: Array<...>;
    'wp:term'?: Array<...>;
    author?: Array<...>;
  };
}
```

## Pages

### Main Blog Page (`/blog`)
- Displays all blog posts in a grid
- Includes filters, sorting, and search
- Uses `BlogHero` and `BlogContent` components

### Individual Post Page (`/blog/[slug]`)
- Displays full blog post content
- Features:
  - Breadcrumb navigation
  - Category badges
  - Post metadata (author, date, reading time)
  - Featured image (full-width)
  - Styled content (prose styling with RTL support)
  - "Back to Blog" button
- Uses Server Components for optimal performance
- Supports Static Site Generation (SSG) with `generateStaticParams`

## Setup

### 1. Configure WordPress API URL

Add to your `.env.local` or `.env`:

```env
NEXT_PUBLIC_WORDPRESS_API_URL=https://your-wordpress-site.com/wp-json/wp/v2
```

### 2. WordPress Requirements

Your WordPress site must:
- Have REST API enabled (enabled by default)
- Support `_embed` parameter for featured media
- Have posts with categories and featured images

### 3. Usage in Pages

```tsx
// Main blog page - app/(public)/blog/page.tsx
import { BlogHero, BlogContent } from "@/components";

export default function BlogPage() {
  return (
    <main className="flex flex-col" dir="rtl">
      <BlogHero />
      <BlogContent />
    </main>
  );
}
```

```tsx
// Individual post page - app/(public)/blog/[slug]/page.tsx
// Uses server-side data fetching
// See actual implementation for full code
```

## Features

### Search Functionality
- Debounced search (500ms delay)
- Searches in post titles and content
- Updates results automatically
- Shows loading state during search

### Category Filtering
- Fetches categories from WordPress
- "همه دسته‌بندی‌ها" (All Categories) option
- Filters posts by selected category
- Resets to first page when category changes

### Sorting
- **جدیدترین** (Newest) - Sort by date descending
- **قدیمی‌ترین** (Oldest) - Sort by date ascending  
- **محبوب‌ترین** (Most Popular) - Can be customized based on your needs

### Pagination
- Initial load: 6 posts
- Load more: 6 additional posts per click
- Hide button when all posts loaded

### Responsive Design
- Mobile: 1 column
- Tablet (md): 2 columns
- Desktop (2xl): 3 columns
- All filters stack vertically on mobile

## Styling

### RTL Support
- All text aligned right
- Proper Persian/Farsi typography
- Icon directions adjusted for RTL

### Animations
- Fade-in animation on load
- Staggered animation for grid items (50ms delay between items)
- Smooth opacity transitions on filter changes
- Hover effects on cards

### Typography
- Uses `font-noora` for Persian text
- Prose styling for blog content
- Line-clamping for excerpts and titles

## Customization

### Adding Custom Post Fields

If your WordPress posts have custom fields, you can extend the `WordPressPost` interface in `@/lib/wordpress.ts`:

```typescript
export interface WordPressPost {
  // ... existing fields
  acf?: {
    custom_field: string;
    // Add your ACF fields here
  };
}
```

### Styling Blog Content

The blog post content uses Tailwind's `prose` classes. You can customize the styling in `/blog/[slug]/page.tsx` by modifying the prose classes.

### Adding More Filters

You can add tags or other filters by:
1. Adding the filter UI in `BlogContent.tsx`
2. Using the `getTags()` function from `@/lib/wordpress`
3. Passing the filter parameter to `getPosts()`

## Performance

- **Server Components**: Post detail pages use React Server Components
- **Static Generation**: Posts can be statically generated at build time
- **Revalidation**: Content revalidates every 60 seconds (configurable)
- **Image Optimization**: Uses Next.js Image component for optimized images
- **Debouncing**: Search is debounced to reduce API calls

## Error Handling

- Returns empty array if API fails
- Shows "مقاله‌ای یافت نشد" (No posts found) on empty results
- 404 page for invalid post slugs
- Placeholder images for missing thumbnails

## Future Enhancements

- Pagination instead of load more
- Related posts section
- Comments integration
- Social sharing buttons
- Author pages
- Tag filtering
- Advanced search with filters
- Post views/likes tracking
- Newsletter subscription

