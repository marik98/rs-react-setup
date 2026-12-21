import { Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { CharacterDetail } from './components/CharacterDetail';
import { CharactersCatalog } from './pages/CharactersCatalog';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/characters?page=1" replace />} />
        <Route path="/characters" element={<CharactersCatalog />}>
          <Route path=":id" element={<CharacterDetail />} />
        </Route>
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
