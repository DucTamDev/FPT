import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { InternetLandingPage } from '../pages/internet/InternetLandingPage';
import { InternetPackageDetailPage } from '../pages/internet/InternetPackageDetailPage';
import { PremierLeagueLandingPage } from '../pages/premier-league/PremierLeagueLandingPage';
import { CameraLandingPage } from '../pages/camera/CameraLandingPage';
import { ProductPurchaseDetailPage } from '../pages/shared/ProductPurchaseDetailPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/internet/gia-dinh" replace />} />

          {/* Main 3 Landing Pages */}
          <Route path="/internet/gia-dinh" element={<InternetLandingPage />} />
          <Route path="/ngoai-hang-anh" element={<PremierLeagueLandingPage />} />
          <Route path="/ngoai-hang-anh/*" element={<PremierLeagueLandingPage />} />
          <Route path="/camera" element={<CameraLandingPage />} />

          {/* Shared Detail Templates */}
          <Route path="/internet/:slug" element={<InternetPackageDetailPage />} />
          <Route
            path="/camera/:slug"
            element={<ProductPurchaseDetailPage mode="camera" />}
          />
          <Route
            path="/truyen-hinh-fpt-play/:slug"
            element={<ProductPurchaseDetailPage mode="fpt-play" />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
