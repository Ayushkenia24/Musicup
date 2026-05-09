# Musicup Music Player UI

Musicup is a production-ready, frontend-only React music player built for the frontend developer interview assignment. It uses local dummy JSON data, local cover artwork, and local MP3 files only. There is no backend, Firebase, Spotify API, or external music API.

## Quick Start

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Regenerate local cover thumbnails and MP3 demo assets:

```bash
npm run generate:assets
```

## Thumbnail SVG Location

All generated thumbnail SVG files are saved here:

```text
c:\Users\Ayush\Downloads\interview\Codex\src\assets\covers
```

The app imports these thumbnails through [src/data/songAssets.js](src/data/songAssets.js), which maps each file name from [src/data/songs.json](src/data/songs.json) to a Vite-built asset URL.

## Tech Stack

- ReactJS: component architecture and UI rendering.
- Vite: fast local dev server and optimized production builds.
- SCSS: scalable styling with variables, mixins, responsive breakpoints, and component-level styles.
- React-Bootstrap: accessible dropdowns, forms, tooltips, and offcanvas drawer.
- Bootstrap: baseline CSS required by React-Bootstrap.
- React Icons: consistent icon system without custom SVG complexity.
- React Router DOM: route-based pages for For You, Top Tracks, Favourites, and Recently Played.
- Context API: global player state and a single persistent audio engine.
- Framer Motion: page transitions, song-card animations, hover/tap motion, and gradient fades.
- localStorage: stores favourite songs, current song, volume, and playback progress.
- sessionStorage: stores last 10 recently played songs for the current browser session.

## Why This Stack Works Well For An Interview

This stack shows practical frontend judgment. React and Context API demonstrate state architecture without adding Redux for a project that does not need it. Vite keeps the developer experience fast. SCSS shows maintainable styling skill. React-Bootstrap proves the ability to use accessible UI primitives while still creating a custom premium visual system. Framer Motion demonstrates polish and interaction quality.

Alternatives:

- Zustand could replace Context API for global player state. Context is enough here because state scope is clear and small.
- CSS Modules could replace plain SCSS files. The current structure is easier to inspect quickly in an interview.
- Tailwind could speed up utility styling, but the assignment explicitly disallows Tailwind.
- A backend or Spotify API could provide real content, but the assignment requires dummy local JSON data only.

## Project Structure

```text
src/
  assets/
    covers/
    icons/
    songs/
  components/
    Loader/
    MobileMenu/
    Player/
    SearchBar/
    Sidebar/
    SongCard/
    SongList/
    UI/
  context/
    PlayerContext.jsx
  data/
    songAssets.js
    songs.json
  hooks/
    useDebounce.js
    useDominantColors.js
  layouts/
    AppLayout.jsx
    AppLayout.scss
  pages/
    Favourites.jsx
    ForYou.jsx
    LibraryPage.jsx
    RecentlyPlayed.jsx
    TopTracks.jsx
  routes/
    navigation.js
  styles/
    animations.scss
    global.scss
    mixins.scss
    variables.scss
  utils/
    time.js
  App.jsx
  index.scss
  main.jsx
```

## Start-To-End App Flow

The app starts in [src/main.jsx](src/main.jsx). React mounts [src/App.jsx](src/App.jsx), which wraps the whole application in `PlayerProvider` from [src/context/PlayerContext.jsx](src/context/PlayerContext.jsx). This is important because the audio object must not unmount when the user navigates between tabs.

[src/App.jsx](src/App.jsx) configures routes:

- `/for-you`
- `/top-tracks`
- `/favourites`
- `/recently-played`

Each route renders inside [src/layouts/AppLayout.jsx](src/layouts/AppLayout.jsx). The layout keeps the sidebar, song list panel, and player panel mounted around the current page. The player state lives above routing, so music continues playing during navigation.

The pages reuse [src/pages/LibraryPage.jsx](src/pages/LibraryPage.jsx). That file decides which songs to show:

- For You: full library.
- Top Tracks: sorted by popularity.
- Favourites: songs stored in localStorage.
- Recently Played: last 10 songs from sessionStorage.

