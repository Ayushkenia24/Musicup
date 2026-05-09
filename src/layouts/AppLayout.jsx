import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { FiList, FiMenu, FiX } from 'react-icons/fi';
import IconButton from '../components/UI/IconButton';
import BrandLogo from '../components/UI/BrandLogo';
import MobileMenu from '../components/MobileMenu/MobileMenu';
import MobileMiniPlayer from '../components/Player/MobileMiniPlayer';
import Player from '../components/Player/Player';
import Sidebar from '../components/Sidebar/Sidebar';
import { usePlayer } from '../context/PlayerContext';
import useDominantColors from '../hooks/useDominantColors';
import { routeTitles } from '../routes/navigation';
import './AppLayout.scss';

export default function AppLayout() {
  const location = useLocation();
  const { currentSong } = usePlayer();
  const colors = useDominantColors(currentSong?.thumbnail, currentSong?.palette);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const routeTitle = routeTitles[location.pathname] || 'For You';

  const shellStyle = useMemo(
    () => ({
      '--gradient-primary': colors.primary,
      '--gradient-secondary': colors.secondary,
      '--gradient-dark': colors.dark,
      '--accent': colors.accent,
    }),
    [colors],
  );

  useEffect(() => {
    setIsQueueOpen(false);
    setIsNavOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell" style={shellStyle}>
      <AnimatePresence mode="sync">
        <motion.div
          key={colors.key}
          className="app-shell__gradient"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        />
      </AnimatePresence>
      <div className="app-shell__grain" />

      <header className="mobile-topbar" aria-label="Mobile player navigation">
        <IconButton label="Open navigation" className="mobile-topbar__button" onClick={() => setIsNavOpen(true)}>
          <FiMenu />
        </IconButton>
        <div className="mobile-topbar__brand">
          <BrandLogo compact />
          <span className="mobile-topbar__title">{routeTitle}</span>
        </div>
        <IconButton label="Open song list" className="mobile-topbar__button" onClick={() => setIsQueueOpen(true)}>
          <FiList />
        </IconButton>
      </header>

      <div className="app-grid">
        <Sidebar />

        <section className={`library-panel ${isQueueOpen ? 'is-open' : ''}`} aria-label={`${routeTitle} songs`}>
          <button className="library-panel__close" type="button" aria-label="Close song list" onClick={() => setIsQueueOpen(false)}>
            <FiX />
          </button>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              className="library-panel__route"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <Outlet context={{ closeQueue: () => setIsQueueOpen(false) }} />
            </motion.div>
          </AnimatePresence>
        </section>

        <section className="player-panel" aria-label="Now playing">
          <Player />
        </section>
      </div>

      {isQueueOpen && <button className="library-panel__scrim" type="button" aria-label="Close song list" onClick={() => setIsQueueOpen(false)} />}
      <MobileMenu show={isNavOpen} onHide={() => setIsNavOpen(false)} />
      <MobileMiniPlayer onOpenQueue={() => setIsQueueOpen(true)} />
    </div>
  );
}
