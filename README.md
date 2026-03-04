# Lead Gen Landing Page System

A high-converting lead generation landing page for home service businesses (roofing, HVAC, plumbing, etc.). Built with Next.js 14, Tailwind CSS, and designed for rapid multi-client deployment.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env
# Edit .env with your Resend API key and admin password

# 3. Run development server
npm run dev
```

Visit `http://localhost:3000` for the landing page and `http://localhost:3000/admin` for the dashboard.

## Setting Up a New Client

1. **Copy the template:**
   ```bash
   cp -r clients/_template clients/my-new-client
   ```

2. **Edit the config:**
   Open `clients/my-new-client/site-config.ts` and fill in every field. The template has comments explaining each one.

3. **Deploy:**
   ```bash
   ./deploy.sh my-new-client
   ```

## Deploying to Vercel

1. Push to a Git repository (GitHub, GitLab, Bitbucket)
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Set environment variables in Vercel dashboard:
   - `RESEND_API_KEY` — your Resend API key
   - `ADMIN_PASSWORD` — a strong password for the admin dashboard
   - `TWILIO_ACCOUNT_SID` — (optional) Twilio account SID
   - `TWILIO_AUTH_TOKEN` — (optional) Twilio auth token
4. Deploy

**For multiple clients:** Create a separate Vercel project per client. Before deploying each one, run `./deploy.sh <client-name>` to copy that client's config into place, then push/deploy.

### Custom Domain

1. In Vercel project settings, go to **Domains**
2. Add the client's domain (e.g., `www.abcroofing.com`)
3. Update DNS records as instructed by Vercel (usually a CNAME to `cname.vercel-dns.com`)
4. Update `siteUrl` in the client's `site-config.ts` to match

## Google Ads Conversion Tracking

1. Create a conversion action in Google Ads for "Lead"
2. Get the Google Tag Manager container ID and set it in `site-config.ts` as `googleTagManagerId`
3. In GTM, create a trigger for the custom event `lead_submitted`
4. Create a tag that fires your Google Ads conversion on that trigger
5. For destination-based tracking, set the conversion URL to `/thank-you`

## Facebook Pixel

1. Get your Pixel ID from Facebook Events Manager
2. Set it in `site-config.ts` as `facebookPixelId`
3. The pixel fires `PageView` on load and `Lead` on form submission

## Call Tracking

### Simple (Built-in)
Click-to-call events are automatically logged when visitors tap the call button. View them in the admin dashboard under the Calls tab.

### Twilio (Advanced)
1. Create a Twilio account at [twilio.com](https://www.twilio.com)
2. Buy a local phone number (~$1.15/month)
3. Add credentials to `.env`:
   ```
   TWILIO_ACCOUNT_SID=ACxxxxxxxx
   TWILIO_AUTH_TOKEN=xxxxxxxx
   ```
4. Set `twilioNumber` in `site-config.ts` to your Twilio number
5. In Twilio console, set the voice webhook URL to `https://yourdomain.com/api/twilio/webhook`

**Twilio costs:** ~$1.15/month per number + ~$0.02/min for calls.

## Project Structure

```
lead-gen-site/
├── config/
│   └── site-config.ts          # Active config (auto-copied by deploy.sh)
├── clients/
│   ├── _template/site-config.ts # Commented template for new clients
│   ├── example-roofing/         # Example roofing client
│   └── example-hvac/            # Example HVAC client
├── data/
│   ├── leads.json               # Lead storage (local, gitignored)
│   └── calls.json               # Call tracking storage
├── src/
│   ├── app/
│   │   ├── page.tsx             # Landing page
│   │   ├── layout.tsx           # Root layout (SEO, GTM, Pixel, Schema)
│   │   ├── thank-you/           # Post-conversion page
│   │   ├── admin/               # Admin dashboard
│   │   ├── sitemap.ts           # Dynamic sitemap
│   │   ├── robots.ts            # Robots.txt
│   │   └── api/
│   │       ├── leads/           # Lead submission endpoint
│   │       ├── calls/           # Call click tracking
│   │       ├── twilio/          # Twilio webhook
│   │       └── admin/           # Admin API (login, leads, updates)
│   ├── components/              # UI components
│   └── lib/                     # Icons, tracking helpers
├── deploy.sh                    # Client deployment script
├── .env.example                 # Environment variable template
└── README.md
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | For emails | Resend.com API key |
| `ADMIN_PASSWORD` | Yes | Admin dashboard password |
| `TWILIO_ACCOUNT_SID` | For call tracking | Twilio account SID |
| `TWILIO_AUTH_TOKEN` | For call tracking | Twilio auth token |

## Estimated Monthly Costs Per Client

| Item | Cost |
|------|------|
| Vercel Hosting | $0 (free tier) |
| Resend Email | $0 (100 emails/day free) |
| Domain | ~$1/mo ($12/year) |
| Twilio (optional) | ~$3-5/mo |
| **Total** | **~$1-5/month** |
