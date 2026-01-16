# Simplilearn Dallas Round Table Event

A clean, minimal Next.js event landing page with Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

## Environment Variables

Create `.env.local`:

```env
AIRTABLE_TOKEN=your_token
AIRTABLE_BASE_ID=your_base_id
```

## Project Structure

```
src/
  app/
    layout.js          - Root layout
    page.js            - Home page
    actions/
      rsvpAction.js    - Server action for RSVP
    globals.css        - Global styles
  components/
    HeroSection.js
    KeyQuestion.js
    ExploreSection.js
    SpeakersSection.js
    BehindCurtain.js
    AgendaSection.js
    Footer.js
    RSVPForm.js
```

## Features

- ✅ Responsive design
- ✅ Server Actions for RSVP
- ✅ Airtable integration
- ✅ Clean code

## Tech Stack

- Next.js 14+ (App Router)
- React 18
- Tailwind CSS
- JavaScript (no TypeScript)

## Airtable Setup

1. Create a table named `RSVPs` with fields: `Email`, `Date`
2. Get your API token and Base ID
3. Add to `.env.local`

## Deploy

```bash
npm run build
npm start
```

