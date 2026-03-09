# simone

Retro-style web client for the [Subsonic API](http://www.subsonic.org/pages/api.jsp). Connect to any Subsonic-compatible server like [nina](https://github.com/evilvic/nina) or [Navidrome](https://www.navidrome.org/).

## Features

- Browse artists, albums, and songs
- Search across your library
- Playlists
- Now playing with progress bar and track counter
- Queue and continuous playback
- Scrobble / play count tracking
- Retro click wheel UI

## Stack

Bun, Vite, Vue 3, Pinia, TypeScript

## Setup

```bash
bun install
cp .env.example .env
```

Edit `.env` with your server details:

```
VITE_NINA_SERVER=http://localhost:4533
VITE_NINA_USER=admin
VITE_NINA_PASS=admin
```

## Development

```bash
bun dev
```

Open `http://localhost:5173`

The Vite dev server proxies `/rest` requests to your Subsonic server.

## Build

```bash
bun run build
```

Output in `dist/`.
