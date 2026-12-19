# Haven & Key — Arizona Real Estate

A polished, responsive real-estate demonstration website for **Haven & Key Realty**, a fictional Arizona real-estate advisory brand. The project presents luxury properties, buying and selling guidance, neighborhood information, property search and filtering, property details, and inquiry forms.

## Technology Stack

| Area | Technology |
|---|---|
| Framework | Next.js 16.5.3 |
| UI library | React 19.3.1 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4.3.3 with global CSS utilities |
| Fonts | Inter and Playfair Display through `next/font/google` |
| Animation | Framer Motion 15 |
| Icons | Lucide React |
| Property gallery | Swiper 14 dependency available in the project |
| Forms | React Hook Form 7 |
| Validation | Zod 4 |
| Resolver | `@hookform/resolvers` 7 |
| Linting | ESLint 10 with Next.js configuration |

## Requirements

- Node.js 20 or newer is recommended
- npm 10 or newer

No database, API key, or environment variable is required for the current demo.

## Installation

```powershell
cd "E:\My Totel Project\Real State"
npm install
```

If `package-lock.json` is used, a clean dependency installation can also be performed with:

```powershell
npm ci
```

## Running the Project

Start the development server:

```powershell
npm run dev
```

Open `http://localhost:3000`.

Create and run a production build:

```powershell
npm run build
npm start
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm start` | Runs the production server |
| `npm run lint` | Runs ESLint |

## Application Features

### Home Page

The home page includes:

- Cinematic autoplay hero video with a fallback poster
- Reduced-motion support and video visibility handling
- Play/pause and mute/unmute controls
- Property location and type search
- Fixed bottom-right Messenger button
- Compact stacked hero search on mobile and two-column min/max price controls
- Featured property cards
- Property category cards
- Advisor profile and business metrics
- Four-step client process
- Recently sold listings
- Neighborhood previews
- Client testimonials
- Valuation inquiry form
- Market-insight articles
- Closing call to action

### Property Search

The `/properties` page supports:

- Location or neighborhood text search
- Property type filtering
- Minimum and maximum price
- Minimum bedrooms and bathrooms
- Listing status filtering
- Sorting by featured order or price
- Grid and list layouts
- Mobile filter controls
- URL search parameters from the home hero search
- A clear-filters state and no-results state
- Favorite/listing state persisted in browser `localStorage`

### Property Details

Dynamic routes are generated for each property at `/properties/[slug]`. A detail page includes:

- Image gallery with previous, next, thumbnail, and counter controls
- Listing status and address
- Price and property statistics
- Description and feature list
- Schedule-a-showing link
- Property inquiry form
- Advisor contact block
- Similar properties by property type

Unknown property slugs return the Next.js not-found result.

### Buying

`/buy` explains the buying journey:

1. Define goals
2. Explore properties
3. Advise and negotiate
4. Close

### Selling

`/sell` presents the seller process and includes a compact valuation inquiry form.

### Neighborhood Guides

`/neighborhoods` introduces Scottsdale, Paradise Valley, Biltmore, and Arcadia.

### About

`/about` provides the principal-advisor biography and advisor metrics.

### Contact

`/contact` contains address and contact details plus a validated inquiry form.

## Routes

| Route | Purpose |
|---|---|
| `/` | Home page |
| `/buy` | Buyer guidance |
| `/sell` | Seller guidance and valuation inquiry |
| `/properties` | Searchable property collection |
| `/properties/[slug]` | Individual property detail |
| `/neighborhoods` | Arizona neighborhood guides |
| `/about` | Advisor and company information |
| `/contact` | Contact details and inquiry form |

## Project Structure

```text
src/
  app/
    layout.tsx                 # Root layout, metadata, fonts, header, and footer
    page.tsx                   # Home page
    globals.css                # Tailwind import and shared design styles
    about/page.tsx             # About page
    buy/page.tsx               # Buyer guidance
    contact/page.tsx           # Contact page
    neighborhoods/page.tsx     # Neighborhood guide
    properties/
      page.tsx                 # Searchable property collection
      [slug]/page.tsx          # Dynamic property detail pages
    sell/page.tsx              # Seller guidance
  components/
    CinematicHeroVideo.tsx     # Hero video and media controls
    Footer.tsx                 # Site footer
    Header.tsx                 # Responsive navigation
    HeroSearch.tsx             # Home-page property search
    InquiryForm.tsx            # Shared validated inquiry form
    PageHero.tsx               # Shared interior-page hero
    PropertyCard.tsx           # Property summary card and favorites
    PropertyGallery.tsx        # Property image carousel
    Reveal.tsx                 # View-triggered motion wrapper
  data/
    content.ts                 # Testimonials and article data
    properties.ts              # Property types and demo listing data
public/
  hero-fallback.jpg            # Hero poster/fallback image
  hero-home-tour.mp4           # Hero background video
```

