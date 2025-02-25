import { styled } from '@mui/material/styles';
import { Drawer, Box } from '@mui/material';

// Styles pour le déclencheur (bouton de bascule du sidebar)
export const StyledTrigger = styled(Box)(({ theme }) => ({
  padding: '0 24px',
  fontSize: '18px',
  lineHeight: '64px',
  cursor: 'pointer',
  transition: 'color 0.3s',
  '&:hover': {
    color: theme.palette.primary.main, // Utilisation de la couleur primaire du thème
    transition: 'none', // Pas de transition au survol
  },
}));

// Styles pour le logo
export const StyledLogo = styled(Box)(({ theme }) => ({
  height: '32px',
  margin: '16px',
  backgroundColor: 'rgba(255, 255, 255, 0.3)',
  transition: 'none', // Pas de transition pour le logo
}));

// Styles pour le layout principal
export const StyledLayout = styled(Box)(({ theme }) => ({
  '.site-layout .site-layout-background': {
    backgroundColor: theme.palette.background.paper, // Utilisation de la couleur de fond du thème
    transition: 'none', // Pas de transition pour le fond du layout
  },
}));

// Styles pour le sidebar (Drawer)
export const StyledSider = styled(Drawer)(({ theme }) => ({
  backgroundColor: '#001529', // Couleur de fond du sidebar
  overflow: 'auto',
  height: '100vh',
  transition: 'none', // Pas de transition pour le sidebar
  '& .MuiDrawer-paper': {
    backgroundColor: '#001529', // Couleur de fond du papier du Drawer
    borderRight: 'none', // Suppression de la bordure droite
  },
}));

// Styles pour le contenu principal
export const StyledContent = styled(Box)(({ theme, disableTransition }) => ({
  margin: '24px 16px',
  padding: '24px',
  backgroundColor: theme.palette.background.default, // Utilisation de la couleur de fond par défaut du thème
  minHeight: '280px',
  transition: disableTransition ? 'none' : 'all 0.3s', // Transition conditionnelle
}));