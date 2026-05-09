import { forwardRef, useMemo, useState } from 'react';
import { Dropdown } from 'react-bootstrap';
import { motion } from 'framer-motion';
import {
  FiHeart,
  FiMoreHorizontal,
  FiPause,
  FiPlay,
  FiSkipBack,
  FiSkipForward,
  FiVolume2,
  FiVolumeX,
} from 'react-icons/fi';
import { usePlayer } from '../../context/PlayerContext';
import { formatTime } from '../../utils/time';
import IconButton from '../UI/IconButton';
import './Player.scss';

const MenuToggle = forwardRef(function MenuToggle({ onClick }, ref) {
  return (
    <button
      ref={ref}
      className="player__round-button"
      type="button"
      aria-label="Open player menu"
      onClick={(event) => {
        event.preventDefault();
        onClick(event);
      }}
    >
      <FiMoreHorizontal />
    </button>
  );
});

export default function Player() {
  const {
    currentSong,
    duration,
    isFavourite,
    isPlaying,
    nextSong,
    previousSong,
    progress,
    seek,
    setVolume,
    toggleFavourite,
    togglePlay,
    volume,
  } = usePlayer();
  const [lastVolume, setLastVolume] = useState(volume || 0.72);
  const favourite = isFavourite(currentSong?.id);

  const progressPercent = useMemo(() => {
    if (!duration) {
      return 0;
    }

    return Math.min(100, (progress / duration) * 100);
  }, [duration, progress]);

  const volumePercent = Math.round(volume * 100);

  const handleVolumeToggle = () => {
    if (volume > 0) {
      setLastVolume(volume);
      setVolume(0);
      return;
    }

    setVolume(lastVolume || 0.72);
  };

  if (!currentSong) {
    return null;
  }

  return (
    <motion.article
      className="player"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="player__heading">
        <div className="player__title-wrap">
          <motion.h2 key={currentSong.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>
            {currentSong.title}
          </motion.h2>
          <motion.p key={currentSong.artistName} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24, delay: 0.04 }}>
            {currentSong.artistName}
          </motion.p>
        </div>

        <IconButton
          label={favourite ? 'Remove from Favourite' : 'Add to Favourite'}
          className={`player__heart ${favourite ? 'is-active' : ''}`}
          onClick={() => toggleFavourite(currentSong.id)}
        >
          <FiHeart />
        </IconButton>
      </div>

      <div className="player__art-stage">
        <motion.div
          key={`${currentSong.id}-glow`}
          className="player__art-glow"
          style={{ backgroundImage: `url(${currentSong.thumbnail})` }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          aria-hidden="true"
        />
        <motion.img
          key={currentSong.thumbnail}
          className="player__art"
          src={currentSong.thumbnail}
          alt={`${currentSong.title} album cover`}
          initial={{ opacity: 0, scale: 0.96, rotate: -1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div className="player__timeline">
        <label className="sr-only" htmlFor="song-progress">
          Song progress
        </label>
        <input
          id="song-progress"
          aria-valuetext={`${formatTime(progress)} of ${formatTime(duration)}`}
          min="0"
          max={duration || 0}
          step="0.1"
          type="range"
          value={Math.min(progress, duration || progress)}
          style={{ '--progress': `${progressPercent}%` }}
          onChange={(event) => seek(event.target.value)}
        />
        <div className="player__time-row" aria-live="polite">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player__controls">
        <Dropdown align="start" className="player__menu">
          <Dropdown.Toggle as={MenuToggle} />
          <Dropdown.Menu>
            <Dropdown.Item onClick={() => toggleFavourite(currentSong.id)}>
              {favourite ? 'Remove from Favourite' : 'Add to Favourite'}
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

        <IconButton label="Previous song" className="player__skip" onClick={previousSong}>
          <FiSkipBack />
        </IconButton>

        <motion.button
          className="player__play-button"
          type="button"
          aria-label={isPlaying ? 'Pause song' : 'Play song'}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.92 }}
          onClick={togglePlay}
        >
          {isPlaying ? <FiPause /> : <FiPlay />}
        </motion.button>

        <IconButton label="Next song" className="player__skip" onClick={nextSong}>
          <FiSkipForward />
        </IconButton>

        <div className="player__volume">
          <button className="player__round-button" type="button" aria-label={volume > 0 ? 'Mute volume' : 'Restore volume'} onClick={handleVolumeToggle}>
            {volume > 0 ? <FiVolume2 /> : <FiVolumeX />}
          </button>
          <div className="player__volume-panel">
            <label className="sr-only" htmlFor="volume-control">
              Volume
            </label>
            <input
              id="volume-control"
              min="0"
              max="1"
              step="0.01"
              type="range"
              value={volume}
              style={{ '--volume': `${volumePercent}%` }}
              onChange={(event) => setVolume(event.target.value)}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
