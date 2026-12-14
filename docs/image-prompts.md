# EzyChinaSourcing: image prompts

Save each image with the file name shown and send them back (or drop them in `/assets/img/`). The pages are built so each file drops straight into its slot. Until then, the slots show drawn placeholders.

**Rules for every image**
- Add this to the end of every prompt: `no text, no logos, no brand names, no watermarks, no readable labels`.
- These pictures are illustrations. Don't caption one as "our team", "our factory" or "our client's product" unless it really is. Swap in real photos of your inspectors, office and shipments when you have them; real photos convert better than generated ones.
- Export as JPG or WebP, at least 2400 px on the long side. Keep the aspect ratio given.
- Each page has its own look, so each section below starts with a style line. Paste it at the start of every prompt in that section.

---

## 3D hero background (home page)

File: `home-hero-3d.jpg` (21:9, 3200 × 1370). Optional loop: `home-hero-3d.mp4` (6 to 8 s, seamless).

```
Wide 3D render, soft matte clay style, a calm landscape of stacked shipping cartons, small shipping containers, a coiled cargo strap and a few product shapes (a kettle, a dumbbell, a phone charger, a folded chair) arranged like a tidy architectural model on a flat warm bone-coloured surface (#e2dccf). Objects painted in flat solid colours only: signal red #dc1928, deep maroon #952625, mustard yellow #e0a912, slate blue #4a6f84 and bone. Low isometric camera from the right, long soft shadows from a single low sun on the right, objects clustered in the right 55% of the frame, the left 45% an empty flat bone surface for headline text. Orthographic feel, crisp edges, no gradients in the background, no glow, no bloom, no reflections, no depth-of-field blur, no fog. Ultra clean, editorial, quiet, 8k.
```

For the loop (video tools such as Runway, Kling, Veo or Sora), use the same prompt and add:
```
Camera locked off. Very slow motion: one carton slides into place on a stack, a container door closes, the light shifts slightly. Seamless loop, 7 seconds, no camera shake.
```

If you build it in Spline or Blender instead: same palette, matte (roughness 0.9) materials, one directional light plus a white environment at low strength, orthographic camera, keep the left 45% empty.

---

## Home page

Style line: `Documentary photograph, natural daylight, 35mm lens, muted warm colours with one red or mustard object in frame, calm composition, editorial magazine look,`

| File | Ratio | Prompt |
|---|---|---|
| `home-inspection.jpg` | 1:1 | close-up of a quality inspector's hands measuring a product with a steel tape on a factory inspection table, an open printed checklist and a red ink stamp beside it, cartons stacked behind out of focus |
| `home-factory.jpg` | 16:9 | wide view of a clean, busy Chinese light-industry factory floor, workers at assembly tables in uniform jackets, finished goods in cartons on pallets, high windows, seen from a mezzanine |
| `home-port.jpg` | 3:2 | top-down aerial photograph of a container port terminal, rows of red, maroon, mustard and blue containers in a strict grid, one straddle carrier, late afternoon sun with long shadows |
| `home-market.jpg` | 4:5 | long corridor of a wholesale goods market in Yiwu, small shopfronts packed with samples on both sides, a buyer with a notebook walking away from camera |
| `home-loading.jpg` | 16:9 | view from inside a 40ft shipping container half loaded with brown cartons, stacked tight to the ceiling, daylight from the open doors, a forklift waiting outside |

## Electronics and components

Style line: `Clean technical product photograph, cobalt blue (#1240e0) and pure white set, hard even studio light, precise, high detail,`

| File | Ratio | Prompt |
|---|---|---|
| `electronics-hero.jpg` | 4:3 | exploded view of a USB-C wall charger floating in mid-air, casing, PCB, transformer and prongs separated in a neat line on a cobalt blue background |
| `electronics-smt.jpg` | 16:9 | SMT production line in an electronics factory, pick-and-place machine with a green circuit board inside, operator in an anti-static coat out of focus |
| `electronics-reels.jpg` | 1:1 | top-down flat lay of electronic component tape reels, resistors and ICs in antistatic bags on a white table, one cobalt blue reel |
| `electronics-burnin.jpg` | 4:5 | burn-in test rack with rows of power banks charging, small status lights, technician holding a multimeter |
| `electronics-accessories.jpg` | 3:2 | flat lay of mobile accessories on white: phone cases, cables, earbuds, a magnetic charger, a phone stand, arranged in a strict grid |

