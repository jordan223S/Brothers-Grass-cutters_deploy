# Brothers Grass-Cutters

Website for Brothers Grass-Cutters, a lawn mowing business in Truganina serving all of Melbourne.

- `index.html` is the whole site in one file: services, a booking request form with a live estimate, and a monthly plan request form.
- `assets/` holds the logo and the A5 flyer.

## How bookings reach you
Both forms (`booking` and `plan-request`) are Netlify Forms. When someone submits one, it appears in the Netlify dashboard under Forms, and you can be emailed each time. Every booking includes a Google Maps link to the address. If a form cannot send, the customer sees a summary to text to 0478 119 382.

## Deploy on Netlify
1. Put these files in the root of the GitHub repository (index.html at the top level, not inside a folder).
2. On netlify.com choose Add new site, Import an existing project, GitHub, then pick this repository.
3. Leave the build command and publish directory empty and deploy.
4. In Site configuration, change the site name, for example brothersgrasscutters, to get brothersgrasscutters.netlify.app.
5. After the first deploy, open Forms in the Netlify dashboard. `booking` and `plan-request` should be listed. If not, trigger a redeploy.
6. Add an email alert: Forms, Form notifications, Add notification, Email notification, pick each form and enter your email.
7. Send a test booking from your phone and check it arrives.

Menu names on Netlify can change slightly over time.

## Monthly plan
The plan form collects requests only. After checking the customer has booked before, send them your Stripe payment link by text. Stripe handles the monthly charge and lets customers cancel.

## Not included
There are no customer accounts, in-site admin page or automatic re-cut reminders. The Netlify Forms list is your booking list, and it can usually be exported as a CSV.
