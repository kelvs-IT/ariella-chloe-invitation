# Ariella Chloe's Christening & 1st Birthday — Coquette Invitation Website

A responsive, interactive digital invitation website inspired by luxury physical stationery. Designed with a soft blush-pink floral and satin-ribbon aesthetic, calligraphic script typography, filigree borders, and a smooth envelope-opening experience.

## Experience Flow

1. **Landing Cover** — Centered calligraphic `"You're Invited!"` title, Ariella Chloe's occasion tag, welcome message, and plush `"Open Your Invitation ♡"` button over the floral satin-ribbon backdrop.
2. **Sealed Blush Envelope** — Centered filigree-trimmed pink envelope tied with a satin ribbon band, glossy bow, and embossed rose wax seal.
3. **Envelope Opening & Card Reveal** — Clicking, tapping, or activating via keyboard unties the ribbon, settles the wax seal onto the pocket, lifts the 3D flap, glides out the bow-topped inner card preview, and smoothly presents the full invitation card.

## Project Structure

```text
invitation_AC/
├── index.html                        # Landing, interactive envelope, and invitation card markup
├── css/
│   ├── base.css                      # Palette tokens, typography, responsive backdrops, button styles
│   └── layout.css                    # Floating petals/sparkles, 3D envelope mechanics, card & breakpoints
├── js/
│   └── main.js                       # State transitions, click/touch/keyboard & reduced-motion support
├── assets/
│   └── images/
│       ├── bg-desktop.jpg            # Widescreen 16:9 blush rose & top satin ribbon backdrop
│       ├── bg-mobile.jpg             # Portrait 9:16 blush rose & top satin ribbon backdrop
│       ├── christening-tarpaulin.png # Ariella Chloe christening tarpaulin invitation (11:30 AM)
│       ├── birthday-tarpaulin.png    # Ariella Chloe Turns One 1st birthday tarpaulin banner
│       ├── baptism-tarpaulin.png     # Ariella Chloe Baptism tarpaulin banner with pink cross
│       ├── godparents-tarpaulin.png  # Ariella Chloe Ninong and Ninang godparents banner
│       ├── events-tarpaulin.png      # Event details, Church, arrival notice & Venue banner
│       ├── portrait-tarpaulin.png    # Ariella Chloe pearl-heart framed portrait & pink bows
│       ├── gift-guide-tarpaulin.png  # Gift guide banner with suggestions and icons
│       ├── closing-tarpaulin.png     # Final "See you in my special day!" baby frame banner
│       ├── share-preview.jpg         # Open Graph social link preview card (1200x630)
│       ├── bow.svg                   # Glossy 3D blush satin ribbon bow
│       ├── seal.svg                  # Embossed rose wax seal with bow emblem
│       ├── filigree-corner.svg       # Scrollwork corner ornament
│       ├── flourish.svg              # Horizontal scroll divider
│       ├── ribbon.svg                # Additional standalone satin ribbon divider
│       └── floral.svg                # Additional standalone botanical sprig
└── README.md                         # Project documentation
```

## Included Event Details

- **Celebrant & Occasion:** Ariella Chloe's Christening & 1st Birthday
- **Date:** Sunday, December 20, 2026
- **Time:** 11:30 AM
- **Church:** Parish Church, Brgy. 1940 Manila E Rd, Tayuman, Binangonan, 1940 Rizal (clickable **View Map** hotspot)
- **Venue:** Felix Ville Sto. Niño, Bilibiran, Binangonan, Rizal (clickable **View Map** hotspot)

## Live Website

- **Primary Share Link (Cloudflare Pages):** <https://ariella-chloe-invitation.pages.dev/>
- **GitHub Pages Mirror:** <https://kelvs-it.github.io/ariella-chloe-invitation/>

## Running Locally

No build tools or package installation are needed:

- **Direct Browser Preview:** Open `index.html` in any modern desktop or mobile browser.
- **Local Static Server (optional):** Run `python -m http.server 8080` (or any static file server) and visit `http://localhost:8080`.
