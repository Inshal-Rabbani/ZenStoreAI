# Zen Store

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

A front-end e-commerce website for shoes, with an AI shopping assistant chatbot. Built as a university ICAT
project: a complete shopping flow from browsing to checkout, plus an admin panel, written in plain HTML, CSS and
JavaScript.

## Features

- **Catalogue:** men, women and sports collections (boots, formal shoes, joggers, loafers, sneakers, sandals,
  flats, running and basketball shoes), each with a product details page.
- **Cart and checkout:** add to cart, change quantities, checkout with EasyPaisa or cash on delivery.
- **Accounts:** sign-up, login and a profile page with order history, kept in the browser's `localStorage`.
- **Admin panel:** approve or reject payment requests and manage orders.
- **AI assistant:** a Chatbase chatbot on every page answers shopping questions.
- **Responsive UI** with Font Awesome icons and Lottie animations.

## Run it locally

The pages use root-relative links (for example `/01.home.html`), so serve the folder with any static web server
rather than opening the files directly. With Python:

```bash
git clone https://github.com/Inshal-Rabbani/ZenStoreAI.git
cd ZenStoreAI
python -m http.server 8000
```

Then open <http://localhost:8000>. With VS Code, the Live Server extension works too.

## Project structure

```
ZenStoreAI/
├── index.html               # redirects to the home page
├── 01.home.html             # home page
├── 02.men.html, 02.women.html, 02.sports.html   # collections
├── 02.p_descryption.html    # product details
├── 03.cart.html             # cart
├── 05.login.html, 06.signup.html
├── 07.checkout.html         # checkout and payment
├── 08.profile.html          # profile and orders
├── admin.html               # admin panel
├── 1.Header-Footer/style.css    # shared header and footer styles
├── 1.Products-htmls/All Products/   # product images by category
├── Chat-Bot/bot.js          # AI chatbot loader
├── Pictures/                # site images, logos, payment and social icons
├── SVG/                     # icons and favicon
└── docs/                    # project report, documentation, presentation and poster
```

## Documentation

The `docs/` folder has the project report, the technical documentation, the presentation and the poster.

## Tech stack

HTML5 · CSS3 · JavaScript · Bootstrap · jQuery · Font Awesome · LottieFiles · Chatbase (AI chatbot)

## Author

**Inshal Raza Rabbani** · [GitHub](https://github.com/Inshal-Rabbani)

## License

[MIT](LICENSE)
