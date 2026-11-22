# Workspace Engineering & Quality Constraints — BIGBEN Designs Limited

This project is the official website for **BIGBEN Designs Limited** (`https://bigbendesigns.co.uk`), a premier UK digital creative agency.

## Non-Negotiable Project Rules

1. **Production Reality:**
   - This is a genuine business platform. Never use placeholder text like "Lorem ipsum", fake client logos, made-up award badges, or fictitious testimonials.
   - Do not claim legal compliance has been certified; flag statutory items for client sign-off.
   - Acknowledge incorporation on 13 December 2021 (Company No. 13798421).

2. **Statutory Accuracy & Address Discrepancy:**
   - Companies House records register: `Flat 50, New Bell House, 4 Earl Haig Close, Hounslow, England, TW4 7BZ`.
   - The brief noted: `New Bell House, 4 Earl Haig Close, Hounslow, London, UK, TW4 7BZ`.
   - Flag this in all legal footers and documentation for confirmation.

3. **Graphic & Menu Print-Ready Boundary:**
   - All print and menu design services must feature a clear and prominent notice:
     *"Supplied as high-resolution, print-ready digital files only. Physical printing, manufacturing, and delivery are NOT included."*

4. **Component & Architecture Guidelines:**
   - Use Next.js 15 App Router with TypeScript.
   - Default to React Server Components (RSC). Isolate client components strictly to interactive state (quotation wizard, filters, mobile menu).
   - Use Tailwind CSS with custom brand tokens (Deep Navy, Royal Blue, British Amber/Orange).
   - Use Lucide icons consistently.
   - Zod validation for both client and API route handlers.
   - Adhere strictly to WCAG 2.2 AA accessibility standards.

