import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, Navigate, BrowserRouter as Router, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { checkTokenExpiration, demandeDeconnexion } from './modules/Auth/actions';
import MainLayout from './modules/MainLayout';
import { Box, LinearProgress } from '@mui/material';

// Chargement dynamique des pages
const Accueil = lazy(() => import('./modules/Accueil'));
const Login = lazy(() => import('./modules/Auth/Login'));
const Register = lazy(() => import('./modules/Auth/Register'));
const CompyAnalysis = lazy(() => import('./modules/SecurityAnalysis'));
const ComSavedFiles = lazy(() => import('./modules/SavedFiles'));
const ComDomain = lazy(() => import('./modules/DomainList'));
const ComAdress = lazy(() => import('./modules/AdressListe'));
const ComReport = lazy(() => import('./modules/Report'));
const ComMenaceConnu = lazy(() => import('./modules/threats'));
// Définition des routes publiques
const publicRoutes = [
  { path: "/login", component: Login },
  { path: "/register", component: Register },
];

// Définition des routes privées
const privateRoutes = [
  { path: "/dashboard", component: Accueil },
  { path: "/analyse",component: CompyAnalysis },
  { path: "/raport/fichiers",component: ComSavedFiles },
  { path: "/raport/domaines", component: ComDomain },
  { key: '/raport/hachages', text: 'Hachages' },
  { path: "/raport/ips", component: ComAdress },
  { path: "/rapports", component: ComReport },
  { path: "/base-conn/menaces-connues",  component: ComMenaceConnu },
  { path: "/base-de-connaissances/flux-de-menaces", title: "Flux de Menaces" },
  { path: "/base-de-connaissances/signatures", title: "Signatures" },
  { path: "/outils/sandbox", title: "Sandbox" },
  { path: "/outils/analyse-statique", title: "Analyse Statique" },
  { path: "/outils/analyse-dynamique", title: "Analyse Dynamique" },
  { path: "/administration/utilisateurs", title: "Gestion des Utilisateurs" },
  { path: "/administration/logs", title: "Logs d'Activité" },
  { path: "/administration/configuration", title: "Configuration" },
];

function PrivateRoute({ children }) {
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated ?? false);
  return isAuthenticated ? <MainLayout>{children}</MainLayout> : <Navigate to="/login" replace />;
}

function AppRouterWrapper() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated ?? false);
  const tokenExpiration = useSelector((state) => state.auth?.tokenExpiration ?? null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      const token = localStorage.getItem('token');
      if (token) {
        dispatch(checkTokenExpiration());
      }
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated || (tokenExpiration && Date.now() > tokenExpiration)) {
      dispatch(demandeDeconnexion());
      navigate('/login');
    }
  }, [isAuthenticated, tokenExpiration, dispatch, navigate]);

  useEffect(() => {
    // Afficher le spinner au début du changement de route
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000); // Empêche le flash en gardant un court délai
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <Box sx={{ flexGrow: 1 }}>
      {loading && <LinearProgress sx={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1100 }} />}
      <Suspense fallback={<LinearProgress />}>
        <Routes>
          <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
          {privateRoutes.map((route, index) => (
            <Route
              key={index}
              path={route.path}
              element={
                <PrivateRoute>
                  {route.component ? <route.component /> : null}
                </PrivateRoute>
              }
            />
          ))}
          {publicRoutes.map((route, index) => (
            <Route key={index} path={route.path} element={<route.component />} />
          ))}
        </Routes>
      </Suspense>
    </Box>
  );
}

export default function AppRouter() {
  return (
    <Router>
      <AppRouterWrapper />
    </Router>
  );
}