The song list is rendered by [src/components/SongList/SongList.jsx](src/components/SongList/SongList.jsx), which handles search, loading skeletons, empty states, and animated filtering. Each song row is [src/components/SongCard/SongCard.jsx](src/components/SongCard/SongCard.jsx).

The right panel is [src/components/Player/Player.jsx](src/components/Player/Player.jsx). It reads the active song and controls from context, renders album art, progress, duration, previous/next, play/pause, volume, favourite toggle, and the more menu.

## File-By-File Explanation

### Root Files

[package.json](package.json)

Defines scripts and dependencies. `dev` starts Vite, `build` creates a production bundle, and `generate:assets` regenerates local thumbnails and MP3 demo files.

Alternative: CRA could scaffold React, but Vite is faster and more modern for interview assignments.

[vite.config.js](vite.config.js)

Configures Vite with the React plugin.

Alternative: Webpack offers deeper custom config, but Vite is simpler and more efficient for this app.

[postcss.config.cjs](postcss.config.cjs)

Stops Vite from reading a parent PostCSS config outside this project. This prevents unrelated Tailwind config from affecting the assignment.

[index.html](index.html)

The app shell. It sets the document title to Musicup and loads `/src/main.jsx`.

### App Entry

[src/main.jsx](src/main.jsx)

Imports Bootstrap CSS, global SCSS, and renders the app into `#root`.

[src/App.jsx](src/App.jsx)

Creates the route tree and wraps everything in `PlayerProvider`. Keeping the provider above routes is what makes playback persist across navigation.

### Context And State

[src/context/PlayerContext.jsx](src/context/PlayerContext.jsx)

This is the core of the project. It creates one `Audio` instance with `useRef`, stores the current song, play state, progress, duration, volume, favourites, and recently played songs.

Important behavior:

- `playSong` switches songs and starts playback.
- `togglePlay` controls play/pause.
- `seek` updates audio current time.
- `setVolume` persists volume.
- `nextSong` and `previousSong` wrap around the library.
- `toggleFavourite` saves favourite IDs to localStorage.
- `addRecentlyPlayed` saves the last 10 unique tracks to sessionStorage.
- Route navigation does not reset playback because the audio instance is not inside a route page.

Alternative: Zustand could reduce provider boilerplate. Context API is preferred here because it is built into React and demonstrates fundamentals.

Interview advantage: this file shows understanding of global state, browser storage, media events, cleanup, and avoiding unmount-related audio bugs.

### Data And Assets

[src/data/songs.json](src/data/songs.json)

Contains the required dummy JSON structure:

```json
{
  "title": "Viva La Vida",
  "thumbnail": "viva-la-vida.svg",
  "musicUrl": "viva-la-vida.mp3",
  "duration": "5:32",
  "artistName": "Coldplay"
}
```

It also includes IDs, popularity scores, and palettes for UI behavior.

[src/data/songAssets.js](src/data/songAssets.js)

Uses Vite `import.meta.glob` to turn local asset filenames into usable URLs. This keeps JSON clean while still allowing Vite to bundle assets correctly.

Alternative: manually importing every image and audio file would work, but it is repetitive and easier to break as the library grows.

[src/assets/covers](src/assets/covers)

Stores all generated SVG cover thumbnails.

[src/assets/songs](src/assets/songs)

Stores generated local MP3 files used by the audio player.

[src/assets/icons](src/assets/icons)

Stores the local user avatar SVG.

[scripts/generate-assets.mjs](scripts/generate-assets.mjs)

Generates cover SVGs, MP3 files, and avatar artwork. The dark circle artifact in the thumbnails was removed here by replacing the black decorative circle with a subtle light overlay.

Alternative: static hand-made images could be committed directly. The generator is better for an interview because it proves asset automation and keeps the local library reproducible.

### Layout

[src/layouts/AppLayout.jsx](src/layouts/AppLayout.jsx)

The main application frame. It contains:

