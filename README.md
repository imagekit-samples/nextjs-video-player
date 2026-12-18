# Next.js video player

The code for [Adding video player in Next.js](https://imagekit.io/blog/nextjs-video-player/) on the ImageKit blog. It runs on Next.js 16 and React 19 with the App Router.

## What is in it

| Route | What it shows |
| --- | --- |
| `/` | The HTML `<video>` element playing an MP4 |
| `/video-element` | The ImageKit Next.js SDK `Video` component, resized on the server, with a thumbnail, autoplay and inline playback |
| `/videojs-hls` | A Video.js player streaming HLS with a quality menu |
| `/videojs-dash` | The same Video.js component streaming DASH |

The player is one component, `components/VideoJsPlayer.tsx`, which takes the manifest URL and the protocol as props.

## Run it

```bash
cp .env.example .env.local
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

`.env.example` points at `ikmedia`, ImageKit's public sample account. To use your own videos, put the URL endpoint from your ImageKit dashboard in `.env.local` and restart the dev server.

## Versions

Next.js 16.4.6, React 19.3.0, `@imagekit/next` 2, and Video.js 10.5.0 (`@videojs/react`, `@videojs/hlsjs-video` and `@videojs/dash-video`, pinned to exact versions).
