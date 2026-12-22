export const SITE = 'https://www.ezychinasourcing.com'; // placeholder domain
export const BRAND = 'EzyChinaSourcing';
export const EMAIL = 'ezychinasourcing@gmail.com';
export const PHONE = '+86 000 0000 0000'; // placeholder
// The Google Apps Script web app link (ends in /exec) that emails quote requests. Empty = preview mode: forms say so and send nothing.
export const QUOTE_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxeJM597oEy_Pr4WbBpWHnt1Iph0AurDu8zzFuk7iDkp1WqUTN40GaSHawjQ2Nqo04ejQ/exec';
export const PAGES = [
  { slug: 'electronics', name: 'Electronics and components', sub: 'Gadgets, chargers, PCBs, parts', group: 'p' },
  { slug: 'kitchen-home', name: 'Kitchen and home', sub: 'Kitchenware, decor, commercial kitchens', group: 'p' },
  { slug: 'medical-supplies', name: 'Medical supplies', sub: 'Consumables, devices, clinic fit-outs', group: 'p' },
  { slug: 'gym-equipment', name: 'Complete gym fit-outs', sub: 'Strength, cardio, flooring, shipped as one', group: 't' },
  { slug: 'container-homes', name: 'Prefab container homes', sub: 'Modules, interiors, site kits', group: 't' },
  { slug: 'ecommerce-sellers', name: 'Amazon and online sellers', sub: 'Private label, toys, accessories, FBA prep', group: 'w' },
  { slug: 'wholesalers', name: 'Wholesalers and distributors', sub: 'Mixed containers, repeat orders', group: 'w' },
  { slug: 'complete-equipment', name: 'Complete equipment sourcing', sub: 'Whole fit-outs, shipped as one project', group: 't' },
];
// The three buyer groups that organise the menu, home page and footer: [name, link, thumbnail].
// The first TOP of each group are the most common and show as thumbnails; the rest sit behind "more categories".
export const TOP = 10;
export const GROUPS = [
  { id: 'wholesale', name: 'Wholesalers', hub: 'wholesalers.html', img: 'wholesale-hero.jpg', sub: 'Mixed containers and repeat orders for distributors and retail chains', cats: [
    ['Consumer electronics', 'electronics.html', 'electronics-hero.jpg'], ['Mobile accessories', 'electronics.html', 'electronics-accessories.jpg'], ['Kitchenware and tableware', 'kitchen-home.html', 'kitchen-cookware.jpg'],
    ['Furniture', 'furniture.html', 'cat-furniture.jpg'], ['Home decor and textiles', 'kitchen-home.html#decor', 'kitchen-decor.jpg'], ['Lighting and LED', 'lighting-led.html', 'cat-lighting.jpg'],
    ['Small home appliances', 'small-appliances.html', 'cat-appliances.jpg'], ['Apparel and bags', 'apparel-bags.html', 'cat-apparel.jpg'], ['Toys and baby', 'ecommerce-sellers.html#toys', 'ecom-toys.jpg'],
    ['Building materials', 'building-materials.html', 'cat-building.jpg'],
    ['Electronic components', 'electronics.html#components', 'electronics-reels.jpg'], ['Hardware and tools', 'hardware-tools.html', 'cat-hardware.jpg'], ['Auto parts and spares', 'auto-parts.html', 'cat-auto-parts.jpg'],
    ['Home textiles', 'home-textiles.html', 'cat-textiles.jpg'], ['Bathroom and sanitary ware', 'bathroom-sanitary.html', 'cat-bathroom.jpg'], ['Sports goods', 'sports-goods.html', 'cat-sports.jpg'],
    ['Gifts, promo and seasonal', 'gifts-promo.html', 'cat-gifts.jpg'], ['Jewelry and accessories', 'jewelry-accessories.html', 'cat-jewelry.jpg'], ['Footwear', 'footwear.html', 'cat-footwear.jpg'],
    ['Stationery and packaging', 'stationery-packaging.html', 'cat-stationery.jpg'], ['Medical and PPE consumables', 'medical-supplies.html', 'medical-consumables.jpg'] ] },
  { id: 'ecom', name: 'Amazon and ecom sellers', hub: 'ecommerce-sellers.html', img: 'ecom-prep.jpg', sub: 'Private label, small first orders and FBA-ready prep', cats: [
    ['Phone and tech accessories', 'ecommerce-sellers.html#accessories', 'cat-phone.jpg'], ['Kitchen gadgets', 'kitchen-home.html', 'cat-kitchen-gadgets.jpg'], ['Home and storage', 'kitchen-home.html#decor', 'cat-storage.jpg'],
    ['Smart home gadgets', 'smart-home.html', 'cat-smart-home.jpg'], ['Pet supplies', 'pet-supplies.html', 'cat-pet.jpg'], ['Beauty tools', 'beauty-tools.html', 'cat-beauty.jpg'],
    ['Fitness accessories', 'fitness-accessories.html', 'cat-fitness.jpg'], ['Toys and games', 'ecommerce-sellers.html#toys', 'ecom-studio.jpg'], ['Baby products', 'baby-products.html', 'cat-baby.jpg'],
    ['Car accessories', 'car-accessories.html', 'cat-car.jpg'],
    ['Outdoor and camping', 'outdoor-camping.html', 'cat-outdoor.jpg'], ['Kitchen storage and organisers', 'kitchen-storage.html', 'cat-kitchen-storage.jpg'], ['Gaming accessories', 'gaming-accessories.html', 'cat-gaming.jpg'],
    ['Wellness and massage devices', 'wellness-massage.html', 'cat-wellness.jpg'], ['Party and seasonal products', 'party-seasonal.html', 'cat-party.jpg'], ['Garden tools and accessories', 'garden-tools.html', 'cat-garden.jpg'],
    ['Jewelry and accessories', 'jewelry-accessories.html', 'cat-jewelry.jpg'], ['Custom packaging and inserts', 'custom-packaging.html', 'cat-packaging.jpg'] ] },
  { id: 'equip', name: 'Complete equipment sourcing', hub: 'complete-equipment.html', img: 'equip-hero.jpg', sub: 'Whole fit-outs bought from many factories and shipped as one', cats: [
    ['Gym and fitness centres', 'gym-equipment.html', 'gym-floor.jpg'], ['Commercial kitchens', 'kitchen-home.html#commercial', 'kitchen-commercial.jpg'], ['Hotel and furniture fit-outs', 'hotel-fit-out.html', 'equip-hotel.jpg'],
    ['Retail and supermarket fit-outs', 'retail-fit-out.html', 'equip-retail.jpg'], ['Clinics and medical facilities', 'medical-supplies.html#clinics', 'medical-clinic.jpg'], ['Prefab and container homes', 'container-homes.html', 'container-hero.jpg'],
    ['Cafés and coffee shops', 'cafe-coffee-shop.html', 'cat-cafe.jpg'], ['Cold rooms and refrigeration', 'cold-rooms.html', 'cat-cold-room.jpg'], ['Solar and power systems', 'solar-power.html', 'equip-solar.jpg'],
    ['Salons and spas', 'salon-fit-out.html', 'equip-salon.jpg'],
    ['Schools and offices', 'school-office-fit-out.html', 'equip-school.jpg'], ['Warehouses and racking', 'warehouse-racking.html', 'equip-warehouse.jpg'], ['Commercial laundry', 'commercial-laundry.html', 'cat-laundry.jpg'],
    ['Bakery and food production', 'bakery-food-production.html', 'cat-bakery.jpg'], ['Packaging and bottling machinery', 'packaging-bottling.html', 'cat-bottling.jpg'], ['Agriculture and greenhouses', 'agriculture-greenhouses.html', 'cat-greenhouse.jpg'],
    ['CNC and workshop machinery', 'cnc-workshop.html', 'cat-cnc.jpg'], ['Playgrounds and amusement', 'playgrounds-amusement.html', 'cat-playground.jpg'], ['Construction machinery and steel structures', 'construction-steel.html', 'cat-steel.jpg'],
    ['Event and stage equipment', 'event-stage.html', 'cat-event.jpg'] ] },
];
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const arrow = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
export const chop = (fill = '#c8102e', ink = '#fff') => `<svg class="chop" viewBox="0 0 40 40" aria-hidden="true"><path d="M3 4.5 36.2 3 37 36.4 3.6 37.2Z" fill="${fill}"/><path d="M6.5 7.4 33.4 6.6 33.8 33.2 7 33.9Z" fill="none" stroke="${ink}" stroke-width="1.4"/><text x="20.3" y="29" text-anchor="middle" font-family="'Ma Shan Zheng','STKaiti','KaiTi',serif" font-size="23" fill="${ink}">易</text></svg>`;