## Property Data

Property listings are stored locally in `src/data/properties.ts`. The current demo contains eight listings:

| Property | Location | Type | Status | Price |
|---|---|---|---|---:|
| Canyon Oak Estate | Scottsdale — Gainey Ranch | Luxury | For Sale | $2,450,000 |
| Desert Palms Villa | Paradise Valley — Camelback | Luxury | Pending | $1,895,000 |
| Arcadia Modern | Phoenix — Arcadia | Residential | For Sale | $1,375,000 |
| Biltmore Park Residence | Phoenix — Biltmore | Residential | For Sale | $985,000 |
| Townsend Office Collection | Phoenix — Central Corridor | Commercial | For Sale | $3,200,000 |
| McDowell Ridge Lot | Fountain Hills — McDowell Mountain | Land | For Sale | $475,000 |
| Encanto Craftsman | Phoenix — Encanto | Residential | Sold | $825,000 |
| Tesoro Desert Retreat | Scottsdale — McCormick Ranch | Luxury | Sold | $1,125,000 |

Each property includes an ID, slug, title, address, city, neighborhood, status, type, bedroom and bathroom counts, square footage, price, description, primary image, gallery, and feature list.

To add or edit listings, update the `properties` array in `src/data/properties.ts`. Dynamic detail routes are automatically generated from every listing slug through `generateStaticParams()`.

Testimonials and article summaries are stored in `src/data/content.ts`.

## Forms and Validation

`InquiryForm` uses React Hook Form and Zod. It validates:

- Name with a minimum of two characters
- A valid email address
- An optional phone number
- A message with a minimum of ten characters

The form currently simulates submission with a short delay and displays a confirmation message. It does not send data to an API or backend.

## Favorites

Property-card favorite controls save property IDs in `localStorage` under the key `favoriteProperties`. Favorites remain in the browser after reload but are not shared across devices or displayed in a dedicated favorites page.

## Styling

The visual system is defined in `src/app/globals.css` and through Tailwind utility classes.

Main design tokens:

- Forest: `#142b26`
- Gold: `#c5a36a`
- Cream: `#f7f6f2`
- Charcoal: `#222725`

Inter is used for body text, and Playfair Display is used for headings.

## Images and Media

Listing and editorial images are loaded from Unsplash. The Next.js image configuration allows remote images from:

- `images.unsplash.com`
- `images.pexels.com`

The hero poster and video are stored locally in `public/`:

- `public/hero-fallback.jpg`
- `public/hero-home-tour.mp4`

An internet connection is required for remote Unsplash content. If the hero video cannot load, the component displays `hero-fallback.jpg`.

The hero video is a 720p stock clip titled **“backyard of a large villa with a garden and a swimming pool”** by **The Stock Studio**, sourced from Mixkit:

- Source: https://mixkit.co/free-stock-video/backyard-of-a-large-villa-with-a-garden-and-a-47286/
- License page: https://mixkit.co/license/#videoRestricted
- Technical verification: H.264 MP4, 1280×720, 25 fps, approximately 17 seconds

The free Mixkit version is labeled for personal use only under its restricted license. Obtain an appropriate commercial license before using this clip in a public or commercial deployment.

## Configuration

`next.config.ts` enables:

- Unsplash and Pexels remote image domains
- Cache Components
- Partial prefetching
- Tailwind CSS Turbopack rule handling

The project uses the `@/*` alias for `src/*`, configured in `tsconfig.json`.

## Responsive and Accessibility Behavior

- Desktop navigation becomes a mobile menu below the `xl` breakpoint.
- Property filters collapse behind a mobile toggle below the `lg` breakpoint.
- Property controls include accessible labels and expanded/menu state.
- Form fields use native labels and visible validation errors.
- Animations respect reduced-motion preferences for the hero video.
- The remote-image setup uses descriptive alternative text for major content.

## Current Demo Limitations

This is a frontend demonstration, not a connected real-estate system.

- Listings are static TypeScript data.
- There is no database or CMS.
- There is no property API.
- Inquiry forms do not transmit or store submissions.
- No authentication or favorites account system is implemented.
- Social-media links, privacy, accessibility, and journal links are placeholders.
- Contact details and advisor metrics are demonstration content.
- The hero minimum, maximum, and bedroom search fields are visual controls; only location and property type are passed to `/properties` by the hero search.

## Deployment

The project can be deployed on any platform that supports Next.js.

For a Vercel deployment:

1. Import the repository or project folder.
2. Use the standard Next.js build settings.
3. Set the build command to `npm run build`.
4. Set the output to the framework-managed Next.js output.
5. Use `npm start` or the platform's Next.js runtime to serve the result.

No environment variables are required for the current implementation.
