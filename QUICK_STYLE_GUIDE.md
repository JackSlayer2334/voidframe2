# 🎯 Quick Start: Using the Unified UI System

**Fast reference guide for developers**

---

## 📋 Quick Links

- **Full Documentation:** `DESIGN_SYSTEM.md`
- **Implementation Summary:** `UI_UNIFORMITY_IMPLEMENTATION.md`
- **System CSS:** `src/app/globals.css`
- **Layout Component:** `src/components/UnifiedPageLayout.tsx`

---

## 🎨 Most Used Classes

### Page Structure

```tsx
<div className="page-wrapper">
  <Navigation />
  <main className="page-content">
    <div className="section-wrapper">
      <div className="section-content">{/* Your content */}</div>
    </div>
  </main>
  <Footer />
</div>
```

### Text

```tsx
<h1 className="heading-xl text-primary">Title</h1>
<h2 className="heading-lg text-primary">Subtitle</h2>
<p className="body-md text-secondary">Content</p>
<span className="body-xs text-tertiary">Label</span>
```

### Buttons

```tsx
<button className="btn-primary">Primary</button>
<button className="btn-secondary">Secondary</button>
<button className="btn-ghost">Ghost</button>
```

### Cards

```tsx
<div className="card-default">
  <h3 className="heading-sm text-primary">Title</h3>
  <p className="body-md text-secondary">Content</p>
</div>
```

### Inputs

```tsx
<input className="input-base" type="text" placeholder="Enter text..." />
```

### Glass Effects

```tsx
<div className="surface-glass rounded-lg p-6">Light glass</div>
<div className="surface-glass-md rounded-lg p-6">Medium glass</div>
```

---

## 🎨 Color Palette

| Name                            | Value   | Use              |
| ------------------------------- | ------- | ---------------- |
| `text-primary`                  | #ffffff | Main text        |
| `text-secondary`                | #b0b0b0 | Metadata, hints  |
| `text-tertiary`                 | #808080 | Disabled, subtle |
| `bg-[var(--surface-primary)]`   | #0a0a0a | Darkest bg       |
| `bg-[var(--surface-secondary)]` | #1a1a1a | Card bg          |
| `bg-[var(--accent-primary)]`    | #3b82f6 | Primary actions  |

---

## 📏 Spacing

| Class                                            | Value  | Use         |
| ------------------------------------------------ | ------ | ----------- |
| `gap-uniform-sm`                                 | 16px   | Small gaps  |
| `gap-uniform-md`                                 | 24px   | Medium gaps |
| `gap-uniform-lg`                                 | 32px   | Large gaps  |
| CSS vars: `--spacing-xs` through `--spacing-4xl` | 4-40px | Direct use  |

---

## 📝 Typography

| Class         | Size      | Weight | Use            |
| ------------- | --------- | ------ | -------------- |
| `.heading-xl` | 2.5rem    | 700    | Page titles    |
| `.heading-lg` | 2rem      | 700    | Section titles |
| `.heading-md` | 1.5rem    | 600    | Subsections    |
| `.heading-sm` | 1.25rem   | 600    | Card titles    |
| `.body-lg`    | 1.0625rem | 400    | Large text     |
| `.body-md`    | 1rem      | 400    | Normal text    |
| `.body-sm`    | 0.875rem  | 400    | Small text     |
| `.body-xs`    | 0.8125rem | 400    | Labels         |

---

## ✨ DO's and DON'Ts

### ✅ DO

```tsx
// Good - Use semantic classes
<button className="btn-primary">Action</button>
<div className="card-default">Content</div>
<h1 className="heading-lg text-primary">Title</h1>
<p className="body-md text-secondary">Text</p>
```

### ❌ DON'T

```tsx
// Bad - Hardcoded styles
<button className="bg-blue-600 text-white px-4 py-2 rounded">Action</button>
<div className="bg-gray-800 border border-gray-700 p-6">Content</div>
<h1 className="text-3xl font-bold text-white">Title</h1>
<p className="text-gray-400">Text</p>
```

---

## 🚀 Creating New Pages

1. Copy this template:

