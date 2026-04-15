DROP REAL PRODUCT IMAGES HERE
=============================

The website looks for files named:

    1.jpg, 2.jpg, 3.jpg, ... 160.jpg

Each filename is the product_id from lib/seedData.js. For example:

    1.jpg   →  iPhone 16
    5.jpg   →  Redmi Note 15
    21.jpg  →  Nike Air Force 1
    61.jpg  →  Apple Shimla 1kg
    141.jpg →  LG 1.5T 5★ Split AC

If a file is missing, the card automatically falls back to a clean
coloured SVG card showing the product name and brand — never a random
photo of a person.

WHERE TO GET IMAGES FAST
------------------------
1. Open lib/seedData.js, copy the product name (e.g. "iPhone 16").
2. Search Google Images → click an image → "Save image as..." →
   save it as <product_id>.jpg into this folder.
3. ~400x400 px is ideal but any size works (CSS does object-fit: cover).

You don't have to fill all 160 — every missing one just shows the SVG
fallback. Even filling the most-recommended 40-50 makes the demo look
great.
