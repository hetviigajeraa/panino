# Panino

[![checks](https://github.com/hetviigajeraa/panino/actions/workflows/checks.yml/badge.svg)](https://github.com/hetviigajeraa/panino/actions/workflows/checks.yml)

**[Open the live demo](https://hetviigajeraa.github.io/panino/)**. Orders in the demo stay in your browser.

Order from the classroom, collect when the lecture ends. A pre-order concept for the café at my college.

![Panino home page](docs/screenshots/home.webp)

## The problem

At my college, everyone heads to the café during the same short breaks. The queues get long, and I sometimes **missed the start of my next lecture while still waiting for food**. Most of a short break goes into standing in line instead of eating.

## The idea

What if students could **order from the classroom** and simply **collect their food when the lecture ends or the break starts**?
- No queueing during the break: the order is already being prepared.
- Students pick a **pickup time slot** that fits their timetable.
- The café sees orders arriving spread out, not all at once.

## The solution: user journey

1. **Browse the menu.** Grilled sandwiches, paninis, coffee and more, with prices, Jain options and photos.
2. **Build the order** and go to checkout.
3. **Choose a pickup slot** that matches the end of the lecture or break.
4. **Get a confirmation** for the order.
5. **Track the order** and walk over only when it's ready.

| Menu | On a phone |
|---|---|
| ![Menu](docs/screenshots/menu.webp) | <img src="docs/screenshots/home-mobile.webp" alt="Home page on a phone" width="240"> |

## What's built
- Responsive, mobile-first React app: Home, Menu, Checkout, Order Confirmation, Track Order
- Pickup-slot selection with slot availability
- Orders are saved in the browser, so the full flow can be demonstrated without a server

This is a **frontend prototype of the concept**. Slot availability is simulated, and there is no backend, payment or café-side dashboard yet.

## Tech stack
React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · Framer Motion · React Router 7 · Fontsource (Anton, DM Sans)

## Getting started
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```
Menu, prices and photos live in `src/data/menu.ts`, and pickup slots in `src/data/pickupSlots.ts`.

> The build uses the WebAssembly versions of Rollup/esbuild/LightningCSS (see `overrides` in `package.json`), because the development PC's Windows Application Control policy blocked native binaries. They work on any machine.

## Next steps
- Backend with real orders and live slot capacity
- Café-side dashboard for incoming orders and "ready" notifications
- Online payment and student login

## Author

**Hetvi Gajera** · [Portfolio](https://hetvi-gajera.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/hetvi-gajera-687953258/) · [GitHub](https://github.com/hetviigajeraa)

## Credits and license
- Food photos from [Unsplash](https://unsplash.com) (Unsplash License).
- The café's name, logo and menu belong to the café and are **not** covered by this project's license.
- Source code: [MIT](LICENSE) © 2026 Hetvi Gajera
