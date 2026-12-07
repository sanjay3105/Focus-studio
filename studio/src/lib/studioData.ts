import portImage1 from '../assets/port/port1.jpeg';
import portImage2 from '../assets/port/port2.jpeg';
import portImage3 from '../assets/port/port3.jpeg';
import portImage4 from '../assets/port/port4.jpeg';
import portImage5 from '../assets/port/port5.jpeg';
import portImage6 from '../assets/port/port6.jpeg';
import portImage7 from '../assets/port/port7.jpeg';
import portImage8 from '../assets/port/port8.jpeg';

import wed1 from '../assets/wedding/009A2700.JPG.jpeg';
import wed2 from '../assets/wedding/009A2713.JPG.jpeg';
import wed3 from '../assets/wedding/009A2739.JPG.jpeg';
import wed4 from '../assets/wedding/009A3450.JPG.jpeg';
import wed5 from '../assets/wedding/009A3762.JPG.jpeg';
import wed6 from '../assets/wedding/009A4511.JPG.jpeg';
import wed7 from '../assets/wedding/009A8499.JPG.jpeg';
import wed8 from '../assets/wedding/009A8547.JPG.jpeg';
import wed9 from '../assets/wedding/009A8548.JPG.jpeg';
import wed10 from '../assets/wedding/009A8556.JPG.jpeg';

import pre1 from '../assets/prewedding/01.jpg.jpeg';
import pre2 from '../assets/prewedding/010.jpg.jpeg';
import pre3 from '../assets/prewedding/016.jpg.jpeg';
import pre4 from '../assets/prewedding/03.jpg.jpeg';
import pre5 from '../assets/prewedding/04.jpg.jpeg';
import pre6 from '../assets/prewedding/05.jpg.jpeg';
import pre7 from '../assets/prewedding/07.jpg.jpeg';
import pre8 from '../assets/prewedding/08.jpg.jpeg';
import pre9 from '../assets/prewedding/020.jpg.jpeg';
import pre10 from '../assets/prewedding/021.jpg.jpeg';

import eng1 from '../assets/engagement/1.avif';
import eng2 from '../assets/engagement/2.jpg';
import eng3 from '../assets/engagement/3.jpg';
import eng4 from '../assets/engagement/4.jpg';
import eng5 from '../assets/engagement/5.jpeg';
import eng6 from '../assets/engagement/6.jpg';
import eng7 from '../assets/engagement/7.jpg';
import eng8 from '../assets/engagement/8.avif';

import birth1 from '../assets/birthday/1.jpg';
import birth2 from '../assets/birthday/2.jpg';
import birth3 from '../assets/birthday/4.jpg';
import birth4 from '../assets/birthday/5.jpg';
import birth5 from '../assets/birthday/6.jpg';
import birth6 from '../assets/birthday/7.jpg';

import bs1 from '../assets/baby_shower/bs1.jpg';
import bs2 from '../assets/baby_shower/bs2.jpg';
import bs3 from '../assets/baby_shower/bs3.webp';
import bs4 from '../assets/baby_shower/bs4.jpg';
import bs5 from '../assets/baby_shower/bs5.webp';
import bs6 from '../assets/baby_shower/bs6.jpg';
import bs7 from '../assets/baby_shower/bs7.jpg';
import bs8 from '../assets/baby_shower/bs8.jpg';
import bs9 from '../assets/baby_shower/bs9.jpg';
import bs10 from '../assets/baby_shower/bs10.jpg';
import bs11 from '../assets/baby_shower/bs11.jpg';
import bs12 from '../assets/baby_shower/bs12.jpg';
import bs13 from '../assets/baby_shower/bs13.jpg';
import bs14 from '../assets/baby_shower/bs14.jpg';

export const SERVICES_LIST = [
  'Wedding',
  'Prewedding',
  'Postwedding',
  'Engagement',
  'Birthday',
  'Baby Shower',
  'Newborn Shoot',
  'Candid Photography',
  'School & College Function',
] as const;

export type ServiceCategory = (typeof SERVICES_LIST)[number];