export const rfq = ({ id = 'rfq', extra = '', product = '', placeholder = 'Product, specs, links to listings or photos you like', qty = 'e.g. 2,000 units, or one 40ft container' } = {}) => `
<form class="rfq" id="${id}" novalidate data-endpoint="${QUOTE_ENDPOINT}">
  <div class="fld"><label for="${id}-name">Your name</label><input id="${id}-name" name="name" autocomplete="name" required><p class="err" id="${id}-name-err" aria-live="polite"></p></div>
  <div class="fld"><label for="${id}-email">Work email</label><input id="${id}-email" name="email" type="email" autocomplete="email" required><p class="err" id="${id}-email-err" aria-live="polite"></p></div>
  <div class="fld"><label for="${id}-co">Company <span class="hint">(optional)</span></label><input id="${id}-co" name="company" autocomplete="organization"></div>
  <div class="fld"><label for="${id}-country">Ship to (country and city)</label><input id="${id}-country" name="destination" autocomplete="country-name" required><p class="err" id="${id}-country-err" aria-live="polite"></p></div>${extra}
  <div class="fld full"><label for="${id}-prod">What do you want to source?</label><textarea id="${id}-prod" name="product" placeholder="${esc(placeholder)}" required>${esc(product)}</textarea><p class="err" id="${id}-prod-err" aria-live="polite"></p></div>
  <div class="fld"><label for="${id}-qty">Quantity <span class="hint">(rough is fine)</span></label><input id="${id}-qty" name="quantity" placeholder="${esc(qty)}"></div>
  <div class="fld"><label for="${id}-wa">WhatsApp or phone <span class="hint">(optional)</span></label><input id="${id}-wa" name="phone" type="tel" autocomplete="tel"></div>
  <div class="vh" aria-hidden="true"><label>Leave this empty<input name="trap" tabindex="-1" autocomplete="off"></label></div>
  <div class="rfq-foot"><button class="btn" type="submit" data-label="Send my request">Send my request</button><small>Free to ask. We reply within one working day with questions or a first plan, and we never share your product details.</small></div>
  <p class="rfq-done" role="status" tabindex="-1" hidden></p>
</form>`;

