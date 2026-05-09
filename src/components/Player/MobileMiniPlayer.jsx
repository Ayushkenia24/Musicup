import { motion } from 'framer-motion';
import { FiList, FiPause, FiPlay, FiSkipForward } from 'react-icons/fi';
import { usePlayer } from '../../context/PlayerContext';
import './MobileMiniPlayer.scss';

export default function MobileMiniPlayer({ onOpenQueue }) {
  const { currentSong, isPlaying, nextSong, togglePlay } = usePlayer();

  if (!currentSong) {
    return null;
  }

  return (
    <motion.aside
      className="mobile-mini-player"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Mini player"
    >
      <button className="mobile-mini-player__queue" type="button" aria-label="Open song list" onClick={onOpenQueue}>
        <FiList />
      </button>
      <img src={currentSong.thumbnail} alt={`${currentSong.title} cover`} />
      <div className="mobile-mini-player__meta">
        <strong>{currentSong.title}</strong>
        <span>{currentSong.artistName}</span>
      </div>
      <button type="button" aria-label={isPlaying ? 'Pause song' : 'Play song'} onClick={togglePlay}>
        {isPlaying ? <FiPause /> : <FiPlay />}
      </button>
      <button type="button" aria-label="Next song" onClick={nextSong}>
        <FiSkipForward />
      </button>
    </motion.aside>
  );
}
