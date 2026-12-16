# Web2print – SGL Internal Shop (Astro)

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # output in dist/
    npm run preview

Structure
- src/layouts/Base.astro  – <head>, favicon, font preload, scripts (build-time cache-bust replaces the manual ?v=)
- src/layouts/Shop.astro  – shell for all pages behind the login
- src/pages/*.astro       – index (login), home, shop, category, product, search, checkout
- src/components/         – LoginCard
- src/styles/global.css   – all CSS (bundled and hashed by Astro)
- public/assets/          – fonts, icons, images, products, hover
- public/js/              – products.js, i18n.js, script.js (page logic, unchanged)
- netlify.toml            – build command and publish folder
