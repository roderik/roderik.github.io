---
name: Programming Journal
description: A reading-first journal illustrated like a home computing manual.
colors:
  paper: "light-dark(#fcfaf6, #202023)"
  ink: "light-dark(#201f1e, #f9f5ee)"
  secondary: "light-dark(#504d49, #d5d0ca)"
  muted: "light-dark(#6b665e, #b5b0a8)"
  signal: "light-dark(#ef601f, #ff8635)"
  accent: "light-dark(#af3d0b, #ffa16d)"
  rule: "light-dark(#dfdbd3, #454449)"
  tint: "light-dark(#f1ece4, #343337)"
typography:
  display:
    fontFamily: "'Figtree Variable', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(2.75rem, 5.65vw, 4.625rem)"
    fontWeight: 780
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Figtree Variable', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(1.65rem, 3.25vw, 2rem)"
    fontWeight: 750
    lineHeight: 1.14
    letterSpacing: "-0.035em"
  title:
    fontFamily: "'Figtree Variable', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(1.35rem, 2.4vw, 1.625rem)"
    fontWeight: 720
    lineHeight: 1.2
    letterSpacing: "-0.028em"
  body:
    fontFamily: "'Source Serif 4 Variable', Georgia, serif"
    fontSize: "clamp(1.1rem, 1.05rem + 0.3vw, 1.23rem)"
    fontWeight: 400
    lineHeight: 1.75
  interface:
    fontFamily: "'Figtree Variable', 'Helvetica Neue', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Figtree Variable', 'Helvetica Neue', sans-serif"
    fontSize: "0.9rem"
    fontWeight: 500
    lineHeight: 1.55
  code:
    fontFamily: "'SFMono-Regular', Consolas, 'Liberation Mono', monospace"
    fontSize: "0.95rem"
    lineHeight: 1.7
rounded:
  inline: "0.2rem"
  quote: "0.5rem"
  illustration: "0.65rem"
  block: "0.7rem"
spacing:
  gutter: "clamp(1.25rem, 5vw, 3rem)"
  small: "0.5rem"
  base: "1rem"
  row: "1.75rem"
  large: "2rem"
components:
  navigation:
    textColor: "{colors.secondary}"
    height: "2.75rem"
  navigation-current:
    textColor: "{colors.ink}"
  theme-switch:
    textColor: "{colors.ink}"
    size: "2.75rem"
  post-title:
    typography: "{typography.title}"
    textColor: "{colors.ink}"
  post-title-hover:
    textColor: "{colors.accent}"
  illustration:
    backgroundColor: "{colors.tint}"
    rounded: "{rounded.illustration}"
  archive-link:
    textColor: "{colors.accent}"
    height: "2.75rem"
  quotation:
    backgroundColor: "{colors.tint}"
    rounded: "{rounded.quote}"
    padding: "1.15em 1.4em"
---

# Programming journal

## Overview

The site pairs pixel illustrations with essays about building software. A desk introduces the author, and each new post gets its own small illustration. A narrow column keeps long articles readable.

## Colors

The paper and ink colors follow the active theme. Navigation and summaries use the secondary color. Dates and reading times use the muted color. Use signal orange for small marks and underlines. Use the higher-contrast accent for interactive text and focus outlines.

## Typography

Use Figtree for headings, navigation and dates, Source Serif 4 for long passages and monospace for code. Keep the largest type for the homepage greeting. Use tabular numerals for dates and measurements.

## Layout

The page is at most 65rem wide. Prose is at most 43rem wide. Both use the same fluid outer gutters.

At 47rem the introduction stacks above the desk. At 35rem the masthead keeps only the mark on the left, and each post thumbnail moves to the right of its title. Summaries use the full row below.

## Elevation & Depth

Single-pixel rules separate articles. The illustrations contain their own shading.

## Shapes

Keep small radii on thumbnails, quotations and code blocks. Keep the essay rows flush with their parent.

## Components

- Underline the current page in the masthead. Pair the theme switch with the appropriate day or night desk illustration.
- Show an 8:5 thumbnail, the date, reading time, title and summary in each essay row. Make the entire row clickable with a single link on the title.
- Keep links in prose underlined and use a 2px outline for keyboard focus. Use dark backgrounds and wrap long lines in multiline code examples.
- Keep screenshot controls operable by keyboard and link to the original image.

## Do's and Don'ts

- Use nearest-neighbor scaling for pixel art.
- Respect reduced motion for transitions and scrolling.
- Keep screenshots in their original proportions.
- Avoid raised cards and bright orange body text.