- Dynamic gradient background.
- Mobile topbar.
- Sidebar.
- Route-based song list panel.
- Persistent player panel.
- Mobile song-list drawer.
- Mobile mini player.

It uses `useDominantColors` to update CSS variables from the active album cover.

[src/layouts/AppLayout.scss](src/layouts/AppLayout.scss)

Defines the main responsive system:

- Desktop: wide premium 3-column layout.
- Laptop: tighter 3-column layout.
- Tablet: compact layout with icon sidebar.
- Phone: drawer navigation, drawer song list, and main player.

Interview advantage: the CSS is not a single stretched design. Each breakpoint has a deliberate layout strategy.

### Components

[src/components/Sidebar/Sidebar.jsx](src/components/Sidebar/Sidebar.jsx)

Renders Musicup branding, navigation links, active tab indicator, and profile avatar.

[src/components/Sidebar/Sidebar.scss](src/components/Sidebar/Sidebar.scss)

Styles the sidebar. On tablet it becomes an icon-focused compact rail, saving space while keeping navigation visible.

[src/components/MobileMenu/MobileMenu.jsx](src/components/MobileMenu/MobileMenu.jsx)

Uses React-Bootstrap Offcanvas for mobile navigation.

Alternative: a custom drawer could be hand-written, but Offcanvas gives accessibility and focus behavior quickly.

[src/components/SearchBar/SearchBar.jsx](src/components/SearchBar/SearchBar.jsx)

Renders the search input and clear button.

[src/components/SongList/SongList.jsx](src/components/SongList/SongList.jsx)

Handles route-specific song display, debounced search, skeleton loading, empty states, and animated filtering.

[src/components/SongCard/SongCard.jsx](src/components/SongCard/SongCard.jsx)

Renders a single song row with thumbnail, title, artist, duration, active state, play affordance, and more menu.

[src/components/Player/Player.jsx](src/components/Player/Player.jsx)

The main player UI. It renders the large album art, current track info, progress bar, playback controls, volume control, favourite toggle, and dropdown menu.

[src/components/Player/MobileMiniPlayer.jsx](src/components/Player/MobileMiniPlayer.jsx)

Fixed bottom player for phone screens. It keeps playback controls available while the main player or song drawer is being used.

[src/components/Loader/Loader.jsx](src/components/Loader/Loader.jsx)

Skeleton loading rows. This creates a smoother perceived loading experience even though the data is local.

[src/components/UI/BrandLogo.jsx](src/components/UI/BrandLogo.jsx)

Reusable Musicup brand mark and text. This avoids duplicated brand markup across sidebar, topbar, and mobile drawer.

[src/components/UI/IconButton.jsx](src/components/UI/IconButton.jsx)

Reusable circular icon button with Framer Motion hover/tap animation and React-Bootstrap tooltip support.

[src/components/UI/EmptyState.jsx](src/components/UI/EmptyState.jsx)

Reusable empty state for no favourites, no recently played songs, and no search results.

### Pages

[src/pages/ForYou.jsx](src/pages/ForYou.jsx)

Renders the full song library.

[src/pages/TopTracks.jsx](src/pages/TopTracks.jsx)

Renders the highest popularity songs.

[src/pages/Favourites.jsx](src/pages/Favourites.jsx)

Renders songs saved in localStorage.

[src/pages/RecentlyPlayed.jsx](src/pages/RecentlyPlayed.jsx)

Renders songs saved in sessionStorage for the current browser session.

[src/pages/LibraryPage.jsx](src/pages/LibraryPage.jsx)

Shared page logic for all four library views. This avoids duplicating list and filtering behavior.

Alternative: each page could own its own list logic, but that would create repeated code and increase maintenance cost.

### Hooks

[src/hooks/useDebounce.js](src/hooks/useDebounce.js)

Prevents search filtering from running on every keystroke instantly. It creates smoother UI updates.

Alternative: use lodash debounce. A custom hook avoids an extra dependency for simple behavior.

[src/hooks/useDominantColors.js](src/hooks/useDominantColors.js)