## Kitchen and home (incl. commercial kitchens)

Style line: `Warm interior and product photograph, soft window light, celadon green (#8fb3a0) and porcelain blue (#1f4e8c) accents on warm white, calm catalogue style,`

| File | Ratio | Prompt |
|---|---|---|
| `kitchen-hero.jpg` | 4:5 | a row of glazed ceramic bowls and mugs in celadon and blue-and-white porcelain on factory drying racks, a worker's hand placing one more |
| `kitchen-cookware.jpg` | 16:9 | stainless steel pans being polished on a cookware production line, sparks-free, bright metal, steady light |
| `kitchen-decor.jpg` | 1:1 | styled shelf of home decor: vases, woven baskets, a ceramic lamp, linen cushions, against a warm white wall |
| `kitchen-commercial.jpg` | 16:9 | newly installed stainless steel commercial restaurant kitchen, cooking line with ranges, fryers, extraction hood and prep tables, empty and spotless |
| `kitchen-droptest.jpg` | 4:5 | inspector performing a carton drop test on a factory floor, a carton of tableware mid-fall onto a marked spot |

## Medical supplies

Style line: `Clinical documentary photograph, cool white light, white and graphite with teal (#0f7c86) details, sharp, orderly, reassuring,`

| File | Ratio | Prompt |
|---|---|---|
| `medical-hero.jpg` | 4:3 | gloved hands sealing sterile medical consumables into pouches in a cleanroom packing line, staff in full gowns and hair covers |
| `medical-consumables.jpg` | 1:1 | top-down flat lay of medical consumables: nitrile gloves, syringes in packs, gauze, face masks, IV sets, in tidy rows on white |
| `medical-clinic.jpg` | 16:9 | newly fitted small clinic treatment room: examination bed, patient monitor, cabinets, ceiling lights, empty and clean |
| `medical-lab.jpg` | 4:5 | quality lab technician testing gloves with a water leak test, clipboard nearby |

## Complete gym fit-outs

Style line: `Bold high-contrast photograph, hard flash light, black equipment against safety yellow (#ffd400) or concrete, graphic, poster-like,`

| File | Ratio | Prompt |
|---|---|---|
| `gym-hero.png` | 1:1, transparent | cut-out of a black power rack with a loaded barbell, no background (export as PNG with transparency) |
| `gym-floor.jpg` | 16:9 | top-down view of a fully fitted commercial gym: rubber floor, rows of cardio machines, strength stations, dumbbell racks, empty |
| `gym-plates.jpg` | 4:5 | tall stack of black rubber bumper plates in a factory warehouse, one yellow plate on top |
| `gym-welding.jpg` | 3:2 | welder joining a steel frame of a weight machine in a fitness equipment factory, sparks, protective mask |

## Prefab container homes

Style line: `Architectural photograph, overcast soft light, corten orange (#b4532a), concrete grey and black, precise verticals, minimal,`

| File | Ratio | Prompt |
|---|---|---|
| `container-hero.jpg` | 16:9 | two-storey home made of two stacked shipping container modules with large glass windows and a timber deck, on a gravel site at dusk with interior lights on |
| `container-factory.jpg` | 3:2 | container home modules on a factory production line, insulation and window frames being fitted, overhead crane |
| `container-interior.jpg` | 4:5 | interior of a finished container home: compact kitchen, timber floor, white walls, big window to the landscape |
| `container-crane.jpg` | 1:1 | a finished container home module being lifted by a crane onto a truck |

## Amazon and online sellers (incl. toys and mobile accessories)

Style line: `Crisp ecommerce photograph, kraft brown (#c89b62), black and white, flat even light, modern, product-first,`

