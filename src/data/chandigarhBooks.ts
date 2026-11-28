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
  coverImage: string;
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
    coverImage: 'https://covers.openlibrary.org/b/id/7977055-M.jpg',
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
    coverImage: 'https://covers.openlibrary.org/b/id/9014176-M.jpg',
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
    coverImage: 'https://covers.openlibrary.org/b/id/8194333-M.jpg',
    accentGradient: 'from-purple-700 to-stone-900',
  },
  {
    id: 'making-of-chandigarh',
    title: 'Chandigarh: The Making of an Indian City',
    author: 'Ravi Kalia',
    chandigarhConnection: 'History & Architecture of Chandigarh',
    category: 'City & Non-Fiction',
    year: '1987',
    description:
      'The definitive historical account of how Le Corbusier, Albert Mayer, and Indian leaders envisioned and built the City Beautiful.',
    searchQuery: 'Chandigarh The Making of an Indian City Ravi Kalia',
    coverImage: 'https://covers.openlibrary.org/b/id/4603519-M.jpg',
    accentGradient: 'from-orange-600 to-amber-800',
  },
  {
    id: 'masters-indian-painting',
    title: 'Masters of Indian Painting 1100–1900',
    author: 'Dr. B.N. Goswamy & Milo C. Beach',
    chandigarhConnection: 'Panjab University, Chandigarh',
    category: 'Art & History',
    year: '2011',
    description:
      'Monumental survey of Indian painting masters co-authored by Chandigarh’s renowned art historian Dr. B.N. Goswamy.',
    searchQuery: 'Masters of Indian Painting B N Goswamy',
    coverImage: 'https://covers.openlibrary.org/b/id/13928877-M.jpg',
    accentGradient: 'from-sky-700 to-indigo-900',
  },
  {
    id: 'sea-of-innocence',
    title: 'The Sea of Innocence',
    author: 'Kishwar Desai',
    chandigarhConnection: 'Chandigarh-Raised Novelist',
    category: 'Fiction',
    year: '2013',
    description:
      'A haunting crime thriller by Chandigarh-raised author Kishwar Desai that follows Simran Singh investigating a disappearance.',
    searchQuery: 'The Sea of Innocence Kishwar Desai',
    coverImage: 'https://covers.openlibrary.org/b/id/10608790-M.jpg',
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
    coverImage: 'https://covers.openlibrary.org/b/id/1129533-M.jpg',
    accentGradient: 'from-amber-700 to-stone-900',
  },
  {
    id: 'origins-of-love',
    title: 'Origins of Love',
    author: 'Kishwar Desai',
    chandigarhConnection: 'Chandigarh-Raised Novelist',
    category: 'Fiction',
    year: '2012',
    description:
      'A bold, fast-paced investigative novel exploring India’s surrogacy clinics and human resilience by Kishwar Desai.',
    searchQuery: 'Origins of Love Kishwar Desai',
    coverImage: 'https://covers.openlibrary.org/b/id/10187940-M.jpg',
    accentGradient: 'from-lime-700 to-emerald-900',
  },
];
