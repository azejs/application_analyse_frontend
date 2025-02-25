import React from 'react';
import { Button, Menu, MenuItem, Avatar } from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle';
import useTopbarStyles from './style.Topbar';

const TopbarUser = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const classes = useTopbarStyles();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <Button
        aria-controls="user-menu"
        aria-haspopup="true"
        onClick={handleClick}
        className={classes.button}
        sx={{ marginLeft: '16px' }} // Ajoutez une marge à gauche ici
      >
        {/* Utilisez un Avatar pour l'icône de l'utilisateur */}
        <Avatar sx={{ width: 40, height: 40 }}>
          <AccountCircle sx={{ fontSize: 40 }} />
        </Avatar>
      </Button>
      <Menu
        id="user-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
        // Positionnez le modal en dessous de l'icône
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        // Ajoutez une flèche pointant vers l'icône
        PaperProps={{
          style: {
            marginTop: '10px', // Espace entre l'icône et le modal
            borderRadius: '8px', // Bords arrondis
            boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)', // Ombre légère
          },
        }}
      >
        <MenuItem onClick={handleClose}>Profil</MenuItem>
        <MenuItem onClick={handleClose}>Éditer le mot de passe</MenuItem>
        <MenuItem onClick={handleClose}>Se déconnecter</MenuItem>
      </Menu>
    </div>
  );
};

export default TopbarUser;