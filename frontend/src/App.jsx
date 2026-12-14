import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Recommendations from './pages/Recommendations';
import Compare from './pages/Compare';
import SchemeDetails from './pages/SchemeDetails';
import AdminDashboard from './pages/AdminDashboard';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import SchemeEditor from './pages/SchemeEditor';
import { LanguageProvider } from './context/LanguageContext';

import Footer from './components/Footer';

import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Routes */}
              {/* User Protected Routes (Any logged in user) */}
              <Route element={<PrivateRoute allowedRoles={['user', 'admin']} />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/recommendations" element={<Recommendations />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/schemes/:id" element={<SchemeDetails />} />
              </Route>

              {/* Admin Protected Routes (Only admin) */}
              <Route element={<PrivateRoute allowedRoles={['admin']} />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/analytics" element={<AnalyticsDashboard />} />
                <Route path="/admin/schemes/new" element={<SchemeEditor />} />
                <Route path="/admin/schemes/edit/:id" element={<SchemeEditor />} />
              </Route>

            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
