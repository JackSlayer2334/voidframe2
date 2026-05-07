# 🎨 Uniform UI Design System Guide


**MyBharat DPR Assessment System - Complete Design System Documentation**

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing System](#spacing-system)
5. [Components & Utilities](#components--utilities)
6. [Layout Patterns](#layout-patterns)
7. [Usage Examples](#usage-examples)
8. [Best Practices](#best-practices)

---

## Overview

The unified UI design system provides consistent styling across all pages of the MyBharat DPR Assessment System. All CSS variables and utility classes are defined in `globals.css`.

### Key Features

✅ Semantic color system  
✅ Consistent spacing scale  
✅ Reusable component classes  
✅ Dark mode optimized  
✅ Responsive design utilities  
✅ Accessibility-focused

---

## Color System

### CSS Variables

```css
/* Semantic Colors */
--surface-primary: #0a0a0a; /* Darkest background */
--surface-secondary: #1a1a1a; /* Secondary background */
--surface-tertiary: #2a2a2a; /* Tertiary background */
--border-light: #333333; /* Light borders */
--border-medium: #444444; /* Medium borders */
--text-primary: #ffffff; /* Main text */
--text-secondary: #b0b0b0; /* Secondary text */
--text-tertiary: #808080; /* Disabled/subtle text */
--accent-primary: #3b82f6; /* Primary blue */
--accent-secondary: #60a5fa; /* Secondary blue */
--accent-tertiary: #93c5fd; /* Light blue */
```

### Usage

```tsx
// In components
<div className="bg-[var(--surface-secondary)] text-[var(--text-primary)]">
  Content
</div>

// Or use utility classes
<p className="text-primary">Primary text</p>
<p className="text-secondary">Secondary text</p>
<p className="text-tertiary">Tertiary text</p>
```

---

## Typography

### Scale & Classes

| Class         | Size      | Weight | Use Case           |
| ------------- | --------- | ------ | ------------------ |
| `.heading-xl` | 2.5rem    | 700    | Main page titles   |
| `.heading-lg` | 2rem      | 700    | Section titles     |
| `.heading-md` | 1.5rem    | 600    | Subsection titles  |
| `.heading-sm` | 1.25rem   | 600    | Card titles        |
| `.body-lg`    | 1.0625rem | 400    | Large body text    |
| `.body-md`    | 1rem      | 400    | Standard body text |
| `.body-sm`    | 0.875rem  | 400    | Small body text    |
| `.body-xs`    | 0.8125rem | 400    | Labels, captions   |

### Examples

```tsx
<h1 className="heading-xl text-primary">
  DPR Assessment System
</h1>

<h2 className="heading-lg text-primary">
  Upload DPR Document
</h2>

<p className="body-md text-secondary">
  Select a PDF file to analyze
</p>

<label className="body-xs text-tertiary">
  File size must be under 50MB
</label>
```

---

## Spacing System

### Scale Values

```css
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 12px;
--spacing-lg: 16px;
--spacing-xl: 20px;
--spacing-2xl: 24px;
--spacing-3xl: 32px;
--spacing-4xl: 40px;
```

### Usage Patterns

```tsx
// Padding
<div className="p-[var(--spacing-2xl)]">
  Padded content
</div>

// Margin
<div className="m-[var(--spacing-lg)]">
  Margined content
</div>

// Gap between items
<div className="gap-uniform-md">
  Items with uniform gap
</div>
```

---

## Components & Utilities

### Surface/Glass Effect

```tsx
// Light glass effect
<div className="surface-glass rounded-lg p-6">
  Light glass content
</div>

// Medium glass effect (more opaque)
<div className="surface-glass-md rounded-lg p-6">
  Medium glass content
</div>
```

### Card Components

```tsx
<div className="card-default">
  <h3 className="heading-sm text-primary">Card Title</h3>
  <p className="body-md text-secondary">Card content goes here</p>
</div>
```

### Button System

#### Primary Button

```tsx
<button className="btn-primary">Primary Action</button>
```

**Styling:**

- Background: `--accent-primary` (#3b82f6)
- Color: White
- Hover: Brightens to `--accent-secondary`

#### Secondary Button

```tsx
<button className="btn-secondary">Secondary Action</button>
```

**Styling:**

- Background: Transparent
- Color: `--accent-primary`
- Border: 1px solid `--accent-primary`

#### Ghost Button

```tsx
<button className="btn-ghost">Ghost Action</button>
```

**Styling:**

- Background: Transparent
- Color: `--text-primary`
- Border: 1px solid `--border-light`

### Input System

```tsx
<input type="text" className="input-base" placeholder="Enter text..." />
```

**Features:**

- Background: `--surface-secondary`
- Focus state: Blue border + glow effect
- Proper text contrast

---

## Layout Patterns

### Page Wrapper

```tsx
<div className="page-wrapper">
  <Navigation />
  <main className="page-content">{children}</main>
  <Footer />
</div>
```

### Section Wrapper

```tsx
<div className="section-wrapper">
  <div className="section-content">
    {/* Content with max-width and padding */}
  </div>
</div>
```

### Container Uniform

```tsx
<div className="container-uniform">
  {/* Responsive container with consistent padding */}
</div>
```

### Navigation Wrapper

```tsx
<nav className="nav-wrapper">
  <div className="nav-container">{/* Navigation items */}</div>
</nav>
```

### Footer Wrapper

```tsx
<footer className="footer-wrapper">
  <div className="footer-container">{/* Footer content */}</div>
</footer>
```

---

## Usage Examples

### Complete Page Template

```tsx
"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function MyPage() {
  return (
    <div className="page-wrapper">
      <Navigation />

      <main className="page-content">
        {/* Hero Section */}
        <div className="section-wrapper">
          <div className="section-content">
            <h1 className="heading-xl text-primary mb-4">Page Title</h1>
            <p className="body-lg text-secondary">Description text</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="section-wrapper">
          <div className="section-content">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-uniform-lg">
              <div className="card-default">
                <h3 className="heading-sm text-primary mb-3">Card 1</h3>
                <p className="body-md text-secondary">Content for card 1</p>
              </div>

              <div className="card-default">
                <h3 className="heading-sm text-primary mb-3">Card 2</h3>
                <p className="body-md text-secondary">Content for card 2</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="section-wrapper">
          <div className="section-content text-center">
            <h2 className="heading-lg text-primary mb-6">
              Ready to get started?
            </h2>
            <button className="btn-primary">Start Now</button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
```

### Form Component

```tsx
<form className="card-default max-w-md mx-auto">
  <h3 className="heading-md text-primary mb-6">Form Title</h3>

  <div className="mb-4">
    <label className="body-sm text-secondary block mb-2">Field Label</label>
    <input type="text" className="input-base" placeholder="Enter value..." />
  </div>

  <div className="mb-6">
    <label className="body-sm text-secondary block mb-2">Another Field</label>
    <input type="email" className="input-base" placeholder="your@email.com" />
  </div>

  <button type="submit" className="btn-primary w-full">
    Submit Form
  </button>
</form>
```

### Dashboard Layout

```tsx
<div className="page-wrapper">
  <Navigation />

  <main className="page-content">
    <div className="section-wrapper">
      <div className="section-content">
        <h1 className="heading-lg text-primary mb-8">Dashboard</h1>

        {/* Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-uniform-md mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card-default">
              <p className="text-secondary text-sm mb-2">Metric {i}</p>
              <p className="text-3xl font-bold text-accent-primary">{i * 10}</p>
            </div>
          ))}
        </div>

        {/* Data Table / List */}
        <div className="card-default">
          <h3 className="heading-sm text-primary mb-4">Recent Items</h3>
          <div className="space-y-3">{/* List items */}</div>
        </div>
      </div>
    </div>
  </main>

  <Footer />
</div>
```

---

## Best Practices

### ✅ DO

- Use semantic color variables instead of hardcoded hex values
- Maintain consistent spacing using the spacing scale
- Use CSS classes for typography instead of inline styles
- Wrap main content in `section-wrapper` for consistent styling
- Use `card-default` for all card components
- Apply `page-wrapper` to page root elements
- Use `heading-*` and `body-*` classes for text
- Keep animations and transitions smooth (use `--transition-*`)

### ❌ DON'T

- Use arbitrary colors: `bg-gray-700`, `text-blue-500`
- Mix spacing units: `p-4` and `px-8`
- Create custom buttons: Use `btn-primary`, `btn-secondary`, `btn-ghost`
- Hardcode background colors for cards
- Use `min-h-screen` directly - use `page-wrapper`
- Create new color schemes: Use the defined palette

### Responsive Design

```tsx
// Good - Uses Tailwind breakpoints
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-uniform-lg">
  {/* Items */}
</div>

// Container queries
<div className="section-content">
  {/* Automatically responsive */}
</div>
```

### Animation & Transitions

```tsx
// Use CSS variables for consistent timing
<button
  className="btn-primary transition-all"
  style={{ transitionDuration: "var(--transition-normal)" }}
>
  Hover me
</button>
```

### Accessibility

```tsx
// Always include proper labels
<label htmlFor="email" className="body-sm text-secondary">
  Email Address
</label>
<input
  id="email"
  type="email"
  className="input-base"
  aria-label="Email address"
/>

// Semantic HTML
<button className="btn-primary">
  {/* Not <div> with onclick */}
</button>
```

---

## Migration Guide

### Before (Inconsistent Styling)

```tsx
<div className="min-h-screen bg-gradient-to-br from-gray-900 to-black">
  <div className="max-w-3xl mx-auto px-6 pt-32 pb-48">
    <h1 className="text-4xl font-bold text-white">Title</h1>
    <p className="text-gray-300">Content</p>
    <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
      Action
    </button>
  </div>
</div>
```

### After (Unified Styling)

```tsx
<div className="page-wrapper">
  <Navigation />
  <main className="page-content">
    <div className="section-wrapper">
      <div className="section-content">
        <h1 className="heading-lg text-primary">Title</h1>
        <p className="body-md text-secondary">Content</p>
        <button className="btn-primary">Action</button>
      </div>
    </div>
  </main>
  <Footer />
</div>
```

---

## Component Classes Quick Reference

| Class                | Purpose              | Example                 |
| -------------------- | -------------------- | ----------------------- |
| `.page-wrapper`      | Main page container  | Root of every page      |
| `.page-content`      | Main content area    | Flexible grow area      |
| `.section-wrapper`   | Section with border  | Content sections        |
| `.section-content`   | Responsive container | Inside section-wrapper  |
| `.container-uniform` | Centered container   | When you need centering |
| `.card-default`      | Card component       | Card containers         |
| `.surface-glass`     | Light glass effect   | Translucent panels      |
| `.surface-glass-md`  | Medium glass effect  | More opaque panels      |
| `.nav-wrapper`       | Navigation wrapper   | Navigation container    |
| `.nav-container`     | Nav content          | Inside nav-wrapper      |
| `.footer-wrapper`    | Footer container     | Footer element          |
| `.footer-container`  | Footer content       | Inside footer-wrapper   |
| `.btn-primary`       | Primary button       | Main CTA buttons        |
| `.btn-secondary`     | Secondary button     | Alternative actions     |
| `.btn-ghost`         | Ghost button         | Minimal style           |
| `.input-base`        | Form input           | Text inputs             |
| `.text-primary`      | Primary text         | Main text               |
| `.text-secondary`    | Secondary text       | Metadata/hints          |
| `.text-tertiary`     | Tertiary text        | Disabled/subtle         |
| `.divider-light`     | Light divider        | Subtle separation       |
| `.divider-medium`    | Medium divider       | Clear separation        |
| `.heading-xl`        | Extra large heading  | Page titles             |
| `.heading-lg`        | Large heading        | Section titles          |
| `.heading-md`        | Medium heading       | Subsection titles       |
| `.heading-sm`        | Small heading        | Card titles             |
| `.body-lg`           | Large body text      | Important content       |
| `.body-md`           | Medium body text     | Regular content         |
| `.body-sm`           | Small body text      | Secondary content       |
| `.body-xs`           | Extra small text     | Labels/captions         |

---

## Support & Questions

For questions about the design system or styling consistency:

1. Check this guide first
2. Review `globals.css` for all available utilities
3. Check examples in existing components
4. Refer to the component structure in `/components`

---

**Last Updated:** December 21, 2025  
**Version:** 1.0  
**Status:** Implemented & Ready for Use
