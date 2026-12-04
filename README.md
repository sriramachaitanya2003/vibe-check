# The 2027 5-Element Vibe Check (Standalone Folder)

This folder is completely isolated from the main Moonlight Voyages web app (`src/`) so you can preview the game and drop in your generated artwork before deciding where to embed it inside the site.

## How to Preview Standalone Right Now
- Open `five-element-vibe-check/index.html` directly in any browser (or serve this folder locally via VS Code Live Server / `npx serve`).
- Until your custom illustrations/photos are placed in `assets/`, the game automatically renders warm film-postcard SVG placeholders (with zero text on the 35 round cards) and exports a crisp `1080 × 1920 px` PNG wallpaper card on click.

## Dropping In Your 35 Cards (`1:1`) & 5 Wallpapers (`9:16`)

Place `.png`, `.jpg`, `.jpeg`, or `.webp` files in the folders below (`r1 earth.png` or `r1-earth.png` both work automatically):

### 1. Playable Round Cards (`assets/cards/`)
Square (`1:1`), **no text on images**:

- **Round 1 (`Which morning catches your eye first?`):** `r1-earth.png`, `r1-water.png`, `r1-fire.png`, `r1-air.png`, `r1-aether.png`
- **Round 2 (`Where do you want to drop into?`):** `r2-earth.png`, `r2-water.png`, `r2-fire.png`, `r2-air.png`, `r2-aether.png`
- **Round 3 (`Which light pulls you in?`):** `r3-earth.png`, `r3-water.png`, `r3-fire.png`, `r3-air.png`, `r3-aether.png`
- **Round 4 (`Which pace feels good right now?`):** `r4-earth.png`, `r4-water.png`, `r4-fire.png`, `r4-air.png`, `r4-aether.png`
- **Round 5 (`Which quiet looks inviting?`):** `r5-earth.png`, `r5-water.png`, `r5-fire.png`, `r5-air.png`, `r5-aether.png`
- **Round 6 (`Which doorway would you walk through?`):** `r6-earth.png`, `r6-water.png`, `r6-fire.png`, `r6-air.png`, `r6-aether.png`
- **Round 7 (`What do you want in your hands right now?`):** `r7-earth.png`, `r7-water.png`, `r7-fire.png`, `r7-air.png`, `r7-aether.png`

### 2. Final Reveal Phone Wallpapers (`assets/wallpapers/`)
Vertical (`9:16`, `1080 × 1920 px` or `1170 × 2532 px`), keeping the **top 30%** calm for the lock-screen clock:

- `earth.png` (or `earth.jpg`)
- `water.png` (or `water.jpg`)
- `fire.png` (or `fire.jpg`)
- `air.png` (or `air.jpg`)
- `aether.png` (or `aether.jpg`)

## Plugging Into the Main Website Later
When you are ready to add this to Moonlight Voyages (e.g., inside Discovery, First Light 2027, Moon Seekers, or a dedicated route):
1. Move `vibeCheckData.ts` and `FiveElementVibeCheck.tsx` into `src/`.
2. Copy `assets/cards/` and `assets/wallpapers/` into `public/vibe-check/`.
3. Wire `<FiveElementVibeCheck />` to the chosen route or space.
