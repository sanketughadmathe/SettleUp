# Expense Splitting App - Design System

## Design Philosophy

**Good design is as little design as possible.** This expense splitting app prioritizes functionality, clarity, and ease of use. Every element serves a purpose. No unnecessary decoration.

---

## Color System

### Neutral Colors (HSL Format)

#### Dark Mode (Primary)
```css
:root {
  /* Backgrounds - Progressive depth */
  --bg-darkest: hsl(220, 15%, 8%);      /* #13151A - Base canvas */
  --bg-dark: hsl(220, 15%, 10%);         /* #17191F - Cards, elevated */
  --bg-base: hsl(220, 15%, 13%);         /* #1D2026 - Modals, highest */
  
  /* Text - Hierarchy through lightness */
  --text-primary: hsl(220, 15%, 95%);    /* #F0F1F3 - Headings, important */
  --text-secondary: hsl(220, 15%, 70%);  /* #A8ACB5 - Body text */
  --text-tertiary: hsl(220, 15%, 50%);   /* #777B87 - Metadata, labels */
  
  /* Borders & Dividers */
  --border-light: hsl(220, 15%, 18%);    /* #262A33 - Subtle dividers */
  --border-base: hsl(220, 15%, 22%);     /* #2F3340 - Card borders */
}
```

#### Light Mode (Alternative)
```css
[data-theme="light"] {
  /* Backgrounds */
  --bg-darkest: hsl(220, 15%, 98%);      /* #F9FAFB - Base canvas */
  --bg-dark: hsl(220, 15%, 100%);        /* #FFFFFF - Cards, elevated */
  --bg-base: hsl(220, 15%, 96%);         /* #F3F4F6 - Modals */
  
  /* Text */
  --text-primary: hsl(220, 15%, 12%);    /* #1A1D24 - Headings */
  --text-secondary: hsl(220, 15%, 35%);  /* #4D5361 - Body text */
  --text-tertiary: hsl(220, 15%, 55%);   /* #7D8190 - Metadata */
  
  /* Borders */
  --border-light: hsl(220, 15%, 90%);    /* #E3E5E8 */
  --border-base: hsl(220, 15%, 85%);     /* #D1D4D9 */
}
```

### Brand/Primary Color

**Purpose:** Call-to-action buttons, links, active states

```css
:root {
  /* Primary - Vibrant blue for energy and trust */
  --primary-50: hsl(215, 100%, 95%);     /* #EBF4FF - Backgrounds */
  --primary-100: hsl(215, 100%, 90%);    /* #D6E9FF - Hover bg */
  --primary-400: hsl(215, 100%, 60%);    /* #3D9EFF - Hover state */
  --primary-500: hsl(215, 100%, 55%);    /* #1A8FFF - Base action */
  --primary-600: hsl(215, 100%, 48%);    /* #0075E6 - Active/pressed */
  
  /* Simplified usage */
  --color-primary: var(--primary-500);
  --color-primary-hover: var(--primary-400);
  --color-primary-active: var(--primary-600);
}
```

### Semantic Colors

**Purpose:** User feedback, status indicators

```css
:root {
  /* Success - Green for positive balances, confirmations */
  --success-50: hsl(142, 70%, 95%);      /* #E8F9F0 */
  --success-500: hsl(142, 70%, 45%);     /* #22C55E - Base */
  --success-600: hsl(142, 70%, 40%);     /* #16A34A - Darker */
  
  /* Error - Red for negative balances, errors */
  --error-50: hsl(0, 85%, 95%);          /* #FEE8E8 */
  --error-500: hsl(0, 85%, 55%);         /* #EF4444 - Base */
  --error-600: hsl(0, 85%, 48%);         /* #DC2626 - Darker */
  
  /* Warning - Amber for alerts */
  --warning-50: hsl(38, 95%, 95%);       /* #FEF4E6 */
  --warning-500: hsl(38, 95%, 55%);      /* #F59E0B - Base */
  --warning-600: hsl(38, 95%, 48%);      /* #D97706 - Darker */
  
  /* Info - Neutral blue */
  --info-500: hsl(200, 95%, 50%);        /* #06B6D4 */
}
```

### Category Colors

**Purpose:** Expense categories - muted, distinguishable

```css
:root {
  --category-food: hsl(25, 80%, 60%);        /* #F2994A - Orange */
  --category-transport: hsl(210, 75%, 55%);  /* #3B82F6 - Blue */
  --category-entertainment: hsl(270, 65%, 60%); /* #A855F7 - Purple */
  --category-shopping: hsl(330, 75%, 62%);   /* #EC4899 - Pink */
  --category-bills: hsl(45, 90%, 60%);       /* #FCD34D - Yellow */
  --category-other: hsl(220, 15%, 55%);      /* #71748A - Gray */
}
```

