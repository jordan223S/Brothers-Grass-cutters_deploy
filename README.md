# Brothers Grass-Cutters

Website for Brothers Grass-Cutters, a lawn mowing business in Truganina serving all of Melbourne. Hosted on Netlify and deployed automatically from this repository: every push to `main` goes live.

## Files
- `index.html` is the whole public site: services with a free quote button, About us, the quote request form (tap-to-pick calendar), and the monthly plan request form.
- `photos/` is where job photos go for the Our work slideshow (see `photos/README.md`). The slideshow stays hidden until there are photos.
- `poster-A4-cut-into-4.pdf` is the poster. Print it on A4 and cut along the dashed lines for four A6 posters. Each QR code opens the site with `?src=qr`, so scans are counted.
- `admin.html` is the admin page, at `/admin`. It asks for a password.
- `netlify/functions/submit.mjs` saves booking and plan requests (`/api/submit`).
- `netlify/functions/admin.mjs` lists bookings and counts, changes a status, deletes (`/api/admin`, password required).
- `netlify/functions/hit.mjs` counts visits (`/api/hit`).
- `netlify.toml` and `package.json` tell Netlify where the functions are and what they need.
- `logo.svg`, `flyer-A5.png` and `flyer-A5.pdf` are the brand files. The old A5 flyer's QR code does not count scans.

Bookings and counts are stored in Netlify Blobs, part of the same Netlify site. There is nothing else to sign up for.

## Admin
Go to `/admin` on the site and enter the password. You see visits, QR scans, every booking and every monthly plan request, with buttons to confirm, mark done, cancel, copy a confirmation text, open the address in Maps, and delete.

The password is stored in `netlify/functions/admin.mjs` only as a salted one-way hash, so it is safe in a public repo. To change it, set an environment variable named `ADMIN_PASSWORD` in Netlify (Site configuration, Environment variables). When that variable exists it is used instead of the stored hash.

## Counting QR scans
A visit is counted once per device per day. A visit counts as a QR scan when the address ends in `?src=qr`, for example `https://brothers-grass-cutters.netlify.app/?src=qr`. Make the QR code on the flyer point to that address. Visits that arrive without `?src=qr` count as normal website visits.

## Monthly plan
The plan form collects requests only. After checking the customer has booked before, send them your Stripe payment link by text. Stripe handles the monthly charge and lets customers cancel.
