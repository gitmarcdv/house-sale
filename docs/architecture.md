# Architecture

## Stack Decisions

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Build tool | Vite | Fast HMR, first-class TypeScript support, simple config |
| UI framework | React | Component model fits section-based layout; ecosystem for future integrations |
| Language | TypeScript | Type safety for maintainability as integrations grow |
| Styling | Tailwind CSS v4 | Utility-first, no custom CSS to maintain, responsive out of the box |
| Hosting | Vercel (planned) | Zero-config for Vite, instant preview deploys via GitHub |

## Component Architecture

Each page section is an independent component, designed to be replaceable:

- **Header** — property headline, address, price
- **PhotoGallery** — grid of property photos from `/public/photos/`
- **FAQ** — static Q&A (future: AI-powered dynamic answers)
- **BookingSection** — Cal.com embed for scheduling viewings
- **ContactSection** — phone + email (future: Twilio integration)
- **Footer** — legal disclaimer and credits

## Future Integration Points

- `#chat-widget` div: Hubbio AI chat assistant
- BookingSection: Cal.com embed via `VITE_CALCOM_LINK`
- ContactSection: Twilio phone routing
- FAQ: Claude-powered dynamic Q&A
