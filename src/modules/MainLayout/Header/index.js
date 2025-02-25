import React from 'react';
import { Toolbar, IconButton, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AppBarStyled from './style.Header';
import TopbarUser from './../TopbarUser'; // Import du composant TopbarUser

const Header = ({ collapsed, handleToggleCollapse }) => {
  return (
    <AppBarStyled collapsed={collapsed}>
      <Toolbar>
        {/* Bouton de menu à gauche */}
        <IconButton
          color="inherit"
          edge="start"
          onClick={handleToggleCollapse}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        {/* Pousse tout le reste vers la droite */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Conteneur de TopbarUser à droite */}
        <Box sx={{ marginLeft: 'auto' }}>
          <TopbarUser />
        </Box>
      </Toolbar>
    </AppBarStyled>
  );
};

export default Header;
