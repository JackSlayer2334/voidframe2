# 🎨 Visual Style Guide - MyBharat DPR System

**Visual reference for all design elements**

---

## 🎯 Color Palette

### Semantic Colors

```
PRIMARY TEXT
━━━━━━━━━━━━━━━━━━━━━━━━━
#FFFFFF (--text-primary)
Used for: Main headings, primary content, important text
Example: "DPR Assessment System"

SECONDARY TEXT
━━━━━━━━━━━━━━━━━━━━━━━━━
#B0B0B0 (--text-secondary)
Used for: Descriptions, metadata, supporting text
Example: "Upload your DPR PDF file"

TERTIARY TEXT
━━━━━━━━━━━━━━━━━━━━━━━━━
#808080 (--text-tertiary)
Used for: Labels, captions, disabled text
Example: "Optional field"

PRIMARY ACCENT
━━━━━━━━━━━━━━━━━━━━━━━━━
#3B82F6 (--accent-primary)
Used for: Primary buttons, main CTAs, active states
Example: "Submit", "Upload & Analyze"

SECONDARY ACCENT
━━━━━━━━━━━━━━━━━━━━━━━━━
#60A5FA (--accent-secondary)
Used for: Button hover states, highlights
Example: Hover effect on primary button

SURFACE PRIMARY
━━━━━━━━━━━━━━━━━━━━━━━━━
#0A0A0A (--surface-primary)
Used for: Page background, darkest surfaces
Example: HTML/body background

SURFACE SECONDARY
━━━━━━━━━━━━━━━━━━━━━━━━━
#1A1A1A (--surface-secondary)
Used for: Card backgrounds, input fields
Example: Card default background

SURFACE TERTIARY
━━━━━━━━━━━━━━━━━━━━━━━━━
#2A2A2A (--surface-tertiary)
Used for: Hover states, highlights
Example: Card hover background

BORDER LIGHT
━━━━━━━━━━━━━━━━━━━━━━━━━
#333333 (--border-light)
Used for: Subtle borders, dividers
Example: Card borders

BORDER MEDIUM
━━━━━━━━━━━━━━━━━━━━━━━━━
#444444 (--border-medium)
Used for: Stronger borders, focus states
Example: Input focus border
```

---

## 📝 Typography System

### Hierarchy

```
HEADING XL (2.5rem, 700 weight)
═══════════════════════════════════════════════════════════
DPR ASSESSMENT SYSTEM
Used for: Main page titles, hero sections


HEADING LG (2rem, 700 weight)
═══════════════════════════════════════════════════════════
📊 MDoNER Dashboard
Used for: Section titles, page sections


HEADING MD (1.5rem, 600 weight)
───────────────────────────────────────────────────────────
AI Evaluation Report
Used for: Subsection titles, major content sections


HEADING SM (1.25rem, 600 weight)
───────────────────────────────────────────────────────────
Status Overview
Used for: Card titles, component titles


BODY LG (1.0625rem, 400 weight)
Important content that needs attention
Used for: Highlighted text, emphasized content


BODY MD (1rem, 400 weight)
Regular body text for main content paragraphs
Used for: Standard content, descriptions


BODY SM (0.875rem, 400 weight)
Smaller text for secondary information
Used for: Secondary content, metadata


BODY XS (0.8125rem, 400 weight)
Labels, captions, and small annotations
Used for: Field labels, timestamps, hints
```

---

## 🎨 Component Examples

### Card Component

```
┌─────────────────────────────────┐
│  Card Title (Heading SM)        │
├─────────────────────────────────┤
│                                 │
│  Card content goes here using   │ -- Surface Secondary
│  Body MD or Body SM text.       │    Background
│                                 │
├─────────────────────────────────┤
│                                 │
│  Hover: Surface becomes         │ -- Light Border
│  Surface Tertiary               │    on normal state
│                                 │
└─────────────────────────────────┘
        .card-default
```

### Button Variants

