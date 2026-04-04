# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static portfolio website hosted on GitHub Pages. Pure HTML5 and CSS3 — no build tools, no package managers, no frameworks.

## Development

Edit [index.html](index.html) and [style.css](style.css) directly. To preview locally, open `index.html` in a browser or use a simple HTTP server:

```bash
python3 -m http.server 8000
```

## Deployment

Pushing to `main` triggers the GitHub Actions workflow ([.github/workflows/static.yml](.github/workflows/static.yml)), which deploys the site to GitHub Pages automatically. No manual build step needed.

## Conventions

- Use semantic HTML5 elements for structure
- All styles go in `style.css`
- Follow responsive web design principles
- Do not minify — keep code readable