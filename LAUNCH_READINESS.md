# LoyaNox launch-readiness checklist

The code-side launch requirements are included without changing the existing form-builder design or editor flow.

## Included in the project

- Branded 404 page at `/404` and a real catch-all route
- Route-aware page titles, descriptions, canonical URLs, Open Graph, and Twitter metadata
- Branded social preview asset at `frontend/public/loyanox-og.svg`
- `frontend/public/sitemap.xml`
- `frontend/public/robots.txt`
- Alt-text audit for all JSX `<img>` tags
- Internal footer links to templates, pricing, features, integrations, FAQ, and privacy
- Dedicated `/thank-you` response page
- Existing FAQ and testimonials preserved, with stable anchor targets
- Optional Google Analytics SPA page-view tracking
- Optional Cloudflare Turnstile widget and backend verification
- `/privacy` page

## Environment configuration

Frontend `.env`:

```env
VITE_SITE_URL=https://your-domain.com
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_TURNSTILE_SITE_KEY=your-turnstile-site-key
```

Backend `.env`:

```env
CLIENT_URL=https://your-domain.com
TURNSTILE_SECRET_KEY=your-turnstile-secret-key
```

When the Turnstile variables are empty, the existing public-form behavior remains unchanged. When configured, the widget appears on public forms and the backend verifies every token before storing a submission.

## Before production deployment

1. Replace `https://loyanox.com` in `frontend/public/sitemap.xml` and `robots.txt` with the real production domain.
2. Configure HTTPS at the hosting provider.
3. Add the production domain to Google Search Console and submit `/sitemap.xml`.
4. Add the real Google Analytics Measurement ID if analytics is required.
5. Create Cloudflare Turnstile keys for the production hostname.
6. Replace any unverified testimonial copy with customer-approved testimonials before publishing.
7. Review the privacy policy with the project owner or legal advisor for the final business identity and jurisdiction.
