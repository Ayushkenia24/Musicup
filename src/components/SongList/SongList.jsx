import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import useDebounce from '../../hooks/useDebounce';
import Loader from '../Loader/Loader';
import SearchBar from '../SearchBar/SearchBar';
import SongCard from '../SongCard/SongCard';
import EmptyState from '../UI/EmptyState';
import './SongList.scss';

export default function SongList({ title, songs, emptyTitle, emptyDescription }) {
  const { currentSong, isFavourite, playSong, toggleFavourite } = usePlayer();
  const outletContext = useOutletContext();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const debouncedQuery = useDebounce(query, 180);

  useEffect(() => {
    setIsLoading(true);
    const timeoutId = window.setTimeout(() => setIsLoading(false), 420);

    return () => window.clearTimeout(timeoutId);
  }, [title]);

  const filteredSongs = useMemo(() => {
    const normalizedQuery = debouncedQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return songs;
    }

    return songs.filter((song) => song.title.toLowerCase().includes(normalizedQuery));
  }, [debouncedQuery, songs]);

  const handleSelect = (songId) => {
    playSong(songId);
    outletContext?.closeQueue?.();
  };

  const hasBaseSongs = songs.length > 0;
  const hasResults = filteredSongs.length > 0;

  return (
    <div className="song-list">
      <header className="song-list__header">
        <h1>{title}</h1>
        <SearchBar value={query} onChange={setQuery} />
      </header>

      <div className="song-list__scroller">
        {isLoading ? (
          <Loader rows={8} />
        ) : (
          <>
            {!hasBaseSongs && <EmptyState title={emptyTitle} description={emptyDescription} />}
            {hasBaseSongs && !hasResults && (
              <EmptyState title="No songs found" description="Try a different track title." />
            )}
            {hasResults && (
              <motion.ul className="song-list__items" layout>
                <AnimatePresence initial={false}>
                  {filteredSongs.map((song) => (
                    <SongCard
                      key={song.id}
                      song={song}
                      isActive={song.id === currentSong?.id}
                      isFavourite={isFavourite(song.id)}
                      onSelect={handleSelect}
                      onToggleFavourite={toggleFavourite}
                    />
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
