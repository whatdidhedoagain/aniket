---
layout: ../../Layout.astro
title: Pixel Sunset
summary: A tiny landscape drawn with JavaScript
date: "Dec 2026"
---


<canvas width="432" height="104" aria-label="Pixel sunset over a mountain lake"></canvas>
<script src="../../landscape.js"></script>

The landscape starts with a gradient and a disk of sunlight. Each ridge connects a handful of points, with a little random variation at every pixel. A fixed seed keeps the trees in the same place on every visit.

[View the JavaScript source](/landscape.js)
