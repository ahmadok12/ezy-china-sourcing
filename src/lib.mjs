export const SITE = 'https://www.ezychinasourcing.com'; // placeholder domain
export const BRAND = 'EzyChinaSourcing';
export const EMAIL = 'hello@ezychinasourcing.com'; // placeholder
export const PHONE = '+86 000 0000 0000'; // placeholder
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
// The three buyer groups that organise the menu, home page and footer: [name, link, thumbnail]
export const GROUPS = [
  { id: 'wholesale', name: 'Wholesalers', hub: 'wholesalers.html', img: 'wholesale-hero.jpg', sub: 'Mixed containers and repeat orders for distributors and retail chains', cats: [
    ['Kitchenware and tableware', 'kitchen-home.html', 'kitchen-cookware.jpg'], ['Home decor and textiles', 'kitchen-home.html#decor', 'kitchen-decor.jpg'], ['Toys and baby', 'ecommerce-sellers.html#toys', 'ecom-toys.jpg'],
    ['Mobile accessories', 'electronics.html', 'electronics-accessories.jpg'], ['Consumer electronics', 'electronics.html', 'electronics-hero.jpg'], ['Electronic components', 'electronics.html#components', 'electronics-reels.jpg'],
    ['Hardware and tools', 'hardware-tools.html', 'cat-hardware.jpg'], ['Stationery and packaging', 'stationery-packaging.html', 'cat-stationery.jpg'], ['Apparel and bags', 'apparel-bags.html', 'cat-apparel.jpg'],
    ['Medical and PPE consumables', 'medical-supplies.html', 'medical-consumables.jpg'] ] },
  { id: 'ecom', name: 'Amazon and ecom sellers', hub: 'ecommerce-sellers.html', img: 'ecom-prep.jpg', sub: 'Private label, small first orders and FBA-ready prep', cats: [
    ['Kitchen gadgets', 'kitchen-home.html', 'cat-kitchen-gadgets.jpg'], ['Phone and tech accessories', 'ecommerce-sellers.html#accessories', 'cat-phone.jpg'], ['Home and storage', 'kitchen-home.html#decor', 'cat-storage.jpg'],
    ['Pet supplies', 'pet-supplies.html', 'cat-pet.jpg'], ['Beauty tools', 'beauty-tools.html', 'cat-beauty.jpg'], ['Fitness accessories', 'fitness-accessories.html', 'cat-fitness.jpg'],
    ['Toys and games', 'ecommerce-sellers.html#toys', 'ecom-studio.jpg'], ['Baby products', 'baby-products.html', 'cat-baby.jpg'], ['Outdoor and camping', 'outdoor-camping.html', 'cat-outdoor.jpg'],
    ['Car accessories', 'car-accessories.html', 'cat-car.jpg'] ] },
  { id: 'equip', name: 'Complete equipment sourcing', hub: 'complete-equipment.html', img: 'equip-hero.jpg', sub: 'Whole fit-outs bought from many factories and shipped as one', cats: [
    ['Gym and fitness centres', 'gym-equipment.html', 'gym-floor.jpg'], ['Commercial kitchens', 'kitchen-home.html#commercial', 'kitchen-commercial.jpg'], ['Clinics and medical facilities', 'medical-supplies.html#clinics', 'medical-clinic.jpg'],
    ['Prefab and container homes', 'container-homes.html', 'container-hero.jpg'], ['Hotel and furniture fit-outs', 'hotel-fit-out.html', 'equip-hotel.jpg'], ['Retail and supermarket fit-outs', 'retail-fit-out.html', 'equip-retail.jpg'],
    ['Salons and spas', 'salon-fit-out.html', 'equip-salon.jpg'], ['Schools and offices', 'school-office-fit-out.html', 'equip-school.jpg'], ['Solar and power systems', 'solar-power.html', 'equip-solar.jpg'],
    ['Warehouses and racking', 'warehouse-racking.html', 'equip-warehouse.jpg'] ] },
];
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const arrow = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
export const chop = (fill = '#c8102e', ink = '#fff') => `<svg class="chop" viewBox="0 0 40 40" aria-hidden="true"><path d="M3 4.5 36.2 3 37 36.4 3.6 37.2Z" fill="${fill}"/><path d="M6.5 7.4 33.4 6.6 33.8 33.2 7 33.9Z" fill="none" stroke="${ink}" stroke-width="1.4"/><text x="20.3" y="29" text-anchor="middle" font-family="'Ma Shan Zheng','STKaiti','KaiTi',serif" font-size="23" fill="${ink}">易</text></svg>`;

export const rfq = ({ id = 'rfq', extra = '', product = '', placeholder = 'Product, specs, links to listings or photos you like', qty = 'e.g. 2,000 units, or one 40ft container' } = {}) => `
<form class="rfq" id="${id}" novalidate data-endpoint="">
  <div class="fld"><label for="${id}-name">Your name</label><input id="${id}-name" name="name" autocomplete="name" required><p class="err" id="${id}-name-err" aria-live="polite"></p></div>
  <div class="fld"><label for="${id}-email">Work email</label><input id="${id}-email" name="email" type="email" autocomplete="email" required><p class="err" id="${id}-email-err" aria-live="polite"></p></div>
  <div class="fld"><label for="${id}-co">Company <span class="hint">(optional)</span></label><input id="${id}-co" name="company" autocomplete="organization"></div>
  <div class="fld"><label for="${id}-country">Ship to (country and city)</label><input id="${id}-country" name="destination" autocomplete="country-name" required><p class="err" id="${id}-country-err" aria-live="polite"></p></div>${extra}
  <div class="fld full"><label for="${id}-prod">What do you want to source?</label><textarea id="${id}-prod" name="product" placeholder="${esc(placeholder)}" required>${esc(product)}</textarea><p class="err" id="${id}-prod-err" aria-live="polite"></p></div>
  <div class="fld"><label for="${id}-qty">Quantity <span class="hint">(rough is fine)</span></label><input id="${id}-qty" name="quantity" placeholder="${esc(qty)}"></div>
  <div class="fld"><label for="${id}-wa">WhatsApp or phone <span class="hint">(optional)</span></label><input id="${id}-wa" name="phone" type="tel" autocomplete="tel"></div>
  <div class="rfq-foot"><button class="btn" type="submit" data-label="Send my request">Send my request</button><small>Free to ask. We reply within one working day with questions or a first plan, and we never share your product details.</small></div>
  <p class="rfq-done" role="status" tabindex="-1" hidden></p>
</form>`;

export const faqHTML = (faq, cls = 'faq-row') => faq.map(([q, a]) => `<div class="${cls}"><h3>${q}</h3><p>${a}</p></div>`).join('');

