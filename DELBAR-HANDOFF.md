# Delbar Mezon · Issue 01

This React preview is a design reference, not an installable WordPress theme. The product catalog, offers, and best-seller order are sample content. No checkout, inventory, payment, or account backend is connected.

## WordPress implementation

| Preview | Elementor Pro / WoodMart / WooCommerce |
| --- | --- |
| Campaign cover | Use a full-viewport first section with desktop and portrait WebP sources. Use a short CSS reveal for the cover and reduced-motion support. Keep homepage content accessible without the animation. |
| Homepage spread, category index, and journal | Build with Elementor containers and responsive image crops. Keep the heading and caption as selectable text and preserve the RTL reading order. Link the category index to WooCommerce product-category archives. |
| New Arrivals | Use WooCommerce product templates in Elementor Loop Grid. Style the first item as the lead image and offset the supporting images at wider sizes. Source prices from WooCommerce, not the prototype. |
| Delbar Picks | Use an on-sale product query. Keep the former and current prices visible together, including in the detail view. |
| Best Sellers | Use WooCommerce sales order for the live product query. Pair a selectable product index with a preview image; preserve keyboard access and a direct product link. |
| Header, mobile menu, and product interactions | Map the existing category tree to the WoodMart menu builder. Use the theme’s cart, wishlist, and WooCommerce account views. |
| Contact and footer | Use a global Elementor footer and native WhatsApp and Instagram links. Keep the phone number and handle left-to-right within the Persian layout. |

The campaign and editorial crops are in `public/delbar/issue-*.webp`. Body typography uses Vazirmatn; Bodoni Moda is reserved for English editorial display headings. The four brand tokens are defined in `src/index.css`.
