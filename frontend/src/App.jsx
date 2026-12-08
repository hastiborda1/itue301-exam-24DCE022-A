import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import BookParcelPage from './pages/BookParcelPage';
import MyParcelsPage from './pages/MyParcelsPage';
import './App.css';

const AgentPanel = lazy(() => import('./pages/AgentPanel'));

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/book" element={<ProtectedRoute><div className="app-shell"><NavBar /><BookParcelPage /></div></ProtectedRoute>} />
          <Route path="/my-parcels" element={<ProtectedRoute><div className="app-shell"><NavBar /><MyParcelsPage /></div></ProtectedRoute>} />
          <Route path="/agent" element={<ProtectedRoute agentOnly><div className="app-shell"><NavBar /><Suspense fallback={<main className="page loading-page"><div className="spinner" /><p>Loading operations console...</p></main>}><AgentPanel /></Suspense></div></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
