import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, BrowserRouter as Router } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MainLayout from './modules/MainLayout';
import { CircularProgress, Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

// Composant Accueil chargé de manière paresseuse
const Accueil = lazy(() => import('./modules/Dashbord'));

// Routes publiques
const publicRoutes = [
  {
    path: "/login",
    exact: true,
    component: lazy(() => import('./modules/Auth/Login')),
  },
  {
    path: "/register",
    exact: true,
    component: lazy(() => import('./modules/Auth/Register')),
  },
];

// Routes privées
const privateRoutes = [
  {
    key: '/dashboard',
    path: '/dashboard',
    component: Accueil,
  },
  {
    key: '/analyse/fichiers',
    path: '/analyse/fichiers',
    title: 'Analyse de Fichiers',
  },
  {
    key: '/analyse/hachages',
    path: '/analyse/hachages',
    title: 'Analyse de Hachages',
  },
  {
    key: '/analyse/domaines',
    path: '/analyse/domaines',
    title: 'Analyse de Domaines',
  },
  {
    key: '/analyse/ips',
    path: '/analyse/ips',
    title: 'Analyse d\'Adresses IP',
  },
  {
    key: '/rapports',
    path: '/rapports',
    title: 'Rapports',
  },
  {
    key: '/base-de-connaissances/menaces-connues',
    path: '/base-de-connaissances/menaces-connues',
    title: 'Menaces Connues',
  },
  {
    key: '/base-de-connaissances/flux-de-menaces',
    path: '/base-de-connaissances/flux-de-menaces',
    title: 'Flux de Menaces',
  },
  {
    key: '/base-de-connaissances/signatures',
    path: '/base-de-connaissances/signatures',
    title: 'Signatures',
  },
  {
    key: '/outils/sandbox',
    path: '/outils/sandbox',
    title: 'Sandbox',
  },
  {
    key: '/outils/analyse-statique',
    path: '/outils/analyse-statique',
    title: 'Analyse Statique',
  },
  {
    key: '/outils/analyse-dynamique',
    path: '/outils/analyse-dynamique',
    title: 'Analyse Dynamique',
  },
  {
    key: '/administration/utilisateurs',
    path: '/administration/utilisateurs',
    title: 'Gestion des Utilisateurs',
  },
  {
    key: '/administration/logs',
    path: '/administration/logs',
    title: 'Logs d\'Activité',
  },
  {
    key: '/administration/configuration',
    path: '/administration/configuration',
    title: 'Configuration',
  },
];

// Style personnalisé pour le contenu avec Material UI
const StyledContent = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  transition: theme.transitions.create('margin', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
}));

// Composant pour les routes privées
function PrivateRoute({ children }) {
  const isLoggedIn = useAuth();

  if (isLoggedIn === null) {
    return <CircularProgress />; // Utilisation d'un spinner Material UI
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" />; // Redirection vers la page de connexion
  }

  return <MainLayout>{children}</MainLayout>; // Envelopper le contenu privé avec le layout
}

// Hook pour vérifier l'authentification
function useAuth() {
  const isLoggedIn = useSelector(state => state.login.isLoggedIn === true);
  return isLoggedIn;
}

// Composant pour afficher un titre dynamique
function DynamicTitle({ title }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">{title}</Typography>
    </Box>
  );
}

// Composant principal Router
export default function AppRouter() {
  return (
    <Router>
      <Box sx={{ display: 'flex' }}>
        <Suspense fallback={<CircularProgress />}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} /> {/* Redirection par défaut */}
            
            {privateRoutes.map((route, index) => (
              <Route
                key={index}
                path={route.path}
                element={
                  <PrivateRoute>
                    <StyledContent>
                      {route.component ? (
                        <route.component />
                      ) : (
                        <DynamicTitle title={route.title} />
                      )}
                    </StyledContent>
                  </PrivateRoute>
                }
              />
            ))}

            {/* Routes publiques */}
            {publicRoutes.map((route, index) => (
              <Route
                key={index}
                path={route.path}
                element={<route.component />}
              />
            ))}
          </Routes>
        </Suspense>
      </Box>
    </Router>
  );
}