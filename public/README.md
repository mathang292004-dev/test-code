# Public Assets

This directory contains static assets that are served directly by Next.js.

## Files that should be placed here:

- `favicon.ico` - Website favicon
- `robots.txt` - Search engine crawler instructions
- `sitemap.xml` - Site structure for SEO
- Images, fonts, and other static files
- PWA manifest files

## Usage

Files in this directory can be referenced from the root URL:

```tsx
// Reference favicon.ico
<link rel="icon" href="/favicon.ico" />

// Reference an image
<img src="/logo.png" alt="Logo" />
```

## Important Notes

- Files are served as-is without processing
- Do not use the `public` prefix in your code
- Files are cached by the browser
- Changes require restarting the dev server
