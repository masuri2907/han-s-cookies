# Han's Cookies Website

A starter e-commerce website built with HTML, CSS and plain JavaScript. No installation is needed.

## Files

| File | What it does | Do you edit it? |
|---|---|---|
| `products.js` | Business details, products, prices, promotions, delivery, payment options, reviews, FAQ | **Yes, most often** |
| `translations.js` | Every on-screen word in English, Bahasa Melayu, 中文 and தமிழ் | Yes, to change wording |
| `style.css` | Colours (at the top) and layout | Only to restyle |
| `index.html` | Page structure | Rarely |
| `script.js` | Cart, checkout, filters and languages | No need |
| `images/` | Your product and bakery photos | Add files here |

## Try it on your computer

Double-click `index.html`. It opens in your web browser.

## Step 1: Add your business details

In `products.js`, replace the values in `BUSINESS`. For WhatsApp, use the country code and number with no `+` or spaces, for example `60123456789`. This number receives all orders.

## Step 2: Change products and prices

In `products.js`, find `PRODUCTS`.

- **Change a price:** edit the number after `price:`. Type the number only, without "RM".
- **Mark sold out:** change `stock: true` to `stock: false`.
- **Add a product:** copy one whole block from `{` to `},`, paste it below, then change the `id` (no spaces, unique) and the details.
- **Remove a product:** delete its whole block.

## Step 3: Add product photos

1. Put your photo in the `images` folder, for example `classic.jpg`. A square photo about 800 × 800 pixels works best.
2. In `products.js`, change `image: ""` to `image: "images/classic.jpg"`.

Until you do this, the site shows an emoji instead, so no picture links break.

## Step 4: Promotions and discount codes

- **Show or hide a banner:** change `active: true` to `active: false` in `PROMOTIONS`. Delete a block to remove it.
- **Discount codes:** edit `PROMO_CODES`. Use `"percent"` for a percentage or `"fixed"` for a fixed RM amount.

## Step 5: Delivery and payments

- **Delivery:** `DELIVERY` sets the fee and the subtotal for free delivery.
- **Payment options:** `PAYMENT_METHODS` switches each option on or off.
- **FPX and card payments** must stay off (`enabled: false`) until you connect a secure payment gateway. Never type card details into this website.

## Step 6: Change the wording

Open `translations.js`. Change the text in quotes for any language. If a word is missing in a language, the English text appears instead. Ask a native speaker to check the Malay, Chinese and Tamil text before launch.

## Step 7: Publish the website

The simplest free options:

1. **Netlify Drop:** go to app.netlify.com/drop and drag the whole `hans-cookies` folder onto the page. You receive a web address straight away.
2. **GitHub Pages:** upload the files to a GitHub repository, then turn on Pages in the repository settings.

Share the web address on WhatsApp, Instagram and Facebook. Every time you edit a file, upload the updated folder again.

## Before going live, complete these

- Replace the demo products, prices, reviews and FAQ answers with real information.
- Add real product photos.
- Write the Delivery, Refund, Privacy and Terms policies. Each one can become its own page.
- Translate product descriptions, FAQ answers and policies into the other three languages.
- Connect a secure payment gateway before turning on FPX or card payments.
- Confirm your business details and your WhatsApp number.