| File | Ratio | Prompt |
|---|---|---|
| `ecom-hero.jpg` | 4:5 | a neat stack of kraft shipping cartons with blank white labels, a product sample and a phone on top, on a white sweep |
| `ecom-toys.jpg` | 1:1 | toy factory line with wooden and plastic toys being packed into colourful boxes, inspector checking a toy with a small-parts gauge |
| `ecom-studio.jpg` | 3:2 | small product photo studio with a light tent, a kitchen gadget on a white sweep and a camera on a tripod |
| `ecom-prep.jpg` | 16:9 | warehouse prep table, a worker applying barcode labels to poly-bagged products and packing them into cartons |

## Wholesalers and distributors

Style line: `Industrial documentary photograph, overcast daylight, container red (#b0322a), sea green (#1f5e57) and steel grey, wide and orderly,`

| File | Ratio | Prompt |
|---|---|---|
| `wholesale-hero.jpg` | 16:9 | a long row of shipping containers with doors open at a consolidation warehouse, forklifts loading mixed cartons from several suppliers |
| `wholesale-samples.jpg` | 4:5 | a sample room with shelves of products from many factories, each with a blank tag, a buyer comparing two samples |
| `wholesale-pallets.jpg` | 3:2 | top-down view of pallets of cartons grouped by supplier on a warehouse floor, painted floor lanes |

## Quote page

| File | Ratio | Prompt |
|---|---|---|
| `quote-desk.jpg` | 4:5 | `Documentary photograph, natural light,` a desk with product samples, a printed spec sheet with hand notes, a tape measure and a red ink stamp, seen from above |

---

# Still needed (updated 14 Dec 2026)

Nine images are still needed. Two are from the original list and seven are for the new **Complete equipment sourcing** page. Everything else on the site already has its photo.

## Still missing from the first list

| File | Ratio | Prompt |
|---|---|---|
| `wholesale-pallets.jpg` | 3:2 | `Documentary photograph, overcast daylight through high warehouse windows, muted industrial colours with container red and sea green accents,` top-down view of pallets of brown cartons grouped by supplier on a concrete warehouse floor, painted yellow floor lanes between the groups, a pallet truck parked at one edge |
| `quote-desk.jpg` | 4:5 | `Documentary photograph, natural light,` a desk with product samples, a printed spec sheet with hand notes, a tape measure and a red ink stamp, seen from above |

## Complete equipment sourcing page

**Style line (paste at the start of each prompt):** `Architectural interior photograph, bright even daylight, clean and newly installed, cool neutral greys with deep navy (#14324a) and signal yellow (#f2c14e) accents, straight verticals, wide lens at eye level, no people or one person far in the background,`

| File | Ratio | Where it goes | Prompt |
|---|---|---|---|
| `equip-hero.jpg` | 1:1 | Hero, right half | a large open-plan building just fitted out and ready to open, half hotel lobby and half restaurant, new furniture, lighting and equipment still with a few wrapped pallets and cartons by the door, polished concrete floor |
| `equip-hotel.jpg` | 3:2 | Hotels and furniture card | a newly furnished hotel bedroom, upholstered bed with white bedding, a lounge chair, a desk, wall lights and full-height curtains, matching wood finish on every piece |
| `equip-retail.jpg` | 3:2 | Retail and supermarkets card | a new supermarket aisle before opening, white gondola shelving partly stocked, a row of glass-door display fridges on one side, bright even ceiling lighting |
| `equip-salon.jpg` | 3:2 | Salons and spas card | a new hair salon, a row of black styling chairs facing large mirrors, two backwash units at the back, warm wood shelving, pendant lights |
| `equip-school.jpg` | 3:2 | Schools and offices card | a new classroom with neat rows of student desks and chairs, a large whiteboard and a wall screen, storage lockers along the side wall |
| `equip-solar.jpg` | 3:2 | Solar and power systems card | rows of solar panels on galvanised ground-mount frames under a clear sky, a grey inverter and battery cabinet in the foreground |
| `equip-warehouse.jpg` | 3:2 | Warehouses and racking card | a long warehouse aisle lined with tall navy and yellow pallet racking, empty pallets on the lower beams, a stacker truck parked at the end |

