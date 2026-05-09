import { useMemo } from 'react';
import SongList from '../components/SongList/SongList';
import { usePlayer } from '../context/PlayerContext';

const emptyCopy = {
  favourites: {
    title: 'No favourites yet',
    description: 'Use the heart or song menu to save tracks here.',
  },
  recent: {
    title: 'Nothing played yet',
    description: 'Start a song and it will appear here for this session.',
  },
};

export default function LibraryPage({ type, title }) {
  const { favouriteSongs, recentlyPlayedSongs, songs } = usePlayer();

  const pageSongs = useMemo(() => {
    if (type === 'top') {
      return [...songs].sort((a, b) => b.popularity - a.popularity).slice(0, 12);
    }

    if (type === 'favourites') {
      return favouriteSongs;
    }

    if (type === 'recent') {
      return recentlyPlayedSongs;
    }

    return songs;
  }, [favouriteSongs, recentlyPlayedSongs, songs, type]);

  const emptyState = type === 'favourites' ? emptyCopy.favourites : type === 'recent' ? emptyCopy.recent : null;

  return (
    <SongList
      title={title}
      songs={pageSongs}
      emptyTitle={emptyState?.title || 'No songs available'}
      emptyDescription={emptyState?.description || 'Your library will appear here.'}
    />
  );
}
