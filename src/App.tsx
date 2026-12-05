import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DashboardPage } from './pages/DashboardPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RegisterPage } from './pages/RegisterPage';
import { ReportScamPage } from './pages/ReportScamPage';
import { ScamCheckerPage } from './pages/ScamCheckerPage';
import { ScanHistoryPage } from './pages/ScanHistoryPage';
import { ScanResultsPage } from './pages/ScanResultsPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/checker" element={<ScamCheckerPage />} />
          <Route path="/results" element={<ScanResultsPage />} />
          <Route path="/results/:id" element={<ScanResultsPage />} />
          <Route path="/history" element={<ScanHistoryPage />} />
          <Route path="/report" element={<ReportScamPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
