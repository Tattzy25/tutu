# Copilot Instructions for taTTTy AI Tattoo Design Generator

**Domain:** [taTTTy.com](https://taTTTy.com)
**Contact:** hi@tattty.com

## Project Overview
- taTTTy is a Next.js 14 (App Router) application for AI-powered tattoo design generation, user management, artist galleries, and community sharing.
- Core features: AI tattoo generation (OpenAI DALL-E), Supabase integration (auth, database, storage), PayPal payments, MailerLite email marketing, responsive/mobile-first UI.

## Architecture & Key Patterns
- **App Structure:**
  - All routes/pages are under `app/` using Next.js App Router conventions.
  - Shared UI components are in `components/` (including `ui/` for atomic design system elements).
  - Business logic and integrations are in `lib/` (e.g., `openai.ts`, `supabase.ts`, `payment-service.ts`).
- **Data Flow:**
  - User actions (e.g., generating tattoos) trigger API routes in `app/api/`.
  - API routes interact with Supabase and external services (OpenAI, PayPal).
  - Results (images, user data) are stored in Supabase and surfaced via UI components.
- **Authentication:**
  - Managed via Supabase (`lib/auth-context.tsx`).
  - Subscription logic in `lib/database-service.ts` and `app/checkout/` routes.
- **Image Generation:**
  - `lib/tattoo-generator.ts` and `app/api/generate-idea/route.ts` handle prompt creation and DALL-E calls.
  - Generated images saved to Supabase storage and referenced in DB.

## Developer Workflows
- **Install:** Use `npm install` or `pnpm install`.
- **Dev Server:** `npm run dev` (Next.js)
- **Build:** `npm run build` or `pnpm run build`
- **Environment:** Set required variables in `.env.local` (see README for details).
- **Database:** Schema managed via Supabase dashboard; see `lib/supabase-schema.ts` for structure.
- **Deployment:** Vercel (auto-deploy from GitHub, configure env vars).

## Conventions & Patterns
- **TypeScript everywhere; prefer types/interfaces for data models.**
- **Tailwind CSS for styling; global styles in `app/globals.css` and `styles/globals.css`.**
- **Atomic UI components in `components/ui/`; compose for larger features.**
- **API routes in `app/api/` follow Next.js handler conventions.**
- **Use hooks from `hooks/` for shared logic (e.g., `use-toast`, `use-mobile`).**
- **External service logic isolated in `lib/` (OpenAI, Supabase, PayPal, MailerLite).**

## Integration Points
- **OpenAI:** `lib/openai.ts`, `lib/tattoo-generator.ts`, `app/api/generate-idea/route.ts`
- **Supabase:** `lib/supabase.ts`, `lib/database-service.ts`, `lib/storage-service.ts`, `lib/supabase-schema.ts`
- **PayPal:** `lib/payment-service.ts`, `app/payment/paypal-return/`
- **MailerLite:** `lib/utils.ts` (email logic)

## Examples
- To add a new tattoo generation feature, update `lib/tattoo-generator.ts` and corresponding API route in `app/api/generate-idea/`.
- For new UI elements, create atomic components in `components/ui/` and compose in feature components.
- For new database tables, update Supabase dashboard and add types in `lib/supabase-schema.ts`.

---

If any section is unclear or missing, please provide feedback so this guide can be improved for future AI agents.
