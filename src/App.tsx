/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { type PageRoute } from './data/restaurantData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const THEME_STORAGE_KEY = 'sk-family-restaurant-theme';
const VALID_ROUTES: PageRoute[] = ['/', '/menu', '/gallery', '/about', '/contact'];

function resolveRouteFromLocation(): PageRoute {
  const hashRoute = window.location.hash.replace(/^#/, '') as PageRoute;
  if (VALID_ROUTES.includes(hashRoute)) {
    return hashRoute;
  }
  const pathRoute = window.location.pathname as PageRoute;
  if (VALID_ROUTES.includes(pathRoute)) {
    return pathRoute;
  }
  return '/';
}

function getInitialDarkTheme(): boolean {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // Ignore storage access errors
  }
  // Dark Theme Default
  return true;
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(resolveRouteFromLocation);
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkTheme);

  // Sync `.dark` class on <html> and persist choice in localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  // Listen to browser hash/history changes
  useEffect(() => {
    const handleRouteChange = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const navigate = useCallback((nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const nextHash = `#${nextRoute}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 dark:bg-[#0f0e0d] dark:text-[#f5f2ed]">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 w-full">
        {route === '/' && <HomePage key="home" onNavigate={navigate} />}
        {route === '/menu' && <MenuPage key="menu" />}
        {route === '/gallery' && <GalleryPage key="gallery" />}
        {route === '/about' && <AboutPage key="about" onNavigate={navigate} />}
        {route === '/contact' && <ContactPage key="contact" />}
      </main>

      {/* Satellite View map is visible on every page (large full-width on Contact, footer embed on all other pages) */}
      <Footer onNavigate={navigate} showSatelliteMap={route !== '/contact'} />
    </div>
  );
}
