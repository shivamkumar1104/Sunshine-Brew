# Sunshine Brew Assets

Store website media assets in the appropriate subfolder:

- `images/` — Photos, hero banners, menu item photography, and backgrounds
- `icons/` — Custom SVG or PNG UI icons
- `logos/` — Brand wordmarks, emblems, and favicons

## Usage in React (Vite)

Import files directly in components so Vite bundles and optimizes them:

```jsx
import heroImg from '../assets/images/hero.jpg';
import brandLogo from '../assets/logos/logo.svg';
```
