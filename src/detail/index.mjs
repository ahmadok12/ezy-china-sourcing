// In-depth content for each generated category page. Merged onto the entries in cats.mjs and cats-more.mjs by slug.
// h1, title, desc: search headline, <title> and meta description. intro: the opening answer. items: overrides the product lines.
// hubs: [place, province, what it makes]. moq, port, hs, load: order facts. sample, prod: [min, max] weeks.
// specs: [choice, options, what it changes]. fails: one "we stop the order if" line per entry in checks, same order.
// mk: paperwork by market. faq: extra questions. rel: related category slugs.
// shots: the four photos on the page, in order: factory, product, check, packing. Each is a prompt line and the alt text.
import wholesale from './wholesale.mjs';
import ecom from './ecom.mjs';
import equip from './equip.mjs';
export const DETAIL = { ...wholesale, ...ecom, ...equip };
