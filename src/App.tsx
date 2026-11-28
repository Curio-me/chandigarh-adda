import React, { useState, useEffect } from 'react';
import { IllustratedScene } from './components/IllustratedScene';
import { AddaJukebox } from './components/AddaJukebox';
import { SponsorBadge } from './components/SponsorBadge';
import { GediEntranceOverlay } from './components/GediEntranceOverlay';
import { CityTelemetryTicker } from './components/CityTelemetryTicker';
import { DirectoryDrawer } from './components/DirectoryDrawer';
import { DetailModal } from './components/DetailModal';
import { SubmitModal } from './components/SubmitModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { BooksPage } from './components/BooksPage';
import { AqiPage } from './components/AqiPage';
import { InstagramIcon, TwitterIcon } from './components/SocialIcons';
import { allItems } from './data/mockData';
import { ItemData, CategoryType } from './types';
import { PlusCircle, BookOpen } from 'lucide-react';
import { useChandigarhWeather } from './hooks/useChandigarhWeather';

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [selectedItem, setSelectedItem] = useState<ItemData | null>(null);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  // Current live time for top bar
  const [timeStr, setTimeStr] = useState('');

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('chandigarh_adda_saved');
      return stored ? JSON.parse(stored) : ['event-1', 'food-1', 'escape-1'];
    } catch {
      return ['event-1', 'food-1', 'escape-1'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('chandigarh_adda_saved', JSON.stringify(savedIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedIds]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const openPillar = (cat: CategoryType) => {
    setActiveCategory(cat);
    setIsDirectoryOpen(true);
  };

  // Live weather & real-time AQI monitor
  const telemetry = useChandigarhWeather();
  const { temp, aqi, aqiLabel, aqiColor } = telemetry;

  const normalizedPath = currentPath.replace(/\/+$/, '') || '/';
  const isBooksPage = normalizedPath === '/books';
  const isAqiPage = normalizedPath === '/aqi';

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (isBooksPage) {
      document.title = 'Chandigarh Books & Chandigarh Author Books | Chandigarh Adda';
      if (canonicalEl) canonicalEl.setAttribute('href', 'https://chandigarhadda.com/books');
    } else if (isAqiPage) {
      document.title = 'Chandigarh AQI Today | Live Air Quality & Weather — Chandigarh Adda';
      if (canonicalEl) canonicalEl.setAttribute('href', 'https://chandigarhadda.com/aqi');
    } else {
      document.title = 'Chandigarh Adda | The Tricity’s Premier Guide & Lifestyle Hub';
      if (canonicalEl) canonicalEl.setAttribute('href', 'https://chandigarhadda.com/');
    }
  }, [isBooksPage, isAqiPage]);

  const navigateTo = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const savedItems = allItems.filter(item => savedIds.includes(item.id));

  const handleStartGedi = () => {
    window.dispatchEvent(new CustomEvent('start-gedi'));
  };

  const handleEnterSilent = () => {
    // Dismisses entrance without playing audio
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden select-none bg-stone-950 font-sans text-white">
      
      {/* 0. "Start the Gedi" One-Click Autoplay Entrance Screen (homepage only) */}
      {!isBooksPage && !isAqiPage && (
        <GediEntranceOverlay 
          temp={temp}
          aqi={aqi}
          aqiLabel={aqiLabel}
          onStartGedi={handleStartGedi} 
          onEnterSilent={handleEnterSilent} 
        />
      )}

      {/* 1. Rich Illustrated Painterly Sunset Background */}
      <IllustratedScene onOpenPartnerModal={() => setIsSubmitOpen(true)} />

      {/* 2. Top Header Bar (Clock, Social Links, Directory & Submit CTAs) */}
      <header className="relative z-30 w-full px-4 sm:px-8 py-3 sm:py-4 flex items-center justify-between">
        
        {/* Left: Live Time, Weather & AQI Telemetry */}
        <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-medium text-stone-200 shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]" />
          <span className="font-mono font-bold text-amber-300">{timeStr || '5:31 PM'}</span>
          <span className="text-stone-500">•</span>
          <span className="text-stone-300 font-mono text-[11px] hidden sm:inline">{temp}°C SUKHNA</span>
          <span className="hidden sm:inline text-stone-500">•</span>
          
          {/* Clickable Live AQI Pill -> /aqi */}
          <a
            href="/aqi"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/aqi');
            }}
            title="View live Chandigarh AQI & weather details"
            className="flex items-center gap-1 font-mono text-[11px] hover:opacity-85 transition-opacity"
          >
            <span className="text-stone-400 font-bold">AQI</span>
            <span className={`font-bold px-1.5 py-0.5 rounded border ${aqiColor}`}>
              {aqi}
            </span>
            <span className="text-stone-400 text-[10px] hidden md:inline font-medium">{aqiLabel}</span>
          </a>

          <span className="hidden lg:inline text-stone-500">•</span>
          <span className="hidden lg:inline text-amber-400/90 font-mono text-[11px]">93.5 FM</span>
        </div>

        {/* Center: Live Sector & Route Status Badge */}
        <div className="hidden md:flex items-center gap-2 bg-black/50 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-[11px] font-mono tracking-widest text-[#ffd460] uppercase shadow-md">
          <span className="text-amber-400 font-bold">CH-01</span>
          <span className="text-stone-500">•</span>
          <span>THE CITY BEAUTIFUL</span>
          <span className="text-stone-500">•</span>
          <span className="text-orange-400 font-bold">SECTOR 1-60</span>
        </div>

        {/* Right: Social & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="https://instagram.com/chandigarhadda"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-black/40 hover:bg-orange-600 border border-white/10 flex items-center justify-center text-stone-200 hover:text-white transition-all shadow-md"
            title="Instagram @chandigarhadda"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>

          <a
            href="https://twitter.com/chandigarhadda"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-black/40 hover:bg-sky-500 border border-white/10 flex items-center justify-center text-stone-200 hover:text-white transition-all shadow-md"
            title="Twitter @chandigarhadda"
          >
            <TwitterIcon className="w-4 h-4" />
          </a>

          {/* Chandigarh Books Page Link */}
          <a
            href="/books"
            onClick={(e) => {
              e.preventDefault();
              navigateTo(isBooksPage ? '/' : '/books');
            }}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition-all shadow-md ${
              isBooksPage
                ? 'bg-amber-400 text-stone-950 border-amber-300'
                : 'bg-black/50 hover:bg-black/80 text-amber-300 border-amber-400/40'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isBooksPage ? 'Cassette' : 'Books'}</span>
          </a>

          {/* Feature Your Brand */}
          <button
            onClick={() => setIsSubmitOpen(true)}
            className="flex items-center gap-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg shadow-orange-600/30 transition-transform hover:scale-105"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Feature Your Brand</span>
            <span className="sm:hidden">Feature</span>
          </button>
        </div>

      </header>

      {/* 3. Centerpiece: Books Page OR AQI Page OR Stylized Retro Truck-Art Typography & Jukebox Player */}
      {isBooksPage ? (
        <BooksPage
          onBackHome={() => navigateTo('/')}
        />
      ) : isAqiPage ? (
        <AqiPage
          telemetry={telemetry}
          onBackHome={() => navigateTo('/')}
        />
      ) : (
        <main className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 py-4 sm:py-8 my-auto">
          
          {/* Giant Retro Shadowed Heading (Exact typography from truckplaylist.wtf) */}
          <div className="max-w-4xl mx-auto space-y-1 sm:space-y-2 mb-4 sm:mb-6">
            
            <h1 className="font-yatra text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[#fff3dc] drop-shadow-[4px_4px_0_#d62828] filter drop-shadow-[8px_8px_0_rgba(0,0,0,0.55)] leading-none select-none">
              ਚੰਡੀਗੜ੍ਹ ਅੱਡਾ
            </h1>

            <div className="font-yatra text-lg sm:text-2xl md:text-3xl text-[#ffc300] tracking-wider uppercase drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)] pt-1">
              चंडीगढ़ अड्डा • CHANDIGARH ADDA
            </div>

            {/* Poetic Subtitle */}
            <p className="font-mukta text-xs sm:text-base md:text-lg text-[#ffc300] max-w-xl mx-auto font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-relaxed pt-1">
              Songs that play on Gedi Route. Sukhna Lake sunset. Night highway to Kasauli. Dhaba chai. Full volume.
            </p>

          </div>

          {/* The Retro CH-01 Adda Jukebox Audio Player */}
          <div className="w-full">
            <AddaJukebox />
            <CityTelemetryTicker temp={temp} aqi={aqi} aqiLabel={aqiLabel} />
            <SponsorBadge onOpenPartnerModal={() => setIsSubmitOpen(true)} />
          </div>

        </main>
      )}

      {/* 4. Minimal Footer (Clean & unobtrusive like truckplaylist.wtf) */}
      <footer className="relative z-30 pb-3 sm:pb-4 px-4 text-center">
        <div className="text-[11px] sm:text-xs text-stone-300/80 drop-shadow flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="font-mono hover:text-[#ffd166] transition-colors"
          >
            chandigarhadda.com
          </a>
          <span>•</span>
          <a
            href="/books"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/books');
            }}
            className="hover:text-[#ffd166] transition-colors font-semibold"
          >
            Chandigarh Books
          </a>
          <span>•</span>
          <a
            href="/aqi"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/aqi');
            }}
            className="hover:text-[#ffd166] transition-colors font-semibold"
          >
            Live AQI
          </a>
          <span>•</span>
          <span>The City Beautiful</span>
          <span>•</span>
          <a 
            href="https://instagram.com/chandigarhadda" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-[#ffd166] transition-colors"
          >
            @chandigarhadda
          </a>
        </div>
      </footer>

      {/* Directory Slider Drawer for all 7 Pillars */}
      <DirectoryDrawer
        isOpen={isDirectoryOpen}
        onClose={() => setIsDirectoryOpen(false)}
        initialCategory={activeCategory}
        onSelectItem={(item) => setSelectedItem(item)}
        savedIds={savedIds}
        onToggleSave={toggleSave}
      />

      {/* Article & Venue Reader Modal */}
      <DetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        isSaved={selectedItem ? savedIds.includes(selectedItem.id) : false}
        onToggleSave={toggleSave}
      />

      {/* Submit / Partner Modal */}
      <SubmitModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
      />

      {/* Bookmarks Wishlist Drawer */}
      <BookmarksDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedItems={savedItems}
        onRemoveItem={toggleSave}
        onSelectItem={(item) => setSelectedItem(item)}
        onClearAll={() => setSavedIds([])}
      />

    </div>
  );
};

export default App;
