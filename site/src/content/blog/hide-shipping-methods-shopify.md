---
title: "How to hide shipping methods on Shopify"
description: "How to hide, rename or reorder shipping methods at Shopify checkout by product, order total, country or customer, and what Shopify can do without an app."
date: 2026-12-29
category: "Cart & checkout"
cover: "features/delivery-rules"
coverAlt: "Demo checkout with Express shipping hidden by a delivery rule because the cart has a candle"
feature: "delivery_rules"
---

To hide a shipping method on Shopify, start with your shipping settings: a rate only shows for the countries, products and order sizes you set it up for. To hide a method because of one product in a mixed cart, or by type of customer, you need an app with delivery rules. CRO Toolbox has delivery rules on every plan, including Free. One limit to know first: its rules never hide the cheapest option. Below is what Shopify can do alone, when a rule helps, and how to set one up.

## Can Shopify hide shipping methods without an app?

Often, yes. Try these in **Settings → Shipping and delivery** before you add a rule:

- **By country.** Rates belong to shipping zones. Remove a rate from a zone and shoppers there no longer see it.
- **By order total or weight.** A flat rate can be limited to a price range or a weight range.
- **By product.** A custom shipping profile gives chosen products their own rates.

Shipping profiles have a catch: when a cart mixes products from different profiles, Shopify combines their rates at checkout. The shopper may then see a combined price instead of the clear choice you planned. That is where a delivery rule is simpler.

## When does a delivery rule help?

1. **Fragile or heavy products.** Hide Express when the cart has a glass candle, even if the other items could go by express.
2. **Free shipping reached.** Hide the paid Standard option once the order gets free shipping, so shoppers don't see two similar choices.
3. **First orders and guests.** Keep a special delivery option for returning customers only.
4. **Unclear names.** Rename "Standard" to "Standard, 3 to 5 days" so shoppers know what they are choosing.
5. **Too many options.** Move the one you prefer higher in the list, below the cheapest.

## How do I hide a shipping method with CRO Toolbox?

1. Open **Cart & Checkout → Delivery rules** in the app and click **Add a rule**.
2. In **Delivery option name contains**, type the name as shoppers see it at checkout, for example Express. The rule picks every option whose name contains that text.
3. Under **Do this**, pick **Hide it**, **Rename it** (and type the new name) or **Move it** (and pick the new position).
4. Switch on **Only under certain conditions** and set what you need: order total at least, order total at most, shipping to countries, the shopper (guests, first order or returning customers), or cart has any of these products. The rule acts when every condition you set is met.
5. Check that the rule and the switch at the top of the page are both on, then save.
6. Place a test order that meets the conditions and one that doesn't, and check what checkout shows.

Rules run from top to bottom, and you can move them up or down. More in the [checkout rules help guide](/help/checkout/).

## Why is my shipping method still showing?

- **It is the cheapest option.** Shopify wants the cheapest option to stay first and selected, so the app's rules never hide it or move another option above it. If you need to remove it, change the rate itself in your shipping settings.
- **It is the only option left.** The last option always stays, so shoppers can still check out.
- **The name doesn't match.** Use the name shown at checkout, which can differ from the name in your settings.
- **One condition isn't met.** A rule with a country and an order total needs both.

Two more things to know: Shopify keeps the carrier's name in front of a renamed option, and rules work by country, not by city or postcode.

## How does CRO Toolbox help?

CRO Toolbox is your whole sales toolkit in one Shopify app: bundles, upsells and cross sells, store sections, loyalty and rewards, tracking and returns. Delivery rules, [payment rules](/blog/hide-payment-methods-shopify/) and [order limits](/blog/minimum-order-amount-shopify/) count together as checkout rules:

- **Free**: 3 checkout rules switched on at once.
- **Starter**, $5.99 a month: 6 checkout rules, plus every offer, bundle and storefront tool.
- **Growth**, $19.99 a month: unlimited checkout rules, plus offer results, Track and Returns pages and loyalty.

Paid plans have a 14 day free trial. See the [delivery rules feature](/features/delivery-rules/), the [hide shipping methods page](/shopify-hide-shipping-methods/) and [pricing](/pricing/). CRO Toolbox is [on the Shopify App Store](https://apps.shopify.com/cro-toolbox).

## Quick checklist

- Zones, price ranges and shipping profiles checked first
- The method's name exactly as shoppers see it at checkout
- One clear reason for each rule: product, order total, country or customer
- A cheaper option that stays visible for every cart
- Delivery times in the option names
- Two test orders: one that meets the conditions and one that doesn't