```
┌──────────────────┐      ┌──────────────────┐      ┌──────────────────┐
│   PRIMARY BUTTON │      │ SECONDARY BUTTON │      │   GHOST BUTTON   │
│                  │      │                  │      │                  │
│  Background:     │      │  Background:     │      │  Background:     │
│  Accent Primary  │      │  Transparent     │      │  Transparent     │
│  (#3B82F6)       │      │                  │      │                  │
│                  │      │  Border:         │      │  Border:         │
│  Text: White     │      │  Accent Primary  │      │  Border Light    │
│                  │      │                  │      │                  │
│  Hover:          │      │  Text:           │      │  Text:           │
│  Accent Sec.     │      │  Accent Primary  │      │  Text Primary    │
│  (#60A5FA)       │      │                  │      │                  │
│  + Glow Effect   │      │  Hover:          │      │  Hover:          │
│                  │      │  BG Accent/10%   │      │  Surface Sec.    │
└──────────────────┘      └──────────────────┘      └──────────────────┘
   .btn-primary            .btn-secondary           .btn-ghost
```

### Input Field

```
Normal State:
┌─────────────────────────────────────┐
│ Enter text...    [placeholder]      │ -- Surface Secondary BG
└─────────────────────────────────────┘    Light Border

Focus State:
┌─────────────────────────────────────┐
│ Enter text...    [cursor]           │ -- Surface Tertiary BG
├─────────────────────────────────────┤    Accent Primary Border
│                                     │    + Subtle Glow
└─────────────────────────────────────┘

            .input-base
```

### Glass Effect Cards

```
LIGHT GLASS (.surface-glass)
╔═════════════════════════════╗
║                             ║ -- 50% opacity background
║   Content with light        ║    20px blur
║   glass/frosted effect      ║    10% border opacity
║                             ║
╚═════════════════════════════╝

MEDIUM GLASS (.surface-glass-md)
╔═════════════════════════════╗
║                             ║ -- 60% opacity background
║   Content with medium       ║    24px blur
║   glass/frosted effect      ║    15% border opacity
║                             ║ -- More opaque than light
╚═════════════════════════════╝
```

---

## 📐 Spacing Scale

```
xs: 4px     ░░
sm: 8px     ░░░░
md: 12px    ░░░░░░
lg: 16px    ░░░░░░░░
xl: 20px    ░░░░░░░░░░
2xl: 24px   ░░░░░░░░░░░░
3xl: 32px   ░░░░░░░░░░░░░░░░
4xl: 40px   ░░░░░░░░░░░░░░░░░░░░

Gaps:
gap-uniform-sm: 16px (--spacing-lg)
gap-uniform-md: 24px (--spacing-2xl)
gap-uniform-lg: 32px (--spacing-3xl)
```

---

## 📱 Layout Structure

### Standard Page Layout

```
┌─────────────────────────────────────────┐
│  NAVIGATION (sticky, nav-wrapper)       │ <- Height: auto
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  SECTION WRAPPER                │   │ <- section-wrapper
│  │                                 │   │
│  │  ┌───────────────────────────┐  │   │
│  │  │   SECTION CONTENT         │  │   │ <- section-content
│  │  │   (max-width: 1280px)     │  │   │    (with padding)
│  │  │                           │  │   │
│  │  └───────────────────────────┘  │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  SECTION WRAPPER                │   │
│  │  ┌───────────────────────────┐  │   │
│  │  │   SECTION CONTENT         │  │   │
│  │  │   (max-width: 1280px)     │  │   │
│  │  │                           │  │   │
│  │  └───────────────────────────┘  │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│  FOOTER (footer-wrapper)                │
└─────────────────────────────────────────┘

class="page-wrapper"
  └─ Navigation
  └─ main.page-content
     ├─ div.section-wrapper
     │  └─ div.section-content
     └─ div.section-wrapper
        └─ div.section-content
  └─ Footer
```

---

## 🎯 Component Grid

### Card Grid (Dashboard Stats)