---

## Typography

### Font Stack

```css
:root {
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
                 'Helvetica Neue', Arial, sans-serif;
  --font-family-mono: 'SF Mono', Monaco, 'Cascadia Code', 'Courier New', monospace;
}
```

### Font Sizes

**Base: 16px** - Optimized for readability

```css
:root {
  /* Core sizes (use these 90% of the time) */
  --text-xs: 0.75rem;      /* 12px - Fine print, metadata */
  --text-sm: 0.875rem;     /* 14px - Secondary text */
  --text-base: 1rem;       /* 16px - Body text, inputs */
  --text-lg: 1.125rem;     /* 18px - Subheadings */
  --text-xl: 1.5rem;       /* 24px - Section headings */
  --text-2xl: 2rem;        /* 32px - Page titles */
  --text-3xl: 3rem;        /* 48px - Hero/marketing */
}
```

### Font Weights

```css
:root {
  --font-normal: 400;      /* Body text */
  --font-medium: 500;      /* Emphasis, buttons */
  --font-semibold: 600;    /* Subheadings */
  --font-bold: 700;        /* Headings, important */
}
```

### Line Heights

```css
:root {
  --leading-tight: 1.25;   /* Large headings */
  --leading-normal: 1.5;   /* Body text */
  --leading-relaxed: 1.75; /* Long-form content */
}
```

### Typography Usage

```css
/* Page Title */
.page-title {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--text-primary);
  line-height: var(--leading-tight);
}

/* Section Heading */
.section-heading {
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  line-height: var(--leading-tight);
}

/* Body Text */
.body {
  font-size: var(--text-base);
  font-weight: var(--font-normal);
  color: var(--text-secondary);
  line-height: var(--leading-normal);
}

/* Label/Metadata */
.label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--text-tertiary);
  line-height: var(--leading-normal);
}

/* Small/Caption */
.caption {
  font-size: var(--text-xs);
  font-weight: var(--font-normal);
  color: var(--text-tertiary);
  line-height: var(--leading-normal);
}
```

---

## Spacing System

**Base unit: 4px** - All spacing values divisible by 4

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
}
```

### Spacing Usage Guidelines

- **Tight spacing:** Related items (icon + text) → `--space-2` (8px)
- **Standard spacing:** Form fields, list items → `--space-4` (16px)
- **Comfortable spacing:** Between sections → `--space-8` (32px)
- **Generous spacing:** Page margins → `--space-12` (48px)

---

## Depth & Shadows

### Shadow System

```css
:root {
  /* Subtle depth for cards */
  --shadow-sm: 
    inset 0 1px 0 hsl(220, 15%, 18%),
    0 1px 2px hsla(220, 15%, 0%, 0.1);
  
  /* Standard cards, dropdowns */
  --shadow-md: 
    inset 0 1px 0 hsl(220, 15%, 18%),
    0 4px 8px hsla(220, 15%, 0%, 0.15),
    0 2px 4px hsla(220, 15%, 0%, 0.1);
  
  /* Modals, popovers */
  --shadow-lg: 
    inset 0 1px 0 hsl(220, 15%, 18%),
    0 12px 24px hsla(220, 15%, 0%, 0.2),
    0 4px 8px hsla(220, 15%, 0%, 0.15);
  
  /* Highlight for depth (top border glow) */
  --highlight: hsl(220, 15%, 20%);
}
```

### Layering with Background Colors

```css
/* Bottom layer - Page background */
.page-bg {
  background: var(--bg-darkest);
}

/* Middle layer - Cards */
.card {
  background: var(--bg-dark);
  border: 1px solid var(--border-base);
  box-shadow: var(--shadow-sm);
}

/* Top layer - Modals */
.modal {
  background: var(--bg-base);
  border: 1px solid var(--border-base);
  box-shadow: var(--shadow-lg);
}
```

---

## Border Radius

```css
:root {
  --radius-sm: 0.25rem;   /* 4px - Badges, tags */
  --radius-md: 0.5rem;    /* 8px - Buttons, inputs */
  --radius-lg: 0.75rem;   /* 12px - Cards */
  --radius-xl: 1rem;      /* 16px - Modals */
  --radius-full: 9999px;  /* Circular avatars, pills */
}
```

---

## Component Design Specifications

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: var(--color-primary);
  color: white;
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: var(--color-primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px hsla(215, 100%, 55%, 0.3);
}

.btn-primary:active {
  background: var(--color-primary-active);
  transform: translateY(0);
}

/* Secondary Button */
.btn-secondary {
  background: var(--bg-dark);
  color: var(--text-primary);
  border: 1px solid var(--border-base);
  /* Same padding and sizing as primary */
}

.btn-secondary:hover {
  background: var(--bg-base);
  border-color: var(--text-tertiary);
}

/* Social Auth Button - Google */
.btn-google {
  background: white;
  color: hsl(0, 0%, 25%);
  border: 1px solid hsl(0, 0%, 87%);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-google:hover {
  background: hsl(0, 0%, 98%);
  box-shadow: 0 2px 8px hsla(0, 0%, 0%, 0.1);
}

.btn-google img {
  width: 18px;
  height: 18px;
}
```

