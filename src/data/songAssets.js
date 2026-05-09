import rawSongs from './songs.json';

const coverModules = import.meta.glob('../assets/covers/*.{svg,png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
});

const songModules = import.meta.glob('../assets/songs/*.{mp3,wav,ogg}', {
  eager: true,
  import: 'default',
  query: '?url',
});

const iconModules = import.meta.glob('../assets/icons/*.{svg,png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
});

function byFileName(modules) {
  return Object.entries(modules).reduce((assets, [assetPath, url]) => {
    assets[assetPath.split('/').pop()] = url;
    return assets;
  }, {});
}

const coversByName = byFileName(coverModules);
const songsByName = byFileName(songModules);
const iconsByName = byFileName(iconModules);

export const songs = rawSongs.map((song, index) => ({
  ...song,
  order: index + 1,
  thumbnailFile: song.thumbnail,
  musicFile: song.musicUrl,
  thumbnail: coversByName[song.thumbnail],
  musicUrl: songsByName[song.musicUrl],
}));

export const userAvatar = iconsByName['user-avatar.svg'];
