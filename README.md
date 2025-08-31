# Tattzy - AI Tattoo Design Generator

Tattzy is an AI-powered tattoo design generator that creates custom tattoo designs based on user preferences and descriptions.

## Features

- AI-generated tattoo designs using OpenAI's DALL-E
- User authentication and subscription management
- Artist profiles and galleries
- Community board for sharing designs
- PayPal integration for payments
- Responsive design with mobile-optimized experience

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (Auth, Database, Storage)
- PayPal for payments
- MailerLite for email marketing
- Framer Motion for animations

## Environment Variables

The following environment variables are required:

\`\`\`
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# PayPal
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_client_id

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# App URL
NEXT_PUBLIC_APP_URL=your_app_url
\`\`\`

## Getting Started

1. Clone the repository
2. Install dependencies with `npm install`
3. Set up environment variables
4. Run the development server with `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Database Schema

The application uses Supabase as the database and authentication provider. The schema includes:

- users: User accounts and profiles
- subscriptions: User subscription information
- artists: Artist profiles
- tattoo_designs: Generated tattoo designs
- community_posts: Shared designs on the community board
- artist_galleries: Artist portfolio galleries
- gallery_images: Images in artist galleries

## Image Generation

Tattoo designs are generated using OpenAI's DALL-E model. The generation process:

1. Takes user input (description, style, placement, color scheme, size)
2. Creates an enhanced prompt for the AI
3. Generates the image using DALL-E
4. Saves the result to the database
5. For premium tiers, offers higher resolution images

## Deployment

The application is deployed on Vercel. To deploy your own instance:

1. Push your code to a GitHub repository
2. Import the repository to Vercel
3. Configure the environment variables
4. Deploy

## Modular Structure

- `app/dashboard/generate/_components`: Localized UI components for the Generate page (TattooForm, DesignPreview)
- `app/dashboard/generate/constants.ts`: Static option lists for styles, placements, and color schemes
- `components/chat-support/`: Chat support module split into types, constants, utils, hook, and UI (ChatButton, ChatWindow)
- `components/ui/sidebar/constants.ts`: Sidebar constants (cookie, widths, shortcuts)
- `components/ui/sidebar/context.tsx`: Sidebar context and `useSidebar` hook
- `hooks/use-toast.ts`: Single source of truth for toasts; `components/ui/use-toast.ts` re-exports
- `hooks/use-mobile.ts`: Single source for mobile detection; exports `useMobile` and `useIsMobile`; `components/ui/use-mobile.tsx` re-exports

These changes preserve all existing imports and UI while improving separation of concerns.
