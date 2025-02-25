import { styled } from '@mui/system';

const SidebarContainer = styled('div')(({ collapsed }) => ({
  width: collapsed ? '60px' : '240px', // Ajustement de la largeur
  flexShrink: 0,
  transition: 'width 0.3s ease-in-out',
  backgroundColor: '#001529',
  color: '#ffffff',
  overflowX: 'hidden',
  '& .MuiDrawer-paper': {
    width: collapsed ? '60px' : '240px',
    backgroundColor: '#001529',
    color: '#ffffff',
    overflowX: 'hidden',
    transition: 'width 0.3s ease-in-out',
  },
  '& .MuiListItemButton-root': {
    color: '#ffffff',
    '&:hover': {
      backgroundColor: '#990000', // Rouge foncé au survol
      color: '#ffffff',
    },
    '&.Mui-selected': {
      backgroundColor: '#ff0000 !important', // Rouge lors de la sélection
      color: '#ffffff !important',
      '& .MuiListItemIcon-root': {
        color: '#ffffff !important',
      },
    },
  },
  '& .MuiListItemIcon-root': {
    color: '#ffffff !important', // Icônes blanches par défaut
  },
  // Cache les sous-menus quand la sidebar est fermée
  '& .MuiCollapse-root': {
    display: collapsed ? 'none' : 'block',
  },
}));

export default SidebarContainer;
