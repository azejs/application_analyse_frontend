import React, { useState } from 'react';
import { Box, styled } from '@mui/system';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

// Styles pour le conteneur principal
const MainContainer = styled('div')({
  display: 'flex',
  width: '100%',
  height: '100vh', // Prend toute la hauteur de l'écran
  overflow: 'hidden', // Cache le débordement global
  backgroundColor: '#f0f2f5',
});

// Styles pour le contenu principal
const MainContent = styled('div')(({ collapsed }) => ({
  flexGrow: 1,
  overflowY: 'auto', // Ajoute une barre de défilement verticale si nécessaire
  transition: 'margin-left 0.3s',
  padding: '0.5rem', // Espace autour du contenu
  marginTop: '64px',
  width: '100%', // Prend toute la largeur
  minHeight: 'calc(100vh - 64px)',
  display: 'flex',
  flexDirection: 'column',
}));

// Styles pour le contenu des enfants
const ChildrenContainer = styled('div')({
  flexGrow: 1,
  overflowY: 'auto', // Ajoute une barre de défilement verticale si nécessaire
  padding: '1rem',
});

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  const handleToggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <MainContainer>
      <Sidebar collapsed={collapsed} />
      <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        <Header collapsed={collapsed} handleToggleCollapse={handleToggleCollapse} />
        <MainContent collapsed={collapsed}>
          <ChildrenContainer>
            {children}
          </ChildrenContainer>
        </MainContent>
        <Footer />
      </Box>
    </MainContainer>
  );
};

export default MainLayout;