Reads pixels from the current cover image using Canvas, extracts strong colors, and returns a palette for the background gradient.

Alternative: color-thief-browser or vibrant.js. The custom hook avoids another runtime dependency while still meeting the requirement.

Interview advantage: it demonstrates browser API knowledge, fallback handling, and UI polish.

### Styles

[src/styles/variables.scss](src/styles/variables.scss)

Stores colors, breakpoints, z-indexes, radius values, and easing tokens.

[src/styles/mixins.scss](src/styles/mixins.scss)

Reusable SCSS helpers for responsive breakpoints, glass surfaces, text ellipsis, focus rings, button resets, and custom scrollbars.

[src/styles/animations.scss](src/styles/animations.scss)

Defines shimmer, glow, equalizer, and fade animations.

[src/styles/global.scss](src/styles/global.scss)

Global reset, typography, Bootstrap overrides, tooltip styling, dropdown styling, and accessibility helpers.

[src/index.scss](src/index.scss)

Imports the global stylesheet.

### Utilities

[src/utils/time.js](src/utils/time.js)

Formats seconds into `m:ss`, converts duration labels to seconds, and clamps numeric values.

Alternative: inline time formatting in PlayerContext and Player. A utility file keeps that logic testable and reusable.

### Routes

[src/routes/navigation.js](src/routes/navigation.js)

Defines navigation labels, paths, and icons in one place. Sidebar and MobileMenu both read from this file, so route labels stay consistent.

## Functional Requirements Coverage

- ReactJS, SCSS, and React-Bootstrap are used.
- Dummy local JSON data is in `src/data/songs.json`.
- 16 local songs are available.
- Local thumbnails are in `src/assets/covers`.
- Local MP3 files are in `src/assets/songs`.
- Audio supports play, pause, next, previous, seek, volume, and auto-next.
- Player state persists across routes.
- Search works by track title with debounce.
- Favourites are stored in localStorage.
- Recently played stores the last 10 unique songs in sessionStorage.
- Dynamic gradient changes with active cover art.
- Framer Motion is used for transitions and micro-interactions.
- Responsive layouts are implemented for desktop, laptop, tablet, and phone.
- No backend or Spotify APIs are used.

## Responsive Behavior

Desktop:

- Full 3-column layout with sidebar, song list, and player.
- Wider spacing and larger player artwork on large screens.

Laptop:

- Still 3 columns, but tighter spacing and slightly smaller player sizing.

Tablet:

- Compact icon sidebar keeps navigation available.
- Song list and player remain visible without wasting horizontal space.

Phone:

- Player becomes the main screen.
- Navigation moves into a hamburger drawer.
- Song list opens as a slide-in drawer.
- Bottom mini player stays fixed for quick playback controls.

## Accessibility Notes

- Buttons include `aria-label` values.
- Search uses `role="search"` and an accessible input label.
- Player controls expose meaningful labels.
- Offcanvas and Dropdown behavior come from React-Bootstrap accessible primitives.
- Focus rings are preserved for keyboard navigation.

## Performance Notes

- The audio instance is stored in a ref so it is not recreated on every render.
- Derived song lists use `useMemo`.
- Handlers use `useCallback` inside the player context.
- Search is debounced.
- Assets are local and bundled by Vite.
- Route transitions are animated without remounting the global audio state.

## What To Mention In An Interview

1. The main architectural decision is keeping audio state above routing so playback continues between pages.
2. The app uses local JSON and local assets to respect the assignment constraints.
3. Favourites and recently played use different storage types because favourites should survive browser restarts, while recently played is session-based by requirement.
4. The dynamic background is generated from the active cover image using Canvas, with palette fallback data in JSON.
5. Responsive behavior is intentionally different per device class rather than simply shrinking the desktop layout.
6. React-Bootstrap is used only where it helps accessibility and behavior; the visual design remains custom SCSS.
7. The asset generator makes the demo self-contained and reproducible.

## Known Browser Note

Browsers block autoplay before a user gesture. The app correctly starts playback after the user presses play or selects a song.