### Input Fields

```css
.input {
  background: var(--bg-darkest);
  color: var(--text-primary);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-base);
  line-height: var(--leading-normal);
  transition: all 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px hsla(215, 100%, 55%, 0.1);
}

.input::placeholder {
  color: var(--text-tertiary);
}

/* Input with Label */
.input-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.input-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--text-secondary);
}
```

### Cards

```css
.card {
  background: var(--bg-dark);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}

.card:hover {
  border-color: var(--border-light);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

/* Group Card */
.group-card {
  /* Base card styles */
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  cursor: pointer;
}

.group-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.group-card-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
}

.group-card-members {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-3);
}
```

### Avatars

```css
.avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  overflow: hidden;
  border: 2px solid var(--border-base);
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Initials Fallback */
.avatar-initials {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: white;
  /* Background set dynamically based on user */
}

/* Size variants */
.avatar-sm { width: 32px; height: 32px; }
.avatar-md { width: 40px; height: 40px; }
.avatar-lg { width: 56px; height: 56px; }
.avatar-xl { width: 80px; height: 80px; }
```

### Modals

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: hsla(220, 15%, 8%, 0.8);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  z-index: 1000;
}

.modal {
  background: var(--bg-base);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  padding: var(--space-6);
  border-bottom: 1px solid var(--border-light);
}

.modal-title {
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
}

.modal-body {
  padding: var(--space-6);
}

.modal-footer {
  padding: var(--space-6);
  border-top: 1px solid var(--border-light);
  display: flex;
  gap: var(--space-3);
  justify-content: flex-end;
}
```

### Toast Notifications

```css
.toast {
  position: fixed;
  bottom: var(--space-6);
  right: var(--space-6);
  background: var(--bg-base);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-lg);
  padding: var(--space-4) var(--space-6);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-width: 300px;
  z-index: 2000;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.toast-success {
  border-left: 4px solid var(--success-500);
}

.toast-error {
  border-left: 4px solid var(--error-500);
}

.toast-warning {
  border-left: 4px solid var(--warning-500);
}

.toast-info {
  border-left: 4px solid var(--info-500);
}
```

### Category Badges

```css
.category-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.category-food {
  background: hsla(25, 80%, 60%, 0.15);
  color: var(--category-food);
}

.category-transport {
  background: hsla(210, 75%, 55%, 0.15);
  color: var(--category-transport);
}

/* Repeat for each category */
```

### Balance Display

```css
.balance-positive {
  color: var(--success-500);
  font-weight: var(--font-semibold);
}

.balance-negative {
  color: var(--error-500);
  font-weight: var(--font-semibold);
}

.balance-zero {
  color: var(--text-tertiary);
}
```

---

## Layout Structure

### Page Container

```css
.page {
  min-height: 100vh;
  background: var(--bg-darkest);
  color: var(--text-secondary);
  font-family: var(--font-family);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-6);
}

/* Mobile adjustments */
@media (max-width: 768px) {
  .container {
    padding: var(--space-4);
  }
}
```

### Grid Layouts

```css
/* Group Grid */
.groups-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--space-6);
}

/* Two-Column Layout (Group Detail) */
.two-column {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--space-8);
}

@media (max-width: 1024px) {
  .two-column {
    grid-template-columns: 1fr;
  }
}
```

---

## Responsive Breakpoints

```css
:root {
  --breakpoint-sm: 640px;   /* Mobile landscape */
  --breakpoint-md: 768px;   /* Tablet */
  --breakpoint-lg: 1024px;  /* Desktop */
  --breakpoint-xl: 1280px;  /* Large desktop */
}
```

---

## Animation & Transitions

### Standard Transitions

```css
:root {
  --transition-fast: 0.15s ease;
  --transition-base: 0.2s ease;
  --transition-slow: 0.3s ease;
}

