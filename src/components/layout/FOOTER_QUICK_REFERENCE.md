# Footer Customization - Quick Reference

## 🚀 Quick Start

To customize footer for a page, edit **`FooterWithRules.tsx`**:

```typescript
const FOOTER_CONFIGS = {
  "/your-page": {
    hideBanner: true,              // Hide the CTA banner
    buttonText: "Custom Button",   // Change button text
  },
};
```

---

## 📋 Common Patterns

### Hide Banner Only
```typescript
"/about": {
  hideBanner: true,
}
```

### Custom Button Text Only
```typescript
"/careers": {
  buttonText: "مشاهده فرصت‌های شغلی",
}
```

### Both
```typescript
"/special-page": {
  hideBanner: false,
  buttonText: "Click Here",
}
```

### Use Defaults
```typescript
// Don't add to FOOTER_CONFIGS
// Page will automatically use:
// - hideBanner: false (banner shows)
// - buttonText: "مشاهده دمو رایگان"
```

---

## 🎯 Current Configurations

```typescript
const FOOTER_CONFIGS = {
  "/about": {
    hideBanner: true,
  },
  "/careers": {
    hideBanner: false,
    buttonText: "مشاهده فرصت‌های شغلی",
  },
  "/contact": {
    hideBanner: true,
  },
};
```

---

## ⚡ That's It!

1. Open `FooterWithRules.tsx`
2. Add your route to `FOOTER_CONFIGS`
3. Set `hideBanner` and/or `buttonText`
4. Done! ✅

**No other changes needed** - the footer automatically picks up your config.

---

## 📖 Full Documentation

See `FOOTER_CUSTOMIZATION.md` for complete guide with advanced patterns, troubleshooting, and examples.

