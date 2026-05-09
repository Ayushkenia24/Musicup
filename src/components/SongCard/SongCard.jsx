import { forwardRef, memo } from 'react';
import { Dropdown } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FiHeart, FiMoreHorizontal, FiPlay } from 'react-icons/fi';
import './SongCard.scss';

const MoreToggle = forwardRef(function MoreToggle({ onClick }, ref) {
  return (
    <button
      ref={ref}
      className="song-card__menu-button"
      type="button"
      aria-label="Open song menu"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClick(event);
      }}
    >
      <FiMoreHorizontal />
    </button>
  );
});

function SongCard({ song, isActive, isFavourite, onSelect, onToggleFavourite }) {
  const handleSelect = () => {
    onSelect(song.id);
  };

  return (
    <motion.li
      layout
      className={`song-card ${isActive ? 'is-active' : ''}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.24 }}
      whileHover={{ x: 2 }}
      onClick={handleSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleSelect();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Play ${song.title} by ${song.artistName}`}
    >
      <div className="song-card__cover-wrap">
        <img className="song-card__cover" src={song.thumbnail} alt={`${song.title} cover`} loading="lazy" />
        <span className="song-card__play" aria-hidden="true">
          <FiPlay />
        </span>
      </div>

      <div className="song-card__meta">
        <strong>{song.title}</strong>
        <span>{song.artistName}</span>
      </div>

      <span className="song-card__duration">{song.duration}</span>

      <Dropdown className="song-card__menu" align="end" onClick={(event) => event.stopPropagation()}>
        <Dropdown.Toggle as={MoreToggle} />
        <Dropdown.Menu>
          <Dropdown.Item onClick={() => onToggleFavourite(song.id)}>
            {isFavourite ? 'Remove from Favourite' : 'Add to Favourite'}
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </motion.li>
  );
}

export default memo(SongCard);
