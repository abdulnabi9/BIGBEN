# Production Deployment & Hosting Guide — BIGBEN Designs Limited
**Target Domain:** `https://bigbendesigns.co.uk` (and `https://www.bigbendesigns.co.uk`)  
**Hosting Provider:** Vercel  
**DNS Registrar:** Namecheap  
**Date:** November 2026  
**Status:** Pre-Deployment Blueprint (Awaiting Client DNS Cutover)  

---

## 1. Important Safety & Production Notice
> [!IMPORTANT]
> In accordance with project instructions, **no live DNS records have been altered**, no external accounts purchased, and no production DNS credentials accessed. This guide provides the exact, production-ready configuration steps for the client or systems administrator.

---

## 2. Infrastructure Architecture Overview

```
[ Visitor: bigbendesigns.co.uk ]
             │
             ▼
   [ Namecheap DNS Nameservers ]
             │
   ┌─────────┴─────────┐
   │                   │
   ▼                   ▼
Apex Record (A)     WWW Record (CNAME)
76.76.21.21         cname.vercel-dns.com
   │                   │
   └─────────┬─────────┘
             ▼
   [ Vercel Edge Network ]
   - Automatic TLS/SSL (Let's Encrypt / DigiCert)
   - HTTP to HTTPS 308 Redirection
   - Canonical WWW to Apex Redirection
   - Next.js 15 App Router Edge Runtime
             │
             ▼
   [ Transactional Routing ]
   - /api/quote -> Resend API -> hello@bigbendesigns.co.uk
```

---

## 3. Step-by-Step Vercel Deployment Instructions

### 3.1 Connect Repository to Vercel
1. Log in to the [Vercel Dashboard](https://vercel.com).
2. Click **Add New...** &rarr; **Project**.
3. Import the Git repository containing this codebase (`bigbendesigns`).
4. Select the **Next.js** framework preset (automatically detected).

### 3.2 Configure Environment Variables
In the Vercel Project Settings &rarr; **Environment Variables**, add the following production variables:

| Variable Name | Value | Purpose |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | `re_xxxxxxxxxxxxxxxx` | Transactional quotation dispatch |
| `CONTACT_NOTIFICATION_EMAIL` | `hello@bigbendesigns.co.uk` | Recipient inbox for quotation leads |
| `NEXT_PUBLIC_SITE_URL` | `https://bigbendesigns.co.uk` | Canonical domain and Open Graph baseUrl |

### 3.3 Deploy
Click **Deploy**. The build command `npm run build` will compile the 15 static and dynamic routes and deploy them to Vercel's global edge network.

---

## 4. Namecheap DNS Configuration Settings

Once the Vercel project is created, configure the domain records inside the **Namecheap Domain Management** console:

1. Log in to Namecheap and go to **Domain List** &rarr; Select `bigbendesigns.co.uk` &rarr; Click **Manage**.
2. Under the **Nameservers** section, ensure **Namecheap BasicDNS** or **Namecheap WebDNS** is selected.
3. Switch to the **Advanced DNS** tab.
4. Add or update the following host records:

| Type | Host | Value | TTL | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **A Record** | `@` | `76.76.21.21` | Automatic | Points the apex domain to Vercel's Anycast IP |
| **CNAME Record** | `www` | `cname.vercel-dns.com.` | Automatic | Directs WWW traffic to Vercel with automatic redirect |

### 4.1 Canonical Redirect Policy
In Vercel **Project Settings &rarr; Domains**:
- Set `bigbendesigns.co.uk` as the **Primary Domain**.
- Set `www.bigbendesigns.co.uk` as a redirect to `bigbendesigns.co.uk` with status code **308 Permanent Redirect**.
- This ensures 100% SEO equity consolidation without split link juice.

---

## 5. Transactional Email Verification (Resend)

To ensure reliable delivery of quotation emails to `hello@bigbendesigns.co.uk`:
1. In the [Resend Console](https://resend.com), add `bigbendesigns.co.uk` under **Domains**.
2. Resend will provide 3 DNS records:
   - `TXT` record for SPF verification (`v=spf1 include:resend.com ~all`).
   - `CNAME` records for DKIM public key cryptographic signing.
   - `MX` record for bounce handling feedback.
3. Add these records in Namecheap Advanced DNS.
4. Once verified, update the `from:` email in `app/api/quote/route.ts` from `onboarding@resend.dev` to `quotes@bigbendesigns.co.uk`.

---

## 6. Rollback & Disaster Recovery Strategy

If an unexpected production issue arises:
- **Instant Rollback:** In Vercel &rarr; Deployments, find the previous stable deployment and click **Rollback**. Vercel cuts over traffic globally in less than 3 seconds without rebuilding.
- **Git Branch Protection:** Ensure `main` requires branch checks (`npm run build`, `npx tsc --noEmit`) before merging.

