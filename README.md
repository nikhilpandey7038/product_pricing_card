# Project 03 — Responsive Product Pricing Cards (Boardcraft)

A responsive, accessible SaaS pricing card section built with semantic HTML5, modern CSS Grid, and vanilla JavaScript.

## Features
- **Three Pricing Plans**: Starter, Pro (**Most Popular** floating pill ribbon), and Team (**Best Value** diagonal corner ribbon) with five distinct features each.
- **Monthly / Yearly Billing Toggle**: Accessible `<button>` elements with `aria-pressed`, a sliding pill indicator, and `aria-live` status updates.
- **Dynamic Price Attributes**: Prices are stored in `data-monthly` and `data-yearly` HTML attributes — no hardcoded numbers in JavaScript. Yearly plans save ~20% compared to monthly billing, with savings and monthly equivalents calculated dynamically.
- **Smooth Hover Effects & Reduced Motion**: Cards lift smoothly (`translateY(-6px)`) with deeper shadows on hover, and all transitions/transforms are disabled when `prefers-reduced-motion: reduce` is enabled.
- **Responsive Layout**: 3-column CSS Grid on screens `>= 800px`; stacks into a single column below `800px` with the **Popular** plan moved to the top (`order: -1`). Tested at `360px`, `768px`, and `1280px`.
- **Accessibility**: Semantic landmarks, skip link, keyboard-focus outlines, native `<details>` FAQ accordion, native `<dialog>` plan confirmation modal, and WCAG AA+ (`>= 4.5:1`) contrast across all text and controls.

## Files
- `index.html` — Semantic markup and plan data attributes
- `styles.css` — Design tokens, CSS Grid layout, ribbons, transitions, and responsive breakpoints
- `script.js` — Billing toggle logic, currency formatting, savings calculation, and demo modal interaction

## Run Locally
Open `index.html` directly in your browser or use the **Live Server** extension in VS Code.
