# KodNest Premium Build System - Components

## Overview
This directory contains all reusable components that follow the KodNest design philosophy of being calm, intentional, coherent, and confident.

## Component Categories

### Layout Components
- `layout.html` - The main layout structure following the global pattern: [Top Bar] → [Context Header] → [Primary Workspace + Secondary Panel] → [Proof Footer]

### UI Components
- Buttons (primary, secondary, success, warning)
- Cards with subtle borders
- Input fields with clean styling
- Checkboxes with consistent styling
- Status badges

### Style Components
- Design tokens (CSS variables for colors, spacing, typography)
- Base styles (typography, resets, utilities)
- Component styles (buttons, forms, cards)

## Usage Guidelines

### Colors
- Use maximum 4 colors across the entire system
- Background: #F7F6F3 (off-white)
- Primary text: #111111
- Accent: #8B0000 (deep red)
- Success: muted green
- Warning: muted amber

### Spacing
- Use only the defined spacing scale: 8px, 16px, 24px, 40px, 64px
- Never use random spacing values like 13px, 27px, etc.

### Typography
- Headings: Serif font (Georgia, Times New Roman)
- Body: Clean sans-serif (system fonts)
- Font sizes: 14px, 16px, 18px, 24px, 32px, 48px
- Line heights: 1.6 for body, 1.3 for headings

### Interactions
- Transitions: 150–200ms, ease-in-out, no bounce
- Consistent hover effects
- Clear focus states