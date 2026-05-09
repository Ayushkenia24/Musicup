import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PlayerProvider } from './context/PlayerContext';
import AppLayout from './layouts/AppLayout';
import Favourites from './pages/Favourites';
import ForYou from './pages/ForYou';
import RecentlyPlayed from './pages/RecentlyPlayed';
import TopTracks from './pages/TopTracks';

export default function App() {
  return (
    <PlayerProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate to="/for-you" replace />} />
            <Route path="/for-you" element={<ForYou />} />
            <Route path="/top-tracks" element={<TopTracks />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/recently-played" element={<RecentlyPlayed />} />
            <Route path="*" element={<Navigate to="/for-you" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PlayerProvider>
  );
}
