import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  MapPin,
  Search,
  ShoppingBag,
} from 'lucide-react';
import {
  CHANDIGARH_BOOKS,
  BookCategory,
  buildAmazonAffiliateUrl,
} from '../data/chandigarhBooks';

interface BooksPageProps {
  onBackHome: () => void;
}

const CATEGORIES: BookCategory[] = [
  'All',
  'Fiction',
  'Art & History',
  'City & Non-Fiction',
];

export const BooksPage: React.FC<BooksPageProps> = ({
  onBackHome,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BookCategory>('All');
  const [query, setQuery] = useState('');
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHANDIGARH_BOOKS.filter((book) => {
      const matchesCat =
        selectedCategory === 'All' || book.category === selectedCategory;
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.chandigarhConnection.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <section className="relative z-20 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex flex-col">
      {/* Top Action Bar */}
      <div className="flex items-center justify-start mb-5">
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/15 text-stone-200 hover:text-amber-300 text-xs font-bold px-3.5 py-2 rounded-full transition-all shadow-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Cassette</span>
        </button>
      </div>

      {/* Page Heading */}
      <div className="text-center max-w-2xl mx-auto mb-6">
        <div className="inline-flex items-center gap-1.5 bg-black/50 border border-amber-400/30 px-3 py-1 rounded-full text-[11px] font-mono text-amber-300 uppercase tracking-widest mb-2">
          <BookOpen className="w-3.5 h-3.5 text-orange-400" />
          <span>Tricity Reading Room</span>
        </div>

        <h1 className="font-yatra text-3xl sm:text-5xl text-[#fff3dc] drop-shadow-[3px_3px_0_#d62828] leading-tight">
          ਚੰਡੀਗੜ੍ਹ ਕਿਤਾਬਘਰ • Chandigarh Books
        </h1>
        <p className="font-mukta text-xs sm:text-base text-stone-200/90 mt-2 drop-shadow">
          Curated Chandigarh books &amp; Chandigarh author books — acclaimed memoirs, fiction, art history, and stories set in the City Beautiful.
        </p>
      </div>

      {/* Search + Filter Controls */}
      <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-3 sm:p-4 mb-6 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, or Sector / PU..."
            className="w-full bg-stone-950/70 border border-white/10 focus:border-amber-400/60 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-white placeholder:text-stone-500 outline-none transition-colors"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-stone-950 shadow'
                  : 'bg-white/5 hover:bg-white/10 text-stone-300 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center text-stone-300 text-sm">
          No books matched "{query}". Try clearing the search or switching categories.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredBooks.map((book) => (
            <article
              key={book.id}
              className="group bg-black/65 hover:bg-black/75 backdrop-blur-xl border border-white/10 hover:border-amber-400/40 rounded-2xl p-4 shadow-xl transition-all flex gap-4"
            >
              {/* Book Cover Image (with stylized fallback if offline) */}
              {book.coverImage && !failedCovers[book.id] ? (
                <div className="w-24 sm:w-28 h-36 sm:h-40 shrink-0 rounded-lg overflow-hidden shadow-lg border border-white/15 bg-stone-900 relative">
                  <img
                    src={book.coverImage}
                    alt={`${book.title} by ${book.author}`}
                    loading="lazy"
                    onError={() =>
                      setFailedCovers((prev) => ({ ...prev, [book.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ) : (
                <div
                  className={`w-24 sm:w-28 h-36 sm:h-40 shrink-0 rounded-lg bg-gradient-to-br ${book.accentGradient} p-2.5 flex flex-col justify-between shadow-lg border border-white/15 relative overflow-hidden`}
                >
                  <div className="absolute inset-y-0 left-0 w-1.5 bg-black/30" />
                  <span className="text-[9px] font-mono uppercase tracking-wider text-white/80 pl-1">
                    {book.year || 'Classic'}
                  </span>
                  <div className="pl-1">
                    <div className="font-yatra text-xs text-white leading-snug line-clamp-3">
                      {book.title}
                    </div>
                    <div className="text-[9px] text-white/75 mt-1 truncate">
                      {book.author}
                    </div>
                  </div>
                </div>
              )}

              {/* Book Details & Amazon CTA */}
              <div className="flex-1 min-w-0 flex flex-col justify-between text-left">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 bg-amber-500/15 border border-amber-400/30 px-2 py-0.5 rounded-full">
                      {book.category}
                    </span>
                  </div>

                  <h2 className="font-bold text-sm sm:text-base text-white group-hover:text-amber-300 transition-colors leading-snug">
                    {book.title}
                  </h2>

                  <p className="text-xs font-semibold text-orange-300 mt-0.5">
                    by {book.author}
                  </p>

                  <div className="inline-flex items-center gap-1 text-[10px] text-stone-400 font-mono mt-1">
                    <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                    <span className="truncate">{book.chandigarhConnection}</span>
                  </div>

                  <p className="text-xs text-stone-300/85 mt-2 leading-relaxed line-clamp-3">
                    {book.description}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                  <a
                    href={buildAmazonAffiliateUrl(book)}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#ff9900] to-amber-400 hover:from-[#ffad33] hover:to-amber-300 text-stone-950 font-black text-xs px-3.5 py-1.5 rounded-lg shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Buy on Amazon.in</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* SEO Topical Section: About Chandigarh Authors & Books */}
      <div className="mt-8 bg-black/55 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-5 text-left space-y-2">
        <h2 className="font-bold text-sm sm:text-base text-amber-300">
          Discover the Best Chandigarh Books &amp; Chandigarh Author Books
        </h2>
        <p className="text-xs text-stone-300/90 leading-relaxed">
          From Panjab University’s literary icons like <strong className="text-white">Dr. B.N. Goswamy</strong> and acclaimed Chandigarh-raised novelists like <strong className="text-white">Kishwar Desai</strong>, to gripping military memoirs by Tricity author <strong className="text-white">Lt Gen KJS 'Tiny' Dhillon</strong> and architectural histories of Le Corbusier’s planned city, this reading list brings together essential <strong className="text-white">Chandigarh books</strong> in one place.
        </p>
      </div>

      {/* Amazon Associates Compliance Disclosure */}
      <div className="mt-4 bg-black/50 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2.5 text-center text-[11px] text-stone-400">
        <span className="font-semibold text-stone-300">Affiliate Disclosure:</span>{' '}
        As an Amazon Associate, Chandigarh Adda earns from qualifying purchases at no extra cost to you.
      </div>
    </section>
  );
};
