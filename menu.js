/* ─────────────────────────────────────────────────────────────
   Nobu-Ya menu data + config
   This is the only file you need to edit to change the menu.

   To add/remove dishes, edit the SECTIONS array below.
   To temporarily hide a dish for the day, use admin.html instead
   (no code editing needed).
   ───────────────────────────────────────────────────────────── */

window.MENU = {
  // ── Restaurant info (shown on the cover) ───────────────────
  restaurant: {
    name: 'Nobu-Ya',
    accentChar: '-',                            // the dash gets the accent colour
    tagline: 'A small izakaya serving seasonal plates, charcoal-grilled skewers, and a thoughtful list of sake and low-ABV pours. Best shared.',
    edition: 'Spring ‘26',
    footerNote: '*prices are subject to 10% service charge and prevailing GST',
  },

  // ── Admin / cloud sync config ──────────────────────────────
  admin: {
    // Anyone with the admin URL must enter this to make changes.
    // Change it before deploying. (See README.md for security notes.)
    password: 'change-me-please',

    // Optional: shared cloud sync so admin changes show on customer phones.
    // Free option: sign up at https://jsonbin.io, create a private bin,
    // then paste the bin ID and an X-Master-Key here.
    // If left blank, admin changes only apply on the admin's own device.
    cloud: {
      provider: '',          // 'jsonbin'  or  ''  (none / device-only)
      jsonbinId: '',         // e.g. '659c1d7a266cfc3fde8b1234'
      jsonbinKey: '',        // X-Master-Key from your JSONBin account
    },
  },

  // ── Menu sections ──────────────────────────────────────────
  // kind: 'dish'  → 2-up grid with photos
  //       'drink' → text list, grouped by item.jp (used as category label)
  //       'sake'  → text list with multi-size pricing
  //
  // Every item needs a stable `id` (used by admin to toggle availability).
  // For dish items, optional `image` is a URL (https://...) for the photo.
  sections: [
    {
      id: 'sashimi',
      number: '01',
      name: 'Sashimi',
      subtitle: '刺身',
      kind: 'dish',
      items: [
        { id: 'sashimi-1', en: 'Dish One',   jp: 'いち',     romaji: 'Ichi',  desc: 'Short description of the dish, sourced ingredients, preparation notes in a gentle sentence.', price: '12', image: '' },
        { id: 'sashimi-2', en: 'Dish Two',   jp: 'に',           romaji: 'Ni',    desc: 'A line about what makes this plate special — a hint of smoke, a touch of yuzu.',     price: '14', image: '' },
        { id: 'sashimi-3', en: 'Dish Three', jp: 'さん',     romaji: 'San',   desc: 'Seasonal, hand-cut, served warm with a small accompaniment on the side.',                  price: '16', image: '' },
        { id: 'sashimi-4', en: 'Dish Four',  jp: 'し',           romaji: 'Shi',   desc: 'Rich and delicate — balanced acidity, umami depth, and a quiet finish.',              price: '13', image: '' },
        { id: 'sashimi-5', en: 'Dish Five',  jp: 'ご',           romaji: 'Go',    desc: 'A small plate to share. Light, crisp, meant for the first pour of the night.',             price: '11', image: '' },
        { id: 'sashimi-6', en: 'Dish Six',   jp: 'ろく',     romaji: 'Roku',  desc: 'House specialty, aged in-house, finished over binchotan charcoal.',                        price: '18', image: '' },
      ],
    },
    {
      id: 'section-2',
      number: '02',
      name: 'Section Two',
      subtitle: 'カテゴリー 02',
      kind: 'dish',
      items: [
        { id: 's2-1', en: 'Dish One',   jp: 'いち',     romaji: 'Ichi',   desc: 'Short description of the dish, sourced ingredients, preparation notes.', price: '9',  image: '' },
        { id: 's2-2', en: 'Dish Two',   jp: 'に',           romaji: 'Ni',     desc: 'A line about what makes this plate special.',                            price: '11', image: '' },
        { id: 's2-3', en: 'Dish Three', jp: 'さん',     romaji: 'San',    desc: 'Seasonal, hand-cut, served warm.',                                       price: '12', image: '' },
        { id: 's2-4', en: 'Dish Four',  jp: 'し',           romaji: 'Shi',    desc: 'Rich and delicate — balanced acidity, umami depth.',                price: '10', image: '' },
        { id: 's2-5', en: 'Dish Five',  jp: 'ご',           romaji: 'Go',     desc: 'A small plate to share. Light and crisp.',                               price: '9',  image: '' },
        { id: 's2-6', en: 'Dish Six',   jp: 'ろく',     romaji: 'Roku',   desc: 'House specialty, finished over binchotan charcoal.',                     price: '14', image: '' },
        { id: 's2-7', en: 'Dish Seven', jp: 'しち',     romaji: 'Shichi', desc: 'Bright, herbaceous, meant to be eaten with your hands.',                 price: '13', image: '' },
        { id: 's2-8', en: 'Dish Eight', jp: 'はち',     romaji: 'Hachi',  desc: 'Slow-simmered with shio kombu and a hint of citrus peel.',               price: '15', image: '' },
        { id: 's2-9', en: 'Dish Nine',  jp: 'きゅう', romaji: 'Kyū', desc: 'Chef’s daily offering — ask your server for today’s preparation.', price: '17', image: '' },
      ],
    },
    {
      id: 'section-3',
      number: '03',
      name: 'Section Three',
      subtitle: 'カテゴリー 03',
      kind: 'dish',
      items: [
        { id: 's3-1', en: 'Dish One',   jp: 'いち',     romaji: 'Ichi',   desc: 'Short description. Sourced ingredients, careful preparation.', price: '14', image: '' },
        { id: 's3-2', en: 'Dish Two',   jp: 'に',           romaji: 'Ni',     desc: 'A quiet plate — meant to accompany a cold pour.',          price: '12', image: '' },
        { id: 's3-3', en: 'Dish Three', jp: 'さん',     romaji: 'San',    desc: 'Delicate knifework, presented simply on handmade ceramic.',     price: '16', image: '' },
        { id: 's3-4', en: 'Dish Four',  jp: 'し',           romaji: 'Shi',    desc: 'A classic preparation, updated with seasonal accents.',         price: '15', image: '' },
        { id: 's3-5', en: 'Dish Five',  jp: 'ご',           romaji: 'Go',     desc: 'Warm, comforting, the kind of plate you order twice.',          price: '13', image: '' },
        { id: 's3-6', en: 'Dish Six',   jp: 'ろく',     romaji: 'Roku',   desc: 'Lightly dressed, eaten quickly, paired with anything.',         price: '11', image: '' },
        { id: 's3-7', en: 'Dish Seven', jp: 'しち',     romaji: 'Shichi', desc: 'House-aged protein, served sliced with a single garnish.',      price: '19', image: '' },
        { id: 's3-8', en: 'Dish Eight', jp: 'はち',     romaji: 'Hachi',  desc: 'The one we’re known for — unchanged since opening.',  price: '22', image: '' },
      ],
    },
    {
      id: 'section-4',
      number: '04',
      name: 'Section Four',
      subtitle: 'カテゴリー 04',
      kind: 'dish',
      items: [
        { id: 's4-1', en: 'Dish One',   jp: 'いち',     romaji: 'Ichi',   desc: 'A small first bite. Seasonal. Rotates weekly.',          price: '8',  image: '' },
        { id: 's4-2', en: 'Dish Two',   jp: 'に',           romaji: 'Ni',     desc: 'Light, clean flavors — a gentle opener.',           price: '10', image: '' },
        { id: 's4-3', en: 'Dish Three', jp: 'さん',     romaji: 'San',    desc: 'Traditional preparation with a single modern accent.',   price: '12', image: '' },
        { id: 's4-4', en: 'Dish Four',  jp: 'し',           romaji: 'Shi',    desc: 'Bold, smoky, to be eaten while it’s still hot.',    price: '14', image: '' },
        { id: 's4-5', en: 'Dish Five',  jp: 'ご',           romaji: 'Go',     desc: 'A house favorite — requests nightly.',              price: '16', image: '' },
        { id: 's4-6', en: 'Dish Six',   jp: 'ろく',     romaji: 'Roku',   desc: 'Slowly rendered, richly seasoned, meant to be shared.',  price: '18', image: '' },
        { id: 's4-7', en: 'Dish Seven', jp: 'しち',     romaji: 'Shichi', desc: 'A single skewer, perfectly cooked, served on a bed of salt.', price: '7', image: '' },
        { id: 's4-8', en: 'Dish Eight', jp: 'はち',     romaji: 'Hachi',  desc: 'Late-night special. Available after 10pm.',              price: '11', image: '' },
      ],
    },
    {
      id: 'section-5',
      number: '05',
      name: 'Section Five',
      subtitle: 'カテゴリー 05',
      kind: 'dish',
      items: [
        { id: 's5-1', en: 'Dish One',   jp: 'いち',     romaji: 'Ichi',   desc: 'Small, bright, citrus-forward.',                           price: '9',  image: '' },
        { id: 's5-2', en: 'Dish Two',   jp: 'に',           romaji: 'Ni',     desc: 'Earthy and grounded — mushrooms, soy, a touch of cream.', price: '13', image: '' },
        { id: 's5-3', en: 'Dish Three', jp: 'さん',     romaji: 'San',    desc: 'A cold plate for warm evenings.',                          price: '11', image: '' },
        { id: 's5-4', en: 'Dish Four',  jp: 'し',           romaji: 'Shi',    desc: 'Comfort food, respectfully rendered.',                     price: '14', image: '' },
        { id: 's5-5', en: 'Dish Five',  jp: 'ご',           romaji: 'Go',     desc: 'A slow braise, served over steamed rice.',                 price: '17', image: '' },
        { id: 's5-6', en: 'Dish Six',   jp: 'ろく',     romaji: 'Roku',   desc: 'Crispy, crunchy, meant for the middle of the meal.',       price: '12', image: '' },
        { id: 's5-7', en: 'Dish Seven', jp: 'しち',     romaji: 'Shichi', desc: 'A rotating preparation — ask for today’s version.', price: '15', image: '' },
        { id: 's5-8', en: 'Dish Eight', jp: 'はち',     romaji: 'Hachi',  desc: 'Chef’s interpretation of a childhood dish.',          price: '16', image: '' },
        { id: 's5-9', en: 'Dish Nine',  jp: 'きゅう', romaji: 'Kyū', desc: 'Reserved for the last course of a long meal.',         price: '21', image: '' },
      ],
    },
    {
      id: 'section-6',
      number: '06',
      name: 'Section Six',
      subtitle: 'カテゴリー 06',
      kind: 'dish',
      items: [
        { id: 's6-1', en: 'Dish One',   jp: 'いち',     romaji: 'Ichi',   desc: 'Clean, quiet, restorative.',                       price: '10', image: '' },
        { id: 's6-2', en: 'Dish Two',   jp: 'に',           romaji: 'Ni',     desc: 'A long, slow simmer. Served in its own broth.',    price: '14', image: '' },
        { id: 's6-3', en: 'Dish Three', jp: 'さん',     romaji: 'San',    desc: 'Grilled, glazed, charred at the edges.',           price: '16', image: '' },
        { id: 's6-4', en: 'Dish Four',  jp: 'し',           romaji: 'Shi',    desc: 'A delicate wrapper, a bold filling.',              price: '12', image: '' },
        { id: 's6-5', en: 'Dish Five',  jp: 'ご',           romaji: 'Go',     desc: 'Our answer to the classic comfort plate.',         price: '13', image: '' },
        { id: 's6-6', en: 'Dish Six',   jp: 'ろく',     romaji: 'Roku',   desc: 'Warm, rich, with a sharp herbal finish.',          price: '15', image: '' },
        { id: 's6-7', en: 'Dish Seven', jp: 'しち',     romaji: 'Shichi', desc: 'For two. Comes to the table covered.',             price: '28', image: '' },
        { id: 's6-8', en: 'Dish Eight', jp: 'はち',     romaji: 'Hachi',  desc: 'Small, precise, elegant.',                         price: '11', image: '' },
        { id: 's6-9', en: 'Dish Nine',  jp: 'きゅう', romaji: 'Kyū', desc: 'The house signature — a must at least once.', price: '24', image: '' },
      ],
    },
    {
      id: 'section-7',
      number: '07',
      name: 'Section Seven',
      subtitle: 'カテゴリー 07',
      kind: 'dish',
      items: [
        { id: 's7-1', en: 'Dish One',   jp: 'いち',     romaji: 'Ichi',   desc: 'A sweet first note — light, floral.',     price: '8',  image: '' },
        { id: 's7-2', en: 'Dish Two',   jp: 'に',           romaji: 'Ni',     desc: 'Cold, creamy, with a whisper of matcha.',      price: '9',  image: '' },
        { id: 's7-3', en: 'Dish Three', jp: 'さん',     romaji: 'San',    desc: 'Warm and humble — the way it should be.', price: '7',  image: '' },
        { id: 's7-4', en: 'Dish Four',  jp: 'し',           romaji: 'Shi',    desc: 'Crisp on the outside, soft at the center.',    price: '10', image: '' },
        { id: 's7-5', en: 'Dish Five',  jp: 'ご',           romaji: 'Go',     desc: 'For the table. Comes with three small spoons.', price: '14', image: '' },
        { id: 's7-6', en: 'Dish Six',   jp: 'ろく',     romaji: 'Roku',   desc: 'Seasonal fruit, minimally dressed.',           price: '9',  image: '' },
        { id: 's7-7', en: 'Dish Seven', jp: 'しち',     romaji: 'Shichi', desc: 'A quiet closer to a long evening.',            price: '11', image: '' },
      ],
    },
    {
      id: 'drinks',
      number: '08',
      name: 'Drinks',
      subtitle: 'ドリンク',
      kind: 'drink',
      items: [
        { id: 'd-1', en: 'Drink One',   jp: 'Alcoholic',     desc: 'Dry, cold, refreshing',           price: '8'  },
        { id: 'd-2', en: 'Drink Two',   jp: 'Alcoholic',     desc: 'Medium body, citrus notes',       price: '9'  },
        { id: 'd-3', en: 'Drink Three', jp: 'Alcoholic',     desc: 'Full-bodied, earthy',             price: '11' },
        { id: 'd-4', en: 'Drink Four',  jp: 'Alcoholic',     desc: 'Crisp and effervescent',          price: '10' },
        { id: 'd-5', en: 'Drink Five',  jp: 'Alcoholic',     desc: 'Smooth, warming, oak finish',     price: '14' },
        { id: 'd-6', en: 'Drink Six',   jp: 'Non-Alcoholic', desc: 'Light and floral',                price: '6'  },
        { id: 'd-7', en: 'Drink Seven', jp: 'Non-Alcoholic', desc: 'Sparkling, with yuzu',            price: '7'  },
        { id: 'd-8', en: 'Drink Eight', jp: 'Non-Alcoholic', desc: 'House soda, rotating flavor',     price: '5'  },
        { id: 'd-9', en: 'Drink Nine',  jp: 'Non-Alcoholic', desc: 'Cold-brewed hojicha',             price: '6'  },
      ],
    },
    {
      id: 'sake',
      number: '09',
      name: 'Sake',
      subtitle: '酒',
      kind: 'sake',
      items: [
        { id: 'sake-1', en: 'Sake One',   jp: '酒一', desc: 'Crisp, dry, light minerality.',  prices: [{ size: '90ml', price: '12' }, { size: '180ml', price: '22' }, { size: '300ml', price: '34' }, { size: '720ml', price: '78'  }] },
        { id: 'sake-2', en: 'Sake Two',   jp: '酒二', desc: 'Soft, floral, gently sweet.',    prices: [{ size: '90ml', price: '14' }, { size: '180ml', price: '26' }, { size: '300ml', price: '40' }, { size: '720ml', price: '92'  }] },
        { id: 'sake-3', en: 'Sake Three', jp: '酒三', desc: 'Full-bodied, rice-forward.',     prices: [{ size: '90ml', price: '16' }, { size: '180ml', price: '30' }, { size: '300ml', price: '46' }, { size: '720ml', price: '108' }] },
        { id: 'sake-4', en: 'Sake Four',  jp: '酒四', desc: 'Sparkling, brisk, low ABV.',     prices: [{ size: '90ml', price: '13' }, { size: '180ml', price: '24' }, { size: '300ml', price: '38' }, { size: '720ml', price: '88'  }] },
        { id: 'sake-5', en: 'Sake Five',  jp: '酒五', desc: 'Aged, nutty, long finish.',      prices: [{ size: '90ml', price: '18' }, { size: '180ml', price: '34' }, { size: '300ml', price: '52' }, { size: '720ml', price: '124' }] },
        { id: 'sake-6', en: 'Sake Six',   jp: '酒六', desc: 'Unfiltered, creamy texture.',    prices: [{ size: '90ml', price: '15' }, { size: '180ml', price: '28' }, { size: '300ml', price: '44' }, { size: '720ml', price: '102' }] },
        { id: 'sake-7', en: 'Sake Seven', jp: '酒七', desc: 'Bright, clean, citrus-edged.',   prices: [{ size: '90ml', price: '14' }, { size: '180ml', price: '26' }, { size: '300ml', price: '40' }, { size: '720ml', price: '92'  }] },
        { id: 'sake-8', en: 'Sake Eight', jp: '酒八', desc: 'Rich, umami, served warm.',      prices: [{ size: '90ml', price: '15' }, { size: '180ml', price: '28' }, { size: '300ml', price: '44' }, { size: '720ml', price: '102' }] },
        { id: 'sake-9', en: 'Sake Nine',  jp: '酒九', desc: 'Reserve pour — limited bottling.', prices: [{ size: '90ml', price: '24' }, { size: '180ml', price: '46' }, { size: '300ml', price: '72' }, { size: '720ml', price: '168' }] },
      ],
    },
  ],
};
