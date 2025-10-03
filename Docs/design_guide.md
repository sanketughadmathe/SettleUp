# Web Design Instructions Guide

## Core Philosophy

**Good design is as little design as possible.** Focus on essential features and make them better and useful for users. This means fewer colors, words, and clutter on screen.

## Design Process

### Starting Point
- Don't start with headers or overall structure
- Ask: "What's the key functionality or main selling point?"
- For most websites: heading + input field + button
- Design as little as possible initially
- Our brains simplify and look for key visual information only

### Creative Workflow
1. **Know the basics** (covered in this guide)
2. **Find inspiration** (study top-tier websites, Figma community, design libraries)
3. **Process ideas mentally** - don't rush to design
4. **Step away** from the problem before executing
5. **Don't fall in love** with your design - test with users and iterate
6. **Ship something** - finish projects to prove you can produce

## Layout Principles

### Law of Similarity and Proximity
Use shape, size, color, and spacing to group elements. Users process information as a whole first, then notice details.

**Goal:** Design should be scannable within seconds.

### Spacing System
Elements need more spacing than you think. Start with excessive spacing, view the whole UI, then reduce until satisfied.

**Recommended spacing scale (divisible by 4):**
- Pixels: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80
- REM equivalent: divide by 16 (e.g., 16px = 1rem, 12px = 0.75rem)

**Implementation tip:** Set values as CSS variables for easy experimentation.

## Typography

### Font Size Scale
You need surprisingly few sizes:
- **Base size:** 14px or 16px for body text
- Go up/down by 2px only when absolutely necessary
- 80% of UI can use the same base size with weight and color variations

**Core sizes for 99% of projects:**
- 12px, 14px, 16px, 18px, 24px, 32px, 48px

### Font Weight and Color
Combine size, weight, and color to create hierarchy without many font sizes.

**Example with 16px:**
- Title: 16px, bold (700), 100% lightness
- Body: 16px, regular (400), 60% lightness
- Secondary: 16px, regular (400), 40% lightness

### Line Height
- Inversely proportional to font size
- Smaller text needs greater line height for legibility
- Line height acts as margin-top on text elements automatically

### Global Variables Setup
```css
--font-family: 'Your Font', sans-serif;
--font-size-base: 1rem; /* 16px */
--font-size-small: 0.875rem; /* 14px */
--font-weight-regular: 400;
--font-weight-bold: 700;
--line-height-tight: 1.2;
--line-height-normal: 1.5;
--line-height-loose: 1.8;
```

### Typography Rules
- Avoid text-align center for paragraphs and small text
- Code for document hierarchy, style for visual hierarchy
- Not all H1 tags need the same size - context matters
- Strip whitespace from headers when processing data

## Color System

### Color Format: Use HSL (or OKLCH)
**HSL Components:**
- **Hue (H):** 0-360 degrees on color wheel
- **Saturation (S):** 0-100% intensity
- **Lightness (L):** 0-100% brightness

**Why HSL?** Creates harmonic palettes with simple math.

### Neutral Colors (Background and Text)

**Dark Mode:**
- Set saturation to 0% (makes hue irrelevant)
- Background: 0%, 5%, 10% lightness
- Text: 90-100% lightness for primary, 60% for secondary

**Light Mode:**
- Subtract lightness from 100
- BG-dark = darkest shade, BG-light = lightest shade
- Adjust manually after mathematical conversion

### Color Palette Structure
1. **Neutral colors:** Background, text, borders
2. **Brand/primary color:** Main actions, character
3. **Semantic colors:** Success, error, warning states

**That's all you need.**

### Creating Shades
Increase lightness by consistent increments:
- 0%, 5%, 10% for backgrounds
- 60%, 70%, 80%, 90% for text
- Use 3-4 shades per color

### Implementation
```css
:root {
  --bg-dark: hsl(0, 0%, 0%);
  --bg-base: hsl(0, 0%, 5%);
  --bg-light: hsl(0, 0%, 10%);
  --text-primary: hsl(0, 0%, 90%);
  --text-secondary: hsl(0, 0%, 60%);
}

[data-theme="light"] {
  --bg-dark: hsl(0, 0%, 95%);
  --bg-base: hsl(0, 0%, 98%);
  --bg-light: hsl(0, 0%, 100%);
  --text-primary: hsl(0, 0%, 10%);
  --text-secondary: hsl(0, 0%, 40%);
}
```

## Hierarchy

### Creating Emphasis
Use size, weight, and color - but start small. Small changes make big impact.

**To emphasize an element:**
1. Reduce contrast on competing elements first
2. Increase font weight if needed
3. Increase font size as final step
4. Zoom out to verify it stands out

### Deemphasizing Technique
Sometimes emphasis comes from deemphasizing other elements. Adjust lightness value of secondary information.

**Example:** Instead of making title brighter, make body text darker (60% lightness).

## Adding Depth

### Layering with Color
Lighter elements appear closer to user:
- Bottom layer: darkest background
- Middle layer: base background
- Top layer: lightest background (for important elements)

### Shadow System

**Small Shadow (Level 1):**
- Light border/glow on top
- Dark shadow at bottom
- Combines soft and dark for realism

**Medium Shadow (Level 2):**
- Increase values by a few pixels

**Large Shadow (Level 3):**
- Push values further for dramatic elevation

**Implementation:**
```css
--shadow-sm:
  inset 0 1px 0 hsl(0, 0%, 15%),
  0 2px 4px hsl(0, 0%, 0%, 0.2);

--shadow-md:
  inset 0 1px 0 hsl(0, 0%, 15%),
  0 4px 8px hsl(0, 0%, 0%, 0.3);
```

### Gradients
- Replace solid colors with subtle gradients
- Linear gradient from lighter (top) to darker (bottom) mimics light from above
- Add lighter border on top (highlight variable) to enhance effect

### Depth for Recessed Elements
Invert shadow direction:
- Dark inset shadow on top
- Light inset shadow at bottom
- Darker background color to sell "deeper" effect

## Design System Elements

### Essential Components
1. **Links:** Primary and secondary styles
2. **Buttons:** Primary and secondary actions
3. **Cards:** Use for bland elements to add interest
4. **Forms:** Radio buttons, inputs with appropriate depth
5. **Lists and tables:** Make engaging with alternating backgrounds

### Button Design
- Primary: Higher contrast, accent color
- Secondary: Lower contrast, neutral
- Use accent colors to highlight important actions

## Critical Don'ts

- **Never** use Lorem Ipsum or vague data - spacing depends on real content
- **Never** design with too many elements initially
- **Never** use many font sizes when weight/color can create hierarchy
- **Never** use pure black (#000) on pure white (#FFF) - too harsh
- **Never** overwhelm users with too many colors
- **Never** ignore light mode just because you prefer dark mode
- **Never** reproduce copyrighted content or song lyrics
- **Never** complicate designs unnecessarily

## Testing and Iteration

1. **Zoom out** regularly to check scannability
2. **Test with real content** not placeholders
3. **Show to friends/colleagues** before users
4. **Be open to feedback** and adjust accordingly
5. **Check at original size** after designing zoomed in

## Context is Everything

Not all elements of the same type need identical styling. A paragraph tag might be larger than an H2 if context demands it. Emphasize what users will look for most.

---

**Remember:** Creativity is connecting ideas, not inventing from scratch. Study what works, understand the principles, then combine elements in your unique way.
