// Every fact here comes from docs/source-audit/03-content-inventory.md
export const WA = '6281139414100';
export const MAIL = 'info@astaginaresort.com';

export const HERO = ['hero1', 'hero2', 'hero3', 'hero4'];

export const PLACES = [
  { n: 'drone', name: 'The garden', alt: 'The lawn and villas from above' },
  { n: 'hero1', name: 'Main pool', alt: 'The long main pool with white cabanas' },
  { n: 'family', name: 'Family pool', alt: 'The round family pool with green umbrellas' },
  { n: 'poolbar', name: 'Pool bar', alt: 'Two guests at the pool bar' },
  { n: 'lounge', name: 'Lagoon Lounge', alt: 'Lagoon Lounge lit up among the trees' },
  { n: 'beach', name: 'The beach', alt: 'Two loungers under an umbrella on the sand' },
];

export const ROOMS = [
  { id: 'Deluxe Terrace', size: 31, max: 2, pool: false, front: 'hero1', rooms: [['deluxe1', 'Bedroom'], ['deluxe2', 'Room'], ['deluxe3', 'Terrace room']],
    text: 'A teak-floored room in the main building, with a balcony over the main pool or the vertical garden. Choose a king bed or twins, and take the lift up.' },
  { id: 'Suite Room', size: 48, max: 2, pool: false, front: 'hero2', rooms: [['suite1', 'Bedroom'], ['suite2', 'Living room'], ['suite3', 'Jacuzzi bath']],
    text: 'A separate living area, a daybed for slow afternoons and a jacuzzi bath with a rain shower. The resort suggests it for honeymoons and anniversaries.' },
  { id: 'Two Bedroom Suite', size: 63, max: 4, pool: false, front: 'family', rooms: [['tbs1', 'Bedroom'], ['tbs2', 'Living room'], ['tbs3', 'Kitchenette']],
    text: 'Two bedrooms, a living room and a kitchenette on the terrace, with one shared bathroom. It has breakfast for four and room for the whole family.' },
  { id: 'Kanti', kind: 'One Bedroom Garden Villa', size: 60, max: 2, pool: false, front: 'kanti0', rooms: [['kanti1', 'Bedroom'], ['kanti2', 'Bathroom']],
    text: 'A wooden villa in solid teak under a clay roof, with a king bed and a roomy terrace. It has no pool, and it sits quietly in the garden.' },
  { id: 'Purana', kind: 'One Bedroom Temple Villa', size: 90, max: 2, pool: false, front: 'purana0', rooms: [['purana1', 'Bedroom'], ['purana2', 'Living room'], ['purana3', 'Bathroom']],
    text: 'The bedroom is upstairs and the living room opens below onto a terrace, with a view over the temple and the banyan garden. It has no pool.' },
  { id: 'Sasmara', kind: 'One Bedroom Pool Villa', size: 140, max: 2, pool: true, front: 'sasmara3', rooms: [['sasmara2', 'Bathroom'], ['sasmara1', 'Living room'], ['sasmara0', 'Private pool']],
    text: 'Named after passionate love. The bedroom is upstairs, the living room is on the ground floor, and a gazebo looks over your own private pool.' },
  { id: 'Arana', kind: 'Two Bedroom Garden Villa', size: 152, max: 4, pool: false, front: 'arana0', rooms: [['arana1', 'Bedroom'], ['arana3', 'Bathroom'], ['arana2', 'Living and dining']],
    text: 'Two bedrooms upstairs, with the living room, dining table and kitchenette below. The villa looks over the courtyard and suits longer stays.' },
  { id: 'Samboga', kind: 'Two Bedroom Pool Villa', size: 165, max: 4, pool: true, front: 'samboga0', rooms: [['samboga1', 'Bedroom'], ['samboga2', 'Whirlpool bath'], ['samboga3', 'Private pool']],
    text: 'Everything is on one level around a private pool, with sun loungers on the deck. Both bedrooms have their own bathroom, for up to four guests.' },
  { id: 'Kanaka', kind: 'Three Bedroom Royal Pool Villa', size: 264, max: 6, pool: true, front: 'kanaka0', rooms: [['kanaka1', 'Bedroom'], ['kanaka4', 'Whirlpool bath'], ['kanaka2', 'Living room'], ['kanaka3', 'Private pool']],
    text: 'Two bedrooms downstairs and one above, a full kitchen and a private pool, for up to six guests. The balcony overlooks the courtyard.' },
];

