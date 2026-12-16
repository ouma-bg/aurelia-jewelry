# Aurélia Jewelry — Next.js Storefront

Product and collection pages, search/filter components, a client-side cart and theme controls. This repository contains the frontend; a Spring Boot backend is not included.

## Structure

`app/`: App Router pages. `components/`: product cards, cart context, navigation and UI. `public/`: imagery and video.

## Setup

```text
npm ci
npm run dev
```

## Verification and limitations

Run `npm run build` and `npm run lint`. Development URL: http://localhost:3000. Review API configuration and checkout behavior before claiming a production shop. A large hero video increases initial download cost.