export const faqHTML = (faq, cls = 'faq-row') => faq.map(([q, a]) => `<div class="${cls}"><h3>${q}</h3><p>${a}</p></div>`).join('');



// The ship that sails from Shanghai to the buyer's port. Sits in the home page shipping section and moves as it is scrolled past.
export const shipRoute = `<div class="sb" aria-hidden="true"><div class="sb-sea"></div><div class="sb-wake"></div><div class="sb-route"><span class="sb-p" style="--x:0" data-x="0"><i></i><em>Shanghai</em></span><span class="sb-p" style="--x:0.3" data-x="0.3"><i></i><em>Singapore</em></span><span class="sb-p" style="--x:0.52" data-x="0.52"><i></i><em>Jebel Ali</em></span><span class="sb-p" style="--x:0.74" data-x="0.74"><i></i><em>Rotterdam</em></span><span class="sb-p" style="--x:1" data-x="1"><i></i><em>Your port</em></span></div><svg class="sb-ship" viewBox="0 0 64 30"><g class="sb-bob"><path d="M2 18h60l-7 10H9Z" fill="#dc1928"/><path d="M2 18h60v3H2z" fill="#952625"/><rect x="10" y="10" width="9" height="8" fill="#e0a912"/><rect x="20" y="10" width="9" height="8" fill="#4a6f84"/><rect x="30" y="10" width="9" height="8" fill="#f2efe8"/><rect x="20" y="3" width="9" height="7" fill="#e0a912"/><rect x="10" y="3" width="9" height="7" fill="#f2efe8"/><rect x="45" y="5" width="10" height="13" fill="#f2efe8"/><rect x="47" y="7" width="6" height="3" fill="#10314f"/><rect x="49" y="0" width="3" height="5" fill="#10314f"/></g></svg></div>`;
