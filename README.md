# Brothers Grass-Cutters

Website for Brothers Grass-Cutters, a lawn mowing business in Truganina serving all of Melbourne.

## What is in here
- `index.html` is the whole site in one file: services, a booking request form with a live estimate, a "My bookings" tab, the $49.99 monthly maintenance plan, and an admin tab.
- `assets/logo.svg` is the logo.
- `assets/flyer-A5.png` and `assets/flyer-A5.pdf` are the A5 letterbox flyer.

## Important: where the bookings live
The booking, sign-in and admin features run on claude.ai, which provides the saved data and the viewer's identity. Opened anywhere else (for example GitHub Pages), the page still shows the services and prices, but bookings cannot be saved. The form then shows a summary for the customer to text to 0478 119 382. Running the full booking system on its own hosting needs a backend and a database.

## Stripe (monthly plan)
Near the top of the script in `index.html`, set `PLAN_PAY_URL` (a Stripe Payment Link for the $49.99 monthly plan) and `PLAN_MANAGE_URL` (the Stripe customer portal link). Both must start with `https://`.

## Prices
Mowing $50 to $100 per yard (small $50, medium $75, large $100), weed pulling $25 add-on, maintenance plan $49.99 per month.