```
┌──────────┬──────────┬──────────┬──────────┐  Spacing: gap-uniform-md
│ Card 1   │ Card 2   │ Card 3   │ Card 4   │  (24px between cards)
├──────────┼──────────┼──────────┼──────────┤
│  Value   │  Value   │  Value   │  Value   │
│   100    │   250    │   75     │   120    │
└──────────┴──────────┴──────────┴──────────┘

Mobile:   1 column
Tablet:   2 columns
Desktop:  4 columns
```

---

## 🎬 Interactions & States

### Button States

```
DEFAULT:
[  Primary Button  ]
Background: #3B82F6, Text: White

HOVER:
[  Primary Button  ] ✨ (with blue glow)
Background: #60A5FA, Box-shadow: blue glow

ACTIVE:
[  Primary Button  ]
Scale: 0.95 (slightly pressed)

DISABLED:
[  Primary Button  ] (grayed out)
Opacity: 0.5, Pointer: not-allowed
```

### Input States

```
NORMAL:
[              ]
Border: #333333, Background: #1A1A1A

FOCUS:
[  |            ]
Border: #3B82F6, Background: #2A2A2A
Box-shadow: 0 0 0 3px rgba(59,130,246,0.1)

ERROR (if implemented):
[  |            ]
Border: #EF4444, Background: #2A2A2A
```

---

## 📊 Common Layouts

### Two Column Card Layout

```
┌─────────────────────────────────────────────────────┐
│  Title (heading-lg)                                 │
│                                                     │
│  Description (body-md)                              │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌────────────────────┐  ┌────────────────────┐    │
│  │  CARD 1            │  │  CARD 2            │    │
│  │  ─────────────────  │  │  ─────────────────  │    │
│  │  Content with      │  │  Content with      │    │
│  │  proper spacing    │  │  proper spacing    │    │
│  │  and typography    │  │  and typography    │    │
│  │                    │  │                    │    │
│  └────────────────────┘  └────────────────────┘    │
│                                                     │
└─────────────────────────────────────────────────────┘

grid-cols-1 md:grid-cols-2 gap-uniform-md
```

### Form Layout

```
┌───────────────────────────────────────┐
│  Form Title (heading-md)              │
│  Form description (body-sm)           │
├───────────────────────────────────────┤
│                                       │
│  Field Label (body-xs)                │
│  ┌─────────────────────────────────┐  │
│  │  Input field                    │  │
│  └─────────────────────────────────┘  │
│  Helper text (body-xs, tertiary)      │
│                                       │
│  Field Label (body-xs)                │
│  ┌─────────────────────────────────┐  │
│  │  Input field                    │  │
│  └─────────────────────────────────┘  │
│                                       │
│  ┌─────────────────────────────────┐  │
│  │     Primary Button              │  │
│  └─────────────────────────────────┘  │
│                                       │
└───────────────────────────────────────┘

max-w-md mx-auto
```

---

## ✨ Visual Effects

### Glass Effect

```
Light Effect:
    50% opacity
    20px blur
    10% border opacity
    Subtle and elegant

Medium Effect:
    60% opacity
    24px blur
    15% border opacity
    More opaque, better readability
```

### Hover Transitions

```
Duration: 300ms (--transition-normal)
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - Background color
  - Border color
  - Box shadow
  - Transform (scale)

Examples:
  - Cards: bg, border change
  - Buttons: bg, shadow, scale
  - Text: color change
```

---

## 🎯 Accessibility Notes

- ✅ High contrast ratios maintained
- ✅ Focus states clearly visible
- ✅ Semantic HTML preserved
- ✅ Proper heading hierarchy
- ✅ Button and link distinctions clear
- ✅ Color not sole indicator of status

---

## 📐 Responsive Breakpoints

```
Mobile:          0px - 640px
Tablet:          641px - 1024px
Desktop:         1025px+

Classes:
.grid-cols-1         <- Mobile (1 column)
.md:grid-cols-2      <- Tablet (2 columns)
.lg:grid-cols-3      <- Desktop (3 columns)

Padding adjusts at breakpoints:
Mobile:   px-6 (24px)
Tablet:   px-8 (32px)
Desktop:  px-12 (48px)
```

---

**This visual guide should be referenced when creating new components or modifying existing ones.**

Last Updated: December 21, 2025
