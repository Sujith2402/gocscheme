import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SchemeProvider } from './context/SchemeContext';
import './i18n';
import './index.css';

// Layout
import Layout from './components/layout/Layout';

// User Pages
import Home from './pages/user/Home';
import Login from './pages/user/Login';
import Register from './pages/user/Register';
import Dashboard from './pages/user/Dashboard';
import Profile from './pages/user/Profile';
import SchemeSearch from './pages/user/SchemeSearch';
import SchemeDetail from './pages/user/SchemeDetail';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import SchemeManagement from './pages/admin/SchemeManagement';

// Loading Screen Component
const LoadingScreen = () => (
  <div className="loading-screen">
    <div className="spinner"></div>
  </div>
);

// Protected Route - Requires authentication
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
};

// Guest Route - Redirects logged-in users away from auth pages
const GuestRoute = ({ children }) => {
  const { user, loading, userProfile } = useAuth();

  if (loading) return <LoadingScreen />;

  if (user) {
    // If user is logged in but has no profile, redirect to profile page
    if (!userProfile || !userProfile.name) {
      return <Navigate to="/profile" replace />;
    }
    // Otherwise redirect to dashboard
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

// Admin Route - Requires admin role
const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Public Routes */}
        <Route index element={<Home />} />
        <Route path="schemes" element={<SchemeSearch />} />
        <Route path="scheme/:id" element={<SchemeDetail />} />

        {/* Guest Only Routes - Redirect logged-in users */}
        <Route path="login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="register" element={<GuestRoute><Register /></GuestRoute>} />

        {/* Protected User Routes */}
        <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* Admin Routes */}
        <Route path="admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="admin/schemes" element={<AdminRoute><SchemeManagement /></AdminRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <SchemeProvider>
          <AppRoutes />
        </SchemeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
