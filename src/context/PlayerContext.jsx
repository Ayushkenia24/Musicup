import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { songs as librarySongs } from '../data/songAssets';
import { clamp, durationToSeconds } from '../utils/time';

const PlayerContext = createContext(null);

const STORAGE_KEYS = {
  currentSong: 'music-player:current-song',
  favourites: 'music-player:favourites',
  progress: 'music-player:progress',
  recent: 'music-player:recent',
  volume: 'music-player:volume',
};

function readJson(storage, key, fallback) {
  try {
    const value = storage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private windows; playback should still work.
  }
}

function getInitialSongId(songs) {
  const storedSongId = window.localStorage.getItem(STORAGE_KEYS.currentSong);
  const fallbackId = songs.find((song) => song.id === 'viva-la-vida')?.id || songs[0]?.id;
  return songs.some((song) => song.id === storedSongId) ? storedSongId : fallbackId;
}

export function PlayerProvider({ children }) {
  const songs = useMemo(() => librarySongs, []);
  const audioRef = useRef(null);
  const autoPlayOnSourceChange = useRef(false);

  if (!audioRef.current) {
    audioRef.current = new Audio();
    audioRef.current.preload = 'metadata';
  }

  const [currentSongId, setCurrentSongId] = useState(() => getInitialSongId(songs));
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(() => {
    const storedVolume = Number(window.localStorage.getItem(STORAGE_KEYS.volume));
    return Number.isFinite(storedVolume) ? clamp(storedVolume, 0, 1) : 0.72;
  });
  const [favouriteIds, setFavouriteIds] = useState(() =>
    readJson(window.localStorage, STORAGE_KEYS.favourites, []),
  );
  const [recentIds, setRecentIds] = useState(() =>
    readJson(window.sessionStorage, STORAGE_KEYS.recent, []),
  );

  const currentSong = useMemo(
    () => songs.find((song) => song.id === currentSongId) || songs[0],
    [currentSongId, songs],
  );

  const currentIndex = useMemo(
    () => Math.max(0, songs.findIndex((song) => song.id === currentSong?.id)),
    [currentSong?.id, songs],
  );

  const addRecentlyPlayed = useCallback((songId = currentSong?.id) => {
    if (!songId) {
      return;
    }

    setRecentIds((previousIds) => {
      const nextIds = [songId, ...previousIds.filter((id) => id !== songId)].slice(0, 10);
      writeJson(window.sessionStorage, STORAGE_KEYS.recent, nextIds);
      return nextIds;
    });
  }, [currentSong?.id]);

  const play = useCallback(async () => {
    const audio = audioRef.current;

    if (!audio || !currentSong?.musicUrl) {
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
      addRecentlyPlayed(currentSong.id);
    } catch {
      setIsPlaying(false);
    }
  }, [addRecentlyPlayed, currentSong]);

  const pause = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
      return;
    }

    void play();
  }, [isPlaying, pause, play]);

  const playSong = useCallback(
    (songId) => {
      if (!songs.some((song) => song.id === songId)) {
        return;
      }

      if (songId === currentSong?.id) {
        togglePlay();
        return;
      }

      autoPlayOnSourceChange.current = true;
      setCurrentSongId(songId);
      addRecentlyPlayed(songId);
    },
    [addRecentlyPlayed, currentSong?.id, songs, togglePlay],
  );

  const moveBy = useCallback(
    (offset) => {
      if (!songs.length) {
        return;
      }

      const nextIndex = (currentIndex + offset + songs.length) % songs.length;
      const nextSong = songs[nextIndex];
      autoPlayOnSourceChange.current = true;
      setCurrentSongId(nextSong.id);
      addRecentlyPlayed(nextSong.id);
    },
    [addRecentlyPlayed, currentIndex, songs],
  );

  const nextSong = useCallback(() => moveBy(1), [moveBy]);
  const previousSong = useCallback(() => moveBy(-1), [moveBy]);

  const seek = useCallback((nextTime) => {
    const audio = audioRef.current;
    const safeTime = Number(nextTime);

    if (!audio || !Number.isFinite(safeTime)) {
      return;
    }

    audio.currentTime = clamp(safeTime, 0, Number.isFinite(audio.duration) ? audio.duration : safeTime);
    setProgress(audio.currentTime);
  }, []);

  const setVolume = useCallback((nextVolume) => {
    setVolumeState(clamp(Number(nextVolume), 0, 1));
  }, []);

  const toggleFavourite = useCallback((songId = currentSong?.id) => {
    if (!songId) {
      return;
    }

    setFavouriteIds((previousIds) => {
      const nextIds = previousIds.includes(songId)
        ? previousIds.filter((id) => id !== songId)
        : [songId, ...previousIds];

      writeJson(window.localStorage, STORAGE_KEYS.favourites, nextIds);
      return nextIds;
    });
  }, [currentSong?.id]);

  const isFavourite = useCallback(
    (songId) => favouriteIds.includes(songId),
    [favouriteIds],
  );

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = volume;
    window.localStorage.setItem(STORAGE_KEYS.volume, String(volume));
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !currentSong?.musicUrl) {
      return undefined;
    }

    const storedProgress = readJson(window.localStorage, STORAGE_KEYS.progress, null);
    const resumeTime =
      storedProgress?.songId === currentSong.id && Number.isFinite(storedProgress.time)
        ? storedProgress.time
        : 0;

    audio.src = currentSong.musicUrl;
    audio.load();
    window.localStorage.setItem(STORAGE_KEYS.currentSong, currentSong.id);
    setProgress(0);
    setDuration(durationToSeconds(currentSong.duration));

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }

      if (resumeTime > 0 && Number.isFinite(audio.duration) && resumeTime < audio.duration - 2) {
        audio.currentTime = resumeTime;
        setProgress(resumeTime);
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata, { once: true });

    if (autoPlayOnSourceChange.current) {
      autoPlayOnSourceChange.current = false;
      const timeoutId = window.setTimeout(() => {
        void audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }, 50);

      return () => {
        window.clearTimeout(timeoutId);
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [currentSong]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return undefined;
    }

    const handleTimeUpdate = () => {
      const nextProgress = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
      setProgress(nextProgress);
      writeJson(window.localStorage, STORAGE_KEYS.progress, {
        songId: currentSong?.id,
        time: nextProgress,
      });
    };

    const handleDurationChange = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      nextSong();
    };

    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
    };
  }, [currentSong?.id, nextSong]);

  const favouriteSongs = useMemo(
    () => favouriteIds.map((id) => songs.find((song) => song.id === id)).filter(Boolean),
    [favouriteIds, songs],
  );

  const recentlyPlayedSongs = useMemo(
    () => recentIds.map((id) => songs.find((song) => song.id === id)).filter(Boolean),
    [recentIds, songs],
  );

  const value = useMemo(
    () => ({
      addRecentlyPlayed,
      currentIndex,
      currentSong,
      duration,
      favouriteIds,
      favouriteSongs,
      isFavourite,
      isPlaying,
      nextSong,
      pause,
      play,
      playSong,
      previousSong,
      progress,
      recentIds,
      recentlyPlayedSongs,
      seek,
      setVolume,
      songs,
      toggleFavourite,
      togglePlay,
      volume,
    }),
    [
      addRecentlyPlayed,
      currentIndex,
      currentSong,
      duration,
      favouriteIds,
      favouriteSongs,
      isFavourite,
      isPlaying,
      nextSong,
      pause,
      play,
      playSong,
      previousSong,
      progress,
      recentIds,
      recentlyPlayedSongs,
      seek,
      setVolume,
      songs,
      toggleFavourite,
      togglePlay,
      volume,
    ],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error('usePlayer must be used inside PlayerProvider');
  }

  return context;
}
