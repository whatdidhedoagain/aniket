---
layout: ../../Layout.astro
title: Adding sine waves
summary: How two frequencies make a beat
date: "Oct 2026"
tags: [math, signals]
---


Two waves with frequencies close together drift in and out of phase. Add $\sin(4x)$ and $\sin(5x)$ and the result is

$$
2\sin\left(\frac{9x}{2}\right)\cos\left(\frac{x}{2}\right).
$$

```plot
sin(4*x)+sin(5*x)
```

At $x=\pi$ the cosine factor reaches zero. Around that point the two waves nearly cancel each other out.
