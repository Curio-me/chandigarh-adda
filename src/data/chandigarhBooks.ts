export type BookCategory = 'All' | 'Fiction' | 'Art & History' | 'City & Non-Fiction';

export interface ChandigarhBook {
  id: string;
  title: string;
  author: string;
  chandigarhConnection: string;
  category: Exclude<BookCategory, 'All'>;
  year?: string;
  description: string;
  searchQuery: string;
  accentGradient: string;
}

/**
 * Replace this with your official Amazon Associates Store ID / Tracking ID
 * (e.g. 'yourname-21' for Amazon.in)
 */
export const AMAZON_ASSOCIATE_TAG = 'chandigarhadda-21';

export function buildAmazonAffiliateUrl(searchQuery: string): string {
  const params = new URLSearchParams({
    k: searchQuery,
    tag: AMAZON_ASSOCIATE_TAG,
  });
  return `https://www.amazon.in/s?${params.toString()}`;
}

export const CHANDIGARH_BOOKS: ChandigarhBook[] = [
  {
    id: 'storm-in-chandigarh',
    title: 'Storm in Chandigarh',
    author: 'Nayantara Sahgal',
    chandigarhConnection: 'Set in Post-1966 Chandigarh',
    category: 'Fiction',
    year: '1969',
    description:
      'A classic political novel capturing the social currents, power struggles, and personal lives unfolding in newly built Chandigarh.',
    searchQuery: 'Storm in Chandigarh Nayantara Sahgal',
    accentGradient: 'from-amber-600 to-red-700',
  },
  {
    id: 'spirit-of-indian-painting',
    title: 'The Spirit of Indian Painting',
    author: 'Dr. B.N. Goswamy',
    chandigarhConnection: 'Panjab University, Chandigarh',
    category: 'Art & History',
    year: '2014',
    description:
      'Close encounters with 101 great works of Indian miniature and Pahari art by Padma Bhushan recipient and Chandigarh legend Dr. B.N. Goswamy.',
    searchQuery: 'The Spirit of Indian Painting B N Goswamy',
    accentGradient: 'from-emerald-700 to-teal-900',
  },
  {
    id: 'witness-the-night',
    title: 'Witness the Night',
    author: 'Kishwar Desai',
    chandigarhConnection: 'Raised & Started Career in Chandigarh',
    category: 'Fiction',
    year: '2010',
    description:
      'Costa Book Award-winning gripping mystery following social worker Simran Singh as she uncovers dark secrets in a North Indian town.',
    searchQuery: 'Witness the Night Kishwar Desai',
    accentGradient: 'from-purple-700 to-stone-900',
  },
  {
    id: 'chandigarh-unmasked',
    title: "Chandigarh Unmasked: A Young City's Harappan Past",
    author: 'Vibhor Mohan',
    chandigarhConnection: 'Chandigarh Journalist & Author',
    category: 'City & Non-Fiction',
    description:
      'Explores the fascinating contrast between Le Corbusier’s modernist concrete city and the ancient Harappan heritage beneath its sectors.',
    searchQuery: 'Chandigarh Unmasked Vibhor Mohan',
    accentGradient: 'from-orange-600 to-amber-800',
  },
  {
    id: 'nainsukh-of-guler',
    title: 'Nainsukh of Guler: A Great Indian Painter from a Small Hill State',
    author: 'Dr. B.N. Goswamy',
    chandigarhConnection: 'Panjab University, Chandigarh',
    category: 'Art & History',
    description:
      'A landmark monograph by the Chandigarh-based art historian tracing the life and mastery of 18th-century Pahari painter Nainsukh.',
    searchQuery: 'Nainsukh of Guler B N Goswamy',
    accentGradient: 'from-sky-700 to-indigo-900',
  },
  {
    id: 'darlingji-nargis-sunil-dutt',
    title: 'Darlingji: The True Love Story of Nargis and Sunil Dutt',
    author: 'Kishwar Desai',
    chandigarhConnection: 'Chandigarh Author & Columnist',
    category: 'City & Non-Fiction',
    year: '2007',
    description:
      'An intimate, deeply researched dual biography of two icons of Indian cinema, written by acclaimed Chandigarh-raised author Kishwar Desai.',
    searchQuery: 'Darlingji Kishwar Desai',
    accentGradient: 'from-rose-700 to-stone-900',
  },
  {
    id: 'pahari-masters',
    title: 'Pahari Masters: Court Painters of Northern India',
    author: 'Dr. B.N. Goswamy & Eberhard Fischer',
    chandigarhConnection: 'Panjab University, Chandigarh',
    category: 'Art & History',
    description:
      'Essential volume on the artistic traditions of the Himalayan foothills close to Chandigarh, authored by Dr. B.N. Goswamy.',
    searchQuery: 'Pahari Masters B N Goswamy',
    accentGradient: 'from-amber-700 to-stone-900',
  },
  {
    id: 'ananda-surjit-hans',
    title: 'Ananda: A Novel',
    author: 'Prof. Surjit Hans',
    chandigarhConnection: 'Chandigarh-Region Punjabi Scholar',
    category: 'Fiction',
    description:
      'Literary fiction from the acclaimed Punjabi historian and scholar famed for translating all 39 volumes of Shakespeare into Punjabi.',
    searchQuery: 'Surjit Hans books',
    accentGradient: 'from-lime-700 to-emerald-900',
  },
];