Add the usual ending to every prompt: `no text, no logos, no brand names, no watermarks, no readable labels`.

Until `equip-hero.jpg` arrives, the hero uses the loading photo you already sent (home-loading.jpg).

---

# Category thumbnails (added 14 Dec 2026)

Twelve new images. Each one is used twice: as the category's thumbnail on the home page and as the hero picture on that category's own page. Make them **3:2, at least 2000 px wide**. Keep the main subject centred, because the home page crops the thumbnails to 4:3.

**Style line (paste at the start of each prompt):** `Clean commercial product photograph, soft daylight from a large window, products neatly arranged on a plain light surface with plenty of space around them, true-to-life colours, shallow but not blurry depth, no people,`

| File | Category | Prompt |
|---|---|---|
| `cat-hardware.jpg` | Hardware and tools | hand tools (spanners, pliers, a hammer, screwdrivers), a cordless drill and small trays of screws and bolts laid out on a steel workbench |
| `cat-stationery.jpg` | Stationery and packaging | notebooks, pens, a stack of printed kraft mailer boxes and a paper shopping bag arranged on a white table |
| `cat-apparel.jpg` | Apparel and bags | folded T-shirts in several colours, a backpack, a tote bag and fabric swatches on a cutting table |
| `cat-kitchen-gadgets.jpg` | Kitchen gadgets | silicone utensils, a garlic press, a vegetable chopper, measuring cups and a digital scale on a light kitchen counter |
| `cat-phone.jpg` | Phone and tech accessories | phone cases, a wireless charger, braided cables, earbuds in their case and a power bank in a tidy grid on a light surface |
| `cat-storage.jpg` | Home and storage | stackable clear storage boxes, woven baskets, drawer organisers and hangers on open shelving |
| `cat-pet.jpg` | Pet supplies | a dog bed, stainless steel pet bowls, a rope toy, a collar and lead and a cat scratcher on a light floor |
| `cat-beauty.jpg` | Beauty tools | makeup brushes in a holder, a hair straightener, a round LED mirror, a facial roller and nail tools on a dressing table |
| `cat-fitness.jpg` | Fitness accessories | coloured resistance bands, a rolled yoga mat, neoprene dumbbells, a jump rope and a foam roller on a wooden studio floor |
| `cat-baby.jpg` | Baby products | silicone baby plates and bibs, a baby bottle, a soft plush toy, a teether and a folded muslin blanket on a pale surface |
| `cat-outdoor.jpg` | Outdoor and camping | a small dome tent, two folding camping chairs, a lantern, a cooler box and enamel mugs on grass at a campsite, daylight |
| `cat-car.jpg` | Car accessories | a phone mount, a car charger, a small dash camera, a rubber floor mat and a microfibre cleaning kit laid out on a grey surface |

Add the usual ending to every prompt: `no text, no logos, no brand names, no watermarks, no readable labels`.

---

# New category photos, batch 2 (added 14 Dec 2026)

There are 28 new images. Like the first category batch, each one is used twice: as the thumbnail on the home page and as the hero picture on its own category page. Make them **3:2 and at least 2000 px wide**, and keep the main subject centred.

**Product style line** (paste it at the start of every prompt in the first table): `Clean commercial product photograph, soft daylight from a large window, products neatly arranged with space around them, true-to-life colours, no people,`

**Place style line** (paste it at the start of every prompt in the second table): `Architectural interior or site photograph, bright even daylight, clean and newly installed, straight verticals, wide lens at eye level, no people or one person far in the background,`

## Products (product style line)