/* Apply to interactive elements */
.interactive {
  transition: all var(--transition-base);
}
```

### Micro-interactions

```css
/* Button press */
.btn:active {
  transform: scale(0.98);
}

/* Card hover lift */
.card:hover {
  transform: translateY(-2px);
}

/* Input focus */
.input:focus {
  transform: scale(1.01);
}
```

---

## Accessibility

### Focus States

```css
*:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
```

### Touch Targets

```css
/* Minimum 44x44px for touch */
.btn,
.avatar,
.icon-button {
  min-width: 44px;
  min-height: 44px;
}
```

---

## Dark Mode Toggle (Optional)

```css
.theme-toggle {
  background: var(--bg-dark);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-md);
  padding: var(--space-2);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
```

---

## Implementation Notes

### CSS Variables Setup

Place this at the root of your main CSS file:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  /* All color, spacing, typography variables */
}

html {
  font-size: 16px; /* Base for rem calculations */
}

body {
  font-family: var(--font-family);
  background: var(--bg-darkest);
  color: var(--text-secondary);
  line-height: var(--leading-normal);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

### Usage Philosophy

1. **Use fewer colors** - Stick to the defined palette
2. **Create hierarchy with lightness** - Not just size
3. **Space generously** - Elements need breathing room
4. **Keep transitions subtle** - 200ms is usually enough
5. **Test at actual size** - Don't design zoomed in

---

## Component Examples

### Login Page Layout

```
┌─────────────────────────────────────┐
│                                     │
│          [App Logo/Name]            │
│                                     │
│    ┌─────────────────────────┐    │
│    │   [Google Button]       │    │
│    └─────────────────────────┘    │
│                                     │
│         ──── OR ────                │
│                                     │
│    Email: [_____________]           │
│    Password: [_____________]        │
│                                     │
│    [Login Button]                   │
│                                     │
│    Don't have an account? Sign up   │
│                                     │
└─────────────────────────────────────┘
```

### Dashboard Layout

```
┌──────────────────────────────────────────────┐
│  [Logo]              [Avatar] User Name  [⋮] │
├──────────────────────────────────────────────┤
│                                              │
│  My Groups              [+ Create Group]     │
│                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │ Group 1  │ │ Group 2  │ │ Group 3  │   │
│  │ ●●●      │ │ ●●       │ │ ●●●●     │   │
│  │ +$50     │ │ -$20     │ │ $0       │   │
│  └──────────┘ └──────────┘ └──────────┘   │
│                                              │
└──────────────────────────────────────────────┘
```

### Group Detail Layout

```
┌────────────────────────────────────────────────────┐
│  ← Back    Trip to Goa            [⚙️ Settings]    │
├─────────────────────────┬──────────────────────────┤
│                         │                          │
│  [+ Add Expense]        │  Members (4)             │
│  [Settle Up]            │  ● Alice (You)           │
│                         │  ● Bob                   │
│  Expenses               │  ● Carol                 │
│  [All] Food Transport   │  ● Dave                  │
│                         │  [+ Add Member]          │
│  ┌──────────────────┐  │                          │
│  │ 🍔 Lunch         │  │  Balances                │
│  │ $40 • Bob paid   │  │  You owe Bob: $10        │
│  │ Split equally    │  │  Carol owes you: $15     │
│  └──────────────────┘  │                          │
│                         │  Settlements             │
│  ┌──────────────────┐  │  Alice paid Bob $20      │
│  │ 🚗 Taxi          │  │  2 days ago              │
│  │ $15 • You paid   │  │                          │
│  └──────────────────┘  │                          │
│                         │                          │
└─────────────────────────┴──────────────────────────┘
```

---

## Design Checklist

Before launching, verify:

- [ ] All colors use HSL format
- [ ] All spacing uses multiples of 4px
- [ ] Font sizes limited to 7 core sizes
- [ ] Buttons have hover/active states
- [ ] Inputs have focus states
- [ ] Cards have subtle shadows
- [ ] Avatars have fallback initials
- [ ] Touch targets minimum 44px
- [ ] Mobile responsive (320px+)
- [ ] Social auth buttons match brand guidelines
- [ ] Category colors distinguishable
- [ ] Balance colors clear (green/red)
- [ ] Modals have backdrop blur
- [ ] Toasts auto-dismiss
- [ ] Loading states visible
- [ ] Empty states designed
- [ ] Error messages helpful

---

## Final Thoughts

This design system prioritizes **clarity over decoration**. Every color, size, and spacing value has a purpose. The limited palette forces good hierarchy through lightness and weight, not endless variation.

**Remember:** 
- Design as little as possible
- Let content breathe
- Test with real data
- Ship and iterate

Good luck building! 🚀