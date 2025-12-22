# Footer Customization Guide

## 📋 Overview

The footer system uses a centralized configuration approach to manage variations across different pages. This ensures maintainability, consistency, and easy updates.

---

## 🏗️ Architecture

```
FooterWithRules.tsx (Route Detection + Config)
        ↓
    Footer.tsx (Actual Component)
```

### **Components:**

1. **`Footer.tsx`** - The actual footer component with all UI logic
2. **`FooterWithRules.tsx`** - Client component that applies route-based rules

---

## ⚙️ Footer Props

The `Footer` component accepts these props:

```typescript
interface FooterProps {
  hideBanner?: boolean;  // Hide/show the CTA banner section
  buttontext?: string;   // Custom text for the banner button
}
```

### **Default Values:**
- `hideBanner`: `false` (banner is shown by default)
- `buttontext`: `"مشاهده دمو رایگان"` (View Free Demo)

---

## 🎯 Best Practices

### **1. Centralized Configuration (Recommended)**

Add your page-specific footer configs to `FooterWithRules.tsx`:

```typescript
const FOOTER_CONFIGS: Record<string, FooterConfig> = {
  "/about": {
    hideBanner: true, // Hide banner on about page
  },
  "/careers": {
    hideBanner: false,
    buttonText: "مشاهده فرصت‌های شغلی", // Custom button text
  },
  "/contact": {
    hideBanner: true,
  },
  "/products": {
    hideBanner: false,
    buttonText: "مشاهده محصولات",
  },
};
```

**Benefits:**
- ✅ All footer variations in one place
- ✅ Easy to maintain and update
- ✅ Clear overview of all customizations
- ✅ Type-safe with TypeScript

---

### **2. Pattern Matching (Advanced)**

For dynamic routes or patterns, you can enhance `FooterWithRules.tsx`:

```typescript
export default function FooterWithRules() {
  const pathname = usePathname();

  // Pattern matching for dynamic routes
  let config = FOOTER_CONFIGS[pathname];

  // Example: All product pages hide banner
  if (pathname.startsWith("/products/")) {
    config = {
      hideBanner: true,
      buttonText: "برگشت به محصولات",
    };
  }

  // Example: All blog posts show banner
  if (pathname.startsWith("/blog/")) {
    config = {
      hideBanner: false,
      buttonText: "مشاهده بلاگ",
    };
  }

  return <Footer {...(config || DEFAULT_CONFIG)} />;
}
```

---

### **3. Direct Props (Not Recommended for Most Cases)**

If you need a one-off custom footer, you can pass props directly:

```tsx
// In a specific page component
import Footer from "@/components/layout/Footer";

export default function SpecialPage() {
  return (
    <>
      {/* Your page content */}
      <Footer hideBanner={true} buttontext="Custom Text" />
    </>
  );
}
```

**⚠️ Warning:** This approach is not recommended because:
- Breaks centralized management
- Harder to maintain across many pages
- Duplicates footer import logic

---

## 📝 Common Use Cases

### **Use Case 1: Hide Banner on Contact Page**

```typescript
"/contact": {
  hideBanner: true,
}
```

### **Use Case 2: Custom Button Text for Careers**

```typescript
"/careers": {
  hideBanner: false,
  buttonText: "درخواست همکاری", // Apply for collaboration
}
```

### **Use Case 3: Product Pages with Custom CTA**

```typescript
"/products/sadra": {
  hideBanner: false,
  buttonText: "درخواست دمو صدرا", // Request Sadra Demo
}
```

### **Use Case 4: Hide Banner on All Form Pages**

```typescript
// In FooterWithRules.tsx
if (pathname.includes("/form") || pathname === "/contact" || pathname === "/careers") {
  config = { hideBanner: true };
}
```

---

## 🔄 Migration Guide

If you were using `hideBanner` directly in pages, migrate to the centralized config:

### **Before (Direct in Page):**
```tsx
// ❌ Old way
<Footer hideBanner={true} />
```

### **After (Centralized Config):**
```tsx
// ✅ New way - Add to FooterWithRules.tsx
const FOOTER_CONFIGS = {
  "/your-page": {
    hideBanner: true,
  },
};

// Then use FooterWithRules in layout.tsx (already done)
```

---

## 🎨 Future Enhancements

The footer system can be extended to support:

1. **Custom Banner Content:**
   ```typescript
   bannerTitle?: string;
   bannerDescription?: string;
   ```

2. **Custom Links:**
   ```typescript
   customLinks?: FooterLink[];
   ```

3. **Theme-specific Variations:**
   ```typescript
   lightModeConfig?: FooterConfig;
   darkModeConfig?: FooterConfig;
   ```

4. **Conditional Social Links:**
   ```typescript
   hideSocialLinks?: boolean;
   customSocialLinks?: SocialLink[];
   ```

---

## 📚 Examples in Codebase

Current configurations:

| Route      | Banner Visible | Button Text                  |
|------------|----------------|------------------------------|
| `/`        | ✅ Yes         | مشاهده دمو رایگان (Default)  |
| `/about`   | ❌ No          | N/A                          |
| `/careers` | ✅ Yes         | مشاهده فرصت‌های شغلی         |
| `/contact` | ❌ No          | N/A                          |

---

## 🤝 Contributing

When adding new pages that need custom footer behavior:

1. Open `src/components/layout/FooterWithRules.tsx`
2. Add your route to `FOOTER_CONFIGS`
3. Specify `hideBanner` and/or `buttonText`
4. Test on your page
5. Done! ✅

---

## 💡 Tips

- **Keep it simple:** Only add configs when you need different behavior
- **Use defaults:** Let most pages use the default footer configuration
- **Document changes:** Add comments for non-obvious customizations
- **Test responsive:** Banner hiding affects mobile and desktop differently

---

## 🐛 Troubleshooting

**Q: My custom config isn't working**
- Check that the route path exactly matches (including leading `/`)
- Verify you're using `FooterWithRules` in your layout, not `Footer` directly

**Q: Button text not changing**
- Ensure `buttontext` prop name is lowercase `t` (matches Footer component)
- Check for typos in the Arabic text

**Q: Banner still showing when it should be hidden**
- Verify `hideBanner: true` is set correctly
- Clear Next.js cache: `rm -rf .next` and rebuild

---

## 📞 Support

For questions or issues, refer to:
- Footer component: `src/components/layout/Footer.tsx`
- Configuration: `src/components/layout/FooterWithRules.tsx`
- This guide: `src/components/layout/FOOTER_CUSTOMIZATION.md`

