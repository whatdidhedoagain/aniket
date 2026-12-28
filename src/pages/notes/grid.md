---
layout: ../../Layout.astro
title: Grid paper in CSS
summary: Drawing a grid with two gradients
date: "Sep 2026"
tags: [css, design]
---


Each gradient draws one line. Rotate the second by 90 degrees and repeat both at the same interval.

```css
.grid {
  background: linear-gradient(gray 1px, transparent 1px),
              linear-gradient(90deg, gray 1px, transparent 1px);
  background-size: 32px 32px;
}
```
