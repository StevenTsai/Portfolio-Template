---
slug: frontend-performance-deep-dive
title: First Paint from 4s to 0.8s: A Frontend Performance Optimization Case Study
description: Recording a complete frontend performance optimization process from analysis to implementation, covering code splitting, image optimization, and caching strategies
date: 2026-05-10
tags: Performance, React, Vite, Frontend Engineering
category: Performance
readTime: 8
---

## Problem Background

After launch, Lighthouse first paint score was only 52, FCP (First Contentful Paint) 4.2s, LCP (Largest Contentful Paint) 6.8s.

User feedback: **"It takes forever to open, sometimes just a white screen."**

Target: FCP < 1.5s, LCP < 2.5s, Lighthouse > 90.

---

## Step 1: Diagnose

First use Lighthouse + Performance Profiler to identify bottlenecks:

| Metric | Before | Bottleneck |
|--------|--------|------------|
| FCP | 4.2s | Main bundle 1.2MB, blocks rendering |
| LCP | 6.8s | Hero image not compressed |
| TTI | 5.1s | Third-party scripts block main thread |
| Bundle Size | 1.2MB | No code splitting |

Core issues: **Bundle too large + resources not optimized**.

---

## Step 2: Code Splitting

Most direct optimization for React projects: **route-level lazy loading**.

```tsx
// Before: full import
import ProjectDetail from './components/ProjectDetail';

// After: lazy loading
const ProjectDetail = React.lazy(
  () => import('./components/ProjectDetail')
);

// Use in routes
<Suspense fallback={<Skeleton />}>
  <Routes>
    <Route path="/project/:id" element={<ProjectDetail />} />
  </Routes>
</Suspense>
```

Result: Main bundle dropped from 1.2MB to **380KB**.

---

## Step 3: Image Optimization

Hero image is the main drag on LCP:

1. **Format conversion**: PNG → WebP, 60% size reduction
2. **Size adaptation**: Load different sizes based on device width
3. **Lazy loading**: Defer off-screen images

```html
<img
  src="/hero-800.webp"
  srcset="/hero-400.webp 400w, /hero-800.webp 800w, /hero-1200.webp 1200w"
  sizes="(max-width: 768px) 400px, (max-width: 1200px) 800px, 1200px"
  loading="lazy"
  decoding="async"
  alt="Hero banner"
/>
```

Result: LCP dropped from 6.8s to **2.1s**.

---

## Step 4: Third-Party Script Management

Analysis revealed 3 third-party scripts blocking the main thread:

```
❌ Analytics.js       → Deferred loading
❌ Live Chat.js       → Async loading
❌ Ad Script.js       → Load after interaction
```

```html
<!-- Before -->
<script src="https://analytics.example.com/stat.js"></script>

<!-- After: deferred to onload -->
<script>
  window.addEventListener('load', () => {
    const s = document.createElement('script');
    s.src = 'https://analytics.example.com/stat.js';
    document.body.appendChild(s);
  });
</script>
```

Result: TTI dropped from 5.1s to **1.8s**.

---

## Step 5: Caching Strategy

Vite build artifacts use contenthash, naturally supporting long-term caching:

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['motion'],
        },
      },
    },
  },
});
```

With Nginx configuration:

```nginx
# Long-term caching for static assets
location /assets/ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}

# No caching for HTML
location / {
  add_header Cache-Control "no-cache";
}
```

---

## Final Results

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| FCP | 4.2s | 0.8s | **81%** |
| LCP | 6.8s | 1.6s | **76%** |
| TTI | 5.1s | 1.8s | **65%** |
| Bundle | 1.2MB | 380KB | **68%** |
| Lighthouse | 52 | 96 | **85%** |

---

## Summary

Frontend performance optimization has no silver bullet, but there is a clear path:

1. **Diagnose first** — let data speak, don't optimize by feeling
2. **Focus on the big wins** — 80% of issues come from 20% of bottlenecks
3. **Monitor continuously** — performance degrades with iteration, needs ongoing attention

Most importantly: **performance is a product feature, not a technical showcase**. Users don't care what framework you use; they only care if the page is fast.