export const STUDIO_INFO = {
  name: 'Focus Studio',
  shortName: 'FocusStudio',
  phone: '8870378137',
  whatsappNumber: '918870378137',
  email: 'focusstudiokp@gmail.com',
  hours: 'Sunday to Saturday · 9:00 AM to 9:00 PM',
  addressLines: [
    '1 Floor, Focus Photography, Near GH, Mandhaveli,',
    'Kallakurichi – Kachirapalayam Road,',
    'Kallakurichi-606202, Tamil Nadu',
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1+Floor%2C+Focus+Photography%2C+Near+GH%2C+Mandhaveli%2C+Kallakurichi+-+Kachirapalayam+Road%2C+Kallakurichi-606202%2C+Tamil+Nadu',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=1%20Floor%2C%20Focus%20Photography%2C%20Near%20GH%2C%20Mandhaveli%2C%20Kallakurichi%20-%20Kachirapalayam%20Road%2C%20Kallakurichi-606202%2C%20Tamil%20Nadu&z=17&t=m&output=embed',
};

export interface GalleryImageItem {
  id?: string;
  url: string;
  alt: string;
  title?: string;
  description?: string | null;
  category?: string;
  cloudinaryPublicId?: string | null;
  isFeatured?: boolean;
  source?: 'cloud' | 'local';
}

export const PORTFOLIO_IMAGES: GalleryImageItem[] = [
  { url: portImage1, alt: 'Wedding Couple Portrait', category: 'Wedding', source: 'local' },
  { url: portImage2, alt: 'Traditional Wedding Ceremony', category: 'Wedding', source: 'local' },
  { url: portImage3, alt: 'Artistic Ring Shot', category: 'Engagement', source: 'local' },
  { url: portImage4, alt: 'Romantic Prewedding Moment', category: 'Prewedding', source: 'local' },
  { url: portImage5, alt: 'Candid Smile', category: 'Candid Photography', source: 'local' },
  { url: portImage6, alt: 'Elegant Bride', category: 'Wedding', source: 'local' },
  { url: portImage7, alt: 'Outdoor Celebration', category: 'Prewedding', source: 'local' },
  { url: portImage8, alt: 'Laughter and Joy', category: 'Candid Photography', source: 'local' },
  { url: wed1, alt: 'Wedding Day Magic', category: 'Wedding', source: 'local' },
  { url: wed2, alt: 'Wedding Vows', category: 'Wedding', source: 'local' },
  { url: wed3, alt: 'The Grand Entrance', category: 'Wedding', source: 'local' },
  { url: wed4, alt: 'Wedding Celebration', category: 'Wedding', source: 'local' },
  { url: wed5, alt: 'First Dance', category: 'Wedding', source: 'local' },
  { url: pre1, alt: 'Sun-kissed Prewedding', category: 'Prewedding', source: 'local' },
  { url: pre2, alt: 'Golden Hour Romance', category: 'Prewedding', source: 'local' },
  { url: pre3, alt: 'Lakeside Prewedding', category: 'Prewedding', source: 'local' },
  { url: pre4, alt: 'Urban Prewedding', category: 'Prewedding', source: 'local' },
  { url: eng1, alt: 'She Said Yes!', category: 'Engagement', source: 'local' },
  { url: eng2, alt: 'The Proposal', category: 'Engagement', source: 'local' },
  { url: eng3, alt: 'Engagement Bliss', category: 'Engagement', source: 'local' },
  { url: birth1, alt: 'Birthday Celebration', category: 'Birthday', source: 'local' },
  { url: birth2, alt: 'Fun Times', category: 'Birthday', source: 'local' },
  { url: bs1, alt: 'Baby Shower Glow', category: 'Baby Shower', source: 'local' },
  { url: bs2, alt: 'Expecting with Joy', category: 'Baby Shower', source: 'local' },
  { url: wed6, alt: 'Wedding Details', category: 'Wedding', source: 'local' },
  { url: wed7, alt: 'Traditional Attire', category: 'Wedding', source: 'local' },
  { url: wed8, alt: 'Joyful Moments', category: 'Wedding', source: 'local' },
  { url: pre5, alt: 'Nature Prewedding', category: 'Prewedding', source: 'local' },
  { url: pre6, alt: 'Serene Prewedding', category: 'Prewedding', source: 'local' },
  { url: eng4, alt: 'Engagement Details', category: 'Engagement', source: 'local' },
  { url: eng5, alt: 'Together Forever', category: 'Engagement', source: 'local' },
  { url: birth3, alt: 'Birthday Cake', category: 'Birthday', source: 'local' },
  { url: birth4, alt: 'Party Vibes', category: 'Birthday', source: 'local' },
  { url: bs3, alt: 'Baby Shower Decorations', category: 'Baby Shower', source: 'local' },
  { url: bs4, alt: 'Family Love', category: 'Baby Shower', source: 'local' },
  { url: wed9, alt: 'The Happy Couple', category: 'Wedding', source: 'local' },
  { url: wed10, alt: 'Wedding Portraits', category: 'Wedding', source: 'local' },
  { url: pre7, alt: 'Classic Prewedding', category: 'Prewedding', source: 'local' },
  { url: pre8, alt: 'Timeless Romance', category: 'Prewedding', source: 'local' },
  { url: eng6, alt: 'Engagement Fun', category: 'Engagement', source: 'local' },
  { url: eng7, alt: 'Love Story', category: 'Engagement', source: 'local' },
  { url: birth5, alt: 'Celebration Smiles', category: 'Birthday', source: 'local' },
  { url: birth6, alt: 'Event Photography', category: 'Birthday', source: 'local' },
  { url: bs5, alt: 'Baby Shower Memories', category: 'Baby Shower', source: 'local' },
  { url: bs6, alt: 'Sweet Expectations', category: 'Baby Shower', source: 'local' },
  { url: pre9, alt: 'Dreamy Prewedding', category: 'Prewedding', source: 'local' },
  { url: pre10, alt: 'Adventure Prewedding', category: 'Prewedding', source: 'local' },
  { url: eng8, alt: 'Engagement Sunset', category: 'Engagement', source: 'local' },
  { url: bs7, alt: 'Celebration of Life', category: 'Baby Shower', source: 'local' },
];

export const SERVICE_DATA: Record<string, { title: string; description: string; images: string[] }> = {
  Wedding: {
    title: 'Wedding Photography',
    description:
      'Timeless, elegant, and emotive wedding photography that captures every moment of your special day, from the quiet whispers to the grand celebrations.',
    images: [wed1, wed2, wed3, wed4, wed5, wed6, wed7, wed8, wed9, wed10],
  },
  Prewedding: {
    title: 'Prewedding Photography',
    description:
      'Capture the anticipation and romance before your big day. We find the most scenic locations and use natural light to tell your unique love story.',
    images: [pre1, pre2, pre3, pre4, pre5, pre6, pre7, pre8, pre9, pre10],
  },
  Postwedding: {
    title: 'Postwedding Celebrations',
    description:
      'The stress of the wedding is over, and now it is just about you two. Relaxed, beautiful, and intimate post-wedding sessions to celebrate your new chapter.',
    images: [
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550586678-f7225f03c44b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504113133342-7484726797ed?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=800&auto=format&fit=crop',
    ],
  },
  Engagement: {
    title: 'Engagement Sessions',
    description:
      'The moment she says yes, captured forever. From surprise proposals to stylized engagement shoots, we ensure every detail of this milestone is documented.',
    images: [eng1, eng2, eng3, eng5, eng4, eng6, eng7, eng8],
  },
  Birthday: {
    title: 'Birthday & Event Shoots',
    description:
      'Celebrate another trip around the sun with a fun, vibrant birthday photoshoot. Whether it is a sweet sixteen or a milestone celebration, we bring energy and creativity.',
    images: [birth1, birth2, birth3, birth6, birth5, birth4],
  },
  'Baby Shower': {
    title: 'Baby Shower Photography',
    description:
      'Celebrate the upcoming arrival of your little one with beautiful, glowing portraits and joyous event coverage with family and friends.',
    images: [bs1, bs2, bs3, bs4, bs5, bs6, bs7, bs8, bs9, bs10, bs11, bs12, bs13, bs14],
  },
  'Newborn Shoot': {
    title: 'Newborn Photography',
    description:
      'Those first few weeks are fleeting. We create safe, warm, and beautiful environments to capture the delicate features of your newborn.',
    images: [
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555243896-c709bfa0b564?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544078755-9a849788f8d5?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1510154221590-ff63e90a136f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515488042361-404e9250af02?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop',
    ],
  },
  'Candid Photography': {
    title: 'Candid Photography',
    description:
      'No forced smiles. No awkward posing. Just genuine emotions, laughter, and beautiful, raw moments captured perfectly as they happen.',
    images: [
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523264629844-40dd6bf17c2b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1472653816316-3ad6f10a6592?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1530103862676-de889ca2bd91?q=80&w=800&auto=format&fit=crop',
    ],
  },
  'School & College Function': {
    title: 'School & College Functions',
    description:
      'From annual days to sports events, fests, and graduations. We cover school and college functions with professional equipment to capture the bright smiles and talents of students.',
    images: [
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=800&auto=format&fit=crop',
    ],
  },
};
