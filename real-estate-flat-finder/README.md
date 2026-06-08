# Real Estate Flat Finder

Production-oriented Next.js, React, TypeScript, and Tailwind CSS flat finder inspired by Render Vision style image-based building navigation.

## Features

- Animated aerial entry screen with project location and landmarks.
- Facade-level 3D-style viewer using exterior render viewpoints.
- Mouse/touch swipe and arrow navigation between viewpoints.
- Camera-height metadata for obstructed viewpoints, with smooth raised/lowered transitions.
- Selectable apartment facade hotspots with hover highlight and detail tooltip.
- Apartment detail drawer with data, floor plan placeholder, interior renderings, and optional tour/video slots.
- Required top navigation: `3D-Ansicht`, `Wohnungstypen`, `Stockwerke`, `2D Kachel`, filters, view mode, and apartment-number toggle.
- Filters for floor, type, rooms, area, price, and availability.
- Responsive mobile-first layout.

## Customize Content

- Project settings: `data/flatfinder.ts` `project`
- Apartments: `data/flatfinder.ts` `apartments`
- Viewpoints, camera heights, landmarks, and facade hotspots: `data/flatfinder.ts` `viewpoints`
- Exterior renders: `public/renders`
- Interior renderings: `public/interiors` or any public asset path
- Floor plans: replace the placeholder in `components/ApartmentDetail.tsx` with final images or SVG/PDF previews

Hotspots use percentage coordinates relative to each render:

```ts
{
  apartmentId: "a-305",
  x: 60,
  y: 37,
  width: 7,
  height: 9
}
```

## Local Development

Install dependencies, then run the dev server:

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Deploy

The project can be deployed directly to Vercel, Netlify, or any Node-compatible host.

For Vercel:

```bash
npm install
npm run build
vercel --prod
```