| File | Category | Prompt |
|---|---|---|
| `cat-furniture.jpg` | Furniture | a fabric sofa, two dining chairs, an office task chair and a wooden side table arranged in a bright furniture showroom |
| `cat-lighting.jpg` | Lighting and LED | pendant lights, an LED panel, LED bulbs and a floor lamp all switched on in a dim showroom, warm and cool light |
| `cat-bathroom.jpg` | Bathroom and sanitary ware | a white basin on a wooden vanity, a chrome mixer tap, a rain shower set and a wall-hung toilet in a sanitary showroom |
| `cat-building.jpg` | Building materials | neat stacks of porcelain tiles, flooring planks, an interior door and an aluminium window frame in a clean warehouse |
| `cat-auto-parts.jpg` | Auto parts and spares | brake discs and pads, oil and air filters, a headlamp unit and a shock absorber laid out on a grey workbench |
| `cat-sports.jpg` | Sports goods | a football, a basketball, two tennis rackets, shuttlecocks and training cones on an indoor court floor |
| `cat-gifts.jpg` | Gifts, promo and seasonal | plain mugs, tote bags, notebooks and water bottles beside a small box of Christmas ornaments on a table, logo areas blank |
| `cat-jewelry.jpg` | Jewelry and accessories | gold and silver necklaces, earrings, rings, hair clips and a pair of sunglasses arranged on cream linen |
| `cat-footwear.jpg` | Footwear | white sneakers, brown leather shoes, sandals and slippers lined up on a light shelf |
| `cat-textiles.jpg` | Home textiles | folded towels in soft colours, stacked bed linen, pillows and curtain fabric swatches |
| `cat-appliances.jpg` | Small home appliances | a kettle, an air fryer, a blender and a toaster on a light kitchen counter |
| `cat-smart-home.jpg` | Smart home gadgets | smart plugs, a video doorbell, an indoor security camera, a smart speaker and smart bulbs on a light surface |
| `cat-gaming.jpg` | Gaming accessories | an RGB mechanical keyboard, a gaming mouse on a large mouse pad, a headset and a controller on a dark desk, soft purple rim light |
| `cat-party.jpg` | Party and seasonal products | balloons, a paper garland, party plates and cups and a small pumpkin decoration on a pastel table |
| `cat-garden.jpg` | Garden tools and accessories | pruning shears, a trowel, a watering can, garden gloves, terracotta pots and a coiled hose on a sunny patio |
| `cat-kitchen-storage.jpg` | Kitchen storage and organisers | clear food containers with bamboo lids, spice jars on a rack and drawer organisers in a neat pantry |
| `cat-wellness.jpg` | Wellness and massage devices | a massage gun with heads, a neck massager, a foot massager and a heating pad on a calm light surface |
| `cat-packaging.jpg` | Custom packaging and inserts | plain printed mailer boxes, a rigid gift box with a foam insert, tissue paper and blank thank-you cards |

## Places and equipment (place style line)

| File | Category | Prompt |
|---|---|---|
| `cat-laundry.jpg` | Commercial laundry | a row of stainless industrial washer extractors and dryers in a clean commercial laundry, linen trolleys |
| `cat-bakery.jpg` | Bakery and food production | a stainless spiral dough mixer, a deck oven and cooling racks of bread in a clean bakery production room |
| `cat-bottling.jpg` | Packaging and bottling machinery | a bottle filling and capping line with conveyors carrying clear bottles in a clean factory |
| `cat-greenhouse.jpg` | Agriculture and greenhouses | inside a large greenhouse with drip irrigation lines and long rows of green crops, sunlight through the roof |
| `cat-cold-room.jpg` | Cold rooms and refrigeration | an open walk-in cold room with white insulated panels, a door, evaporator unit and stocked shelves, cool light |
| `cat-cnc.jpg` | CNC and workshop machinery | a CNC machining centre and a lathe in a clean, bright workshop with yellow floor markings |
| `cat-playground.jpg` | Playgrounds and amusement | a colourful outdoor playground with slides, climbing frames and rubber safety surfacing, blue sky |
| `cat-steel.jpg` | Construction machinery and steel structures | a steel-frame warehouse under construction with an excavator and stacked steel beams on site |
| `cat-cafe.jpg` | Cafés and coffee shops | a café counter with an espresso machine, grinders, a cake display fridge and wooden seating, warm daylight |
| `cat-event.jpg` | Event and stage equipment | a concert stage with aluminium truss, moving head lights and speaker stacks, lit and empty before a show |

Add the usual ending to every prompt: `no text, no logos, no brand names, no watermarks, no readable labels`.
