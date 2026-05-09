import { FiClock, FiHeart, FiMusic, FiTrendingUp } from 'react-icons/fi';

export const navigationItems = [
  {
    to: '/for-you',
    label: 'For You',
    icon: FiMusic,
  },
  {
    to: '/top-tracks',
    label: 'Top Tracks',
    icon: FiTrendingUp,
  },
  {
    to: '/favourites',
    label: 'Favourites',
    icon: FiHeart,
  },
  {
    to: '/recently-played',
    label: 'Recently Played',
    icon: FiClock,
  },
];

export const routeTitles = navigationItems.reduce((titles, item) => {
  titles[item.to] = item.label;
  return titles;
}, {});
