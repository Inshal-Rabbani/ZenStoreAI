![Zen Store · Shoe catalogue · Shopping assistant · JavaScript](overview.png)

[**Visit the interactive storefront ↗**](https://inshal-rabbani.github.io/ZenStoreAI/) · [Run locally](#run-the-storefront) · [Demo walkthrough](#walk-through-an-order) · [Chatbase loader](Chat-Bot/bot.js)

A browser-based shoe store built for a university ICAT project. Browse three collections, compare products, update your cart and follow a demo order through checkout. The shopping assistant uses an embedded Chatbase widget.

[Project report](docs/ICAT_Report.docx) · [Technical documentation](docs/ICAT_Documentation.docx) · [Presentation](docs/ICAT_Presentation.pptx) · [Poster](docs/ICAT_Poster.pptx)

## Browser demo

[![Zen Store catalogue with collection filters, search, sorting and a shopping bag](preview.jpg)](https://inshal-rabbani.github.io/ZenStoreAI/)

The browser demo includes the three original collections, search, sorting, a bag and a simulated checkout. It keeps the bag in this tab and collects no customer information. The original course project has separate pages for accounts, orders and the Chatbase widget. Run `python catalog.py --check` to verify all 78 entries and their image paths. Rebuild with `python catalog.py` after editing the original collections.

## Run the storefront

```sh
git clone https://github.com/Inshal-Rabbani/ZenStoreAI.git
cd ZenStoreAI
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local store](http://127.0.0.1:8000/01.home.html). The home page uses paths that start at the server root. Starting the server inside `ZenStoreAI` keeps links, images and styles working together.

## Walk through an order

| Step | What to try | Source |
| :--- | :--- | :--- |
| Browse | Open the [men’s](02.men.html), [women’s](02.women.html) or [sports](02.sports.html) collection. | [Home](01.home.html) |
| Choose | Inspect a shoe and add it to your cart. | [Product page](02.p_descryption.html) |
| Review | Change a quantity and refresh to see what persists. | [Cart](03.cart.html) |
| Check out | Explore cash on delivery using dummy information. | [Checkout](07.checkout.html) |
| Manage | Inspect local orders in the same browser. | [Admin panel](admin.html) |

## What runs locally

The project uses HTML, CSS and JavaScript with Bootstrap, jQuery, Font Awesome and Lottie. The cart and admin pages use the browser’s `localStorage`. A different browser or origin has separate data.

The [assistant loader](Chat-Bot/bot.js) contacts Chatbase. The widget depends on internet access and the configured external service. Use sample data for the demo and avoid entering real passwords, payment information or personal details.

[Inshal Raza Rabbani](https://github.com/Inshal-Rabbani) · [MIT license](LICENSE)