export const TABLE = [
  { n: 'rendang', name: 'Pangi Bistro', when: 'Daily, 07:00 to 23:00', price: 'Mains IDR 80K to 190K', text: 'Indonesian and Mediterranean cooking, open to everyone.' },
  { n: 'bbq', name: 'Aussie BBQ', when: 'Tuesdays from 6:30 PM', price: 'IDR 395K++', text: 'All you can eat by the pool, with salsa and live music.' },
  { n: 'friday', name: 'Balinese BBQ', when: 'Fridays from 6:30 PM', price: 'Ask for the price', text: 'Suckling pig, Balinese dance and acoustic music.' },
  { n: 'floating', name: 'Floating breakfast', when: 'Daily, book ahead', price: 'IDR 250K net a set', text: 'Pastries, fruit and hot dishes, served in the pool.' },
  { n: 'cooking', name: 'Cooking class', when: 'Daily, 11:30 AM', price: 'IDR 500K++ a person', text: 'A market visit, then seven Balinese dishes. Two people or more.' },
  { n: 'mixology', name: 'Mixology class', when: 'Monday to Saturday, 4:30 PM', price: 'Ask for the price', text: 'Make and sip six cocktails. Book 24 hours ahead.' },
  { n: 'happy', name: 'Happy hour', when: 'Daily, 1 to 6 PM', price: 'Two for IDR 150K net', text: 'Cocktails at the pool bar, restaurant and garden.' },
  { n: 'chef', name: 'Private chef', when: 'In your villa', price: 'Ask for the price', text: 'Five courses by candlelight, cooked just for you.' },
];

export const SPA = [
  { n: 'spa3', name: 'Traditional Balinese', p: [550, 750], text: 'Coconut oil, with thumb and palm pressure to ease muscles and joints.' },
  { n: 'spa6', name: 'Anjali Signature', p: [650, 850], text: 'Warm aromatic oil of your choice, long strokes and light acupressure.' },
  { n: 'spa1', name: 'Herbal Ball', p: [750, 1050], text: 'Heated bundles of lemongrass, ginger and turmeric, pressed and rolled.' },
  { n: 'spa4', name: 'Deep Tissue', p: [690, 990], text: 'Firmer pressure for the deeper muscles, within your comfort.' },
  { n: 'spa5', name: 'Hot Stone', p: [null, 890], text: 'Smooth heated stones glide over the body and loosen it.' },
  { n: 'spa2', name: 'Four-Hand', p: [950, 1350], text: 'Two therapists working together in one matched rhythm.' },
];

export const WED = [
  { n: 'serenity', name: 'Serenity', g: 2, who: 'Just the two of you', stay: 'One Bedroom Pool Villa', inc: ['Two hours in the garden', 'Romantic dinner with wine', 'Photographer and videographer', 'Two-hour honeymoon massage'] },
  { n: 'pearl', name: 'Pearl', g: 15, who: 'Up to 15 guests', stay: 'One Bedroom Pool Villa', inc: ['Dinner from 18:00 to 22:00', 'Four-course set menu', 'Two-tier wedding cake', 'Fairy lights and full table setting'] },
  { n: 'ceremony', name: 'Ceremony', g: 30, who: 'Up to 30 guests', stay: 'One Bedroom Pool Villa', inc: ['Two hours in the garden', 'Celebrant, in English', 'Welcome drinks and canapés', 'Flower arch and fresh flower aisle'] },
  { n: 'crystal', name: 'Crystal', g: 30, who: 'Up to 30 guests', stay: 'One Bedroom Pool Villa', inc: ['East meets West buffet', 'Live carving station', 'Dance floor, 3 by 3 metres', 'Fairy lights'] },
  { n: 'emerald', name: 'Emerald', g: 50, who: 'Up to 50 guests', stay: 'Two Bedroom Pool Villa', inc: ['Acoustic duo for two hours', 'Photo and video for four hours', 'Dance floor, 4 by 4 metres', 'Fairy lights'] },
  { n: 'diamond', name: 'Diamond', g: 100, who: 'Up to 100 guests', stay: 'Three Bedroom Royal Villa', inc: ['Quartet band for two hours', 'Three-tier wedding cake', 'Master of ceremonies', 'Pyro fireworks'] },
  { n: 'starlight', name: 'Starlight', g: 250, who: 'Up to 250 guests', stay: 'Royal and Two Bedroom villas', inc: ['Full band for up to six hours', 'DJ or violinist', 'Two photographers, two videographers', 'Pyro fireworks'] },
];

export const OFFERS = [
  { id: 'Stay 3 nights', gift: 'A bucket of beer', n: 'lounger' },
  { id: 'Stay 5 nights', gift: 'Dinner on us', n: 'friday' },
  { id: 'Stay 7 nights', gift: 'A ride to the airport', n: 'transfer' },
  { id: 'Honeymoon', gift: 'Couple’s massage and wine', n: 'honeymoon' },
];

export const FAQ = [
  ['How far is the beach?', 'Double Six Beach is 450 metres away, around 5 to 10 minutes on foot.'],
  ['What time are check-in and check-out?', 'Check-in starts at 3 PM and check-out is until 12 noon.'],
  ['Is there a pool for children?', 'Yes. The family pool has a gentle depth and is made for children. The main pool is for adults only.'],
  ['Can families ask for a cot or an extra bed?', 'Yes, both on request and subject to availability. An extra bed has a surcharge.'],
  ['What comes with every Stay Longer offer?', 'Daily breakfast, afternoon tea from 2 to 4 PM, Double Six Beach loungers, 15% off at Pangi Bistro and 40% off massages at Anjali Spa. The offer is non-refundable.'],
  ['Do you arrange tours?', 'Yes, by car for up to 6 people: IDR 800K net for a full day or 600K net for a half day, with a 50% deposit.'],
];
