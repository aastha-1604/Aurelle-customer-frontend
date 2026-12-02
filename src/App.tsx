import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { TrayPage } from './pages/TrayPage/TrayPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/tray/TRAY_001" replace />} />
        <Route path="/tray/:trayId" element={<TrayPage />} />
        {/* Future business routes can be added here:
            /business
            /business/login
            /business/dashboard
            etc.
        */}
        <Route path="*" element={<Navigate to="/tray/TRAY_001" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