```tsx
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function NewPage() {
  return (
    <div className="page-wrapper">
      <Navigation />

      <main className="page-content">
        <div className="section-wrapper">
          <div className="section-content">
            <h1 className="heading-lg text-primary">Page Title</h1>
            {/* Add your content */}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
```

2. Use semantic classes for all styling
3. Reference `DESIGN_SYSTEM.md` for available utilities

---

## 🔧 Common Patterns

### Status Cards (Dashboard)

```tsx
<div className="grid grid-cols-2 md:grid-cols-4 gap-uniform-md">
  {items.map((item) => (
    <div key={item.id} className="card-default">
      <p className="text-tertiary text-xs">{item.label}</p>
      <p className="text-2xl font-bold text-accent-primary">{item.value}</p>
    </div>
  ))}
</div>
```

### Content Card with Action

```tsx
<div className="card-default">
  <h3 className="heading-sm text-primary mb-3">Card Title</h3>
  <p className="body-md text-secondary mb-4">Card content description</p>
  <button className="btn-primary">Action</button>
</div>
```

### Form

```tsx
<form className="card-default max-w-md">
  <h2 className="heading-md text-primary mb-6">Form Title</h2>

  <div className="mb-4">
    <label className="body-sm text-secondary block mb-2">Label</label>
    <input className="input-base" type="text" />
  </div>

  <button type="submit" className="btn-primary w-full">
    Submit
  </button>
</form>
```

### Hero Section

```tsx
<div className="section-wrapper">
  <div className="section-content text-center">
    <h1 className="heading-xl text-primary mb-4">Hero Title</h1>
    <p className="body-lg text-secondary max-w-2xl mx-auto mb-6">
      Hero description
    </p>
    <button className="btn-primary">Get Started</button>
  </div>
</div>
```

---

## 🎯 Component Quick Reference

| Component          | Class               | Use                 |
| ------------------ | ------------------- | ------------------- |
| Page container     | `.page-wrapper`     | Root of every page  |
| Main content       | `.page-content`     | Flexible main area  |
| Section            | `.section-wrapper`  | Content sections    |
| Section content    | `.section-content`  | Inside sections     |
| Card               | `.card-default`     | Card containers     |
| Light glass        | `.surface-glass`    | Translucent panels  |
| Medium glass       | `.surface-glass-md` | More opaque panels  |
| Button (primary)   | `.btn-primary`      | Main CTAs           |
| Button (secondary) | `.btn-secondary`    | Alternative actions |
| Button (ghost)     | `.btn-ghost`        | Minimal style       |
| Input              | `.input-base`       | Form inputs         |
| Heading (XL)       | `.heading-xl`       | Page titles         |
| Heading (LG)       | `.heading-lg`       | Section titles      |
| Heading (MD)       | `.heading-md`       | Subsection titles   |
| Heading (SM)       | `.heading-sm`       | Card titles         |
| Body (LG)          | `.body-lg`          | Large text          |
| Body (MD)          | `.body-md`          | Normal text         |
| Body (SM)          | `.body-sm`          | Small text          |
| Body (XS)          | `.body-xs`          | Labels              |
| Text (primary)     | `.text-primary`     | Main text           |
| Text (secondary)   | `.text-secondary`   | Metadata            |
| Text (tertiary)    | `.text-tertiary`    | Subtle text         |

---

## 🆘 Troubleshooting

### Colors look wrong

- Check you're using `.text-primary`, `.text-secondary`, not hardcoded Tailwind colors
- Use `bg-[var(--surface-*)]` for backgrounds

### Spacing is inconsistent

- Use gap-uniform-_ classes or `var(--spacing-_)` CSS variables
- Don't mix `px-4`, `py-6` - use uniform approach

### Buttons look different

- Always use `.btn-primary`, `.btn-secondary`, or `.btn-ghost`
- Never create custom button styles inline

### Page doesn't have Navigation/Footer

- Wrap with `.page-wrapper`
- Add `<Navigation />` component
- Add `<Footer />` component

---

## 📚 More Resources

For detailed information, see:

- **`DESIGN_SYSTEM.md`** - Complete design system (all details)
- **`globals.css`** - All CSS variables and utilities source
- **Example components** - Look at existing pages like `src/app/chatbot/page.jsx`

---

**Happy coding! 🚀**

Remember: **Consistency = Better UX = Happier Users**
