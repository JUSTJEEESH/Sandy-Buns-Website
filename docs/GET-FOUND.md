# Get Sandy Buns found

These steps need an account or the owners. They are in order of impact.

## 1. Google Business Profile (the owners)

For "breakfast near me" searches, this matters more than the website. At https://business.google.com:

- Claim the listing if nobody has. Do not create a second one.
- Hours: Monday to Saturday, 8am to 3pm. Closed Sunday. Add holiday hours too.
- Main category: whichever fits best of Breakfast restaurant, Bakery or Cafe. Add the others as extra categories.
- Turn on card payments, takeout, outdoor seating and dogs allowed, if true.
- Set the website link and add the menu.
- Upload at least 20 real photos: cinnamon buns, top plates, the blue porch, the sign.
- Reply to every review. Put a QR code to the review link on the counter. Never offer anything in return for a review.

## 2. Own domain

`sandybunsroatan.com` appeared unregistered on 1 January 2027, although the restaurant's Facebook page advertises it. Register it in the owners' name.

1. In Netlify, open Domain management and add the domain. Follow the DNS steps.
2. Wait until https://sandybunsroatan.com loads the site.
3. In Netlify, set the environment variable `NEXT_PUBLIC_SITE_URL` to `https://sandybunsroatan.com` and redeploy. Links, sitemap and redirects from the old address all follow it. Do not do this before step 2 works, or visitors get redirected to a dead address.
4. In GitHub, add an Actions variable `SITE_URL` with the same value.
5. Update the link on Google, Facebook, Instagram, Tripadvisor and Roatán Insider.

## 3. Google Search Console

At https://search.google.com/search-console, ideally after the domain is connected:

1. Add the site as a URL prefix. Choose the HTML tag method and paste the code into `verification.google` in `src/lib/siteConfig.ts`.
2. Submit `sitemap.xml` under Sitemaps.
3. Use URL inspection, then Request indexing, for the home page, menu and each guide.

## 4. Bing Webmaster Tools

At https://www.bing.com/webmasters, import the site from Search Console. Also claim the listing at https://www.bingplaces.com.

## 5. Everywhere else

Use the same name, phone, hours and website on Apple Business Connect, Tripadvisor, Facebook, RoatanYP and Wanderlog. Ask local hotels, dive shops and bloggers to link to the site.

## Measure it

Check Search Console monthly: which searches show the site, and how many people click. Improve the guide closest to page one first.
