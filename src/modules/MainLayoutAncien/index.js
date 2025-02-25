import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import { AppBar, Toolbar, IconButton, Drawer, Box, Button } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Sidebar from './Sidebar';
import logo from './../../assets/images/log1.jpg';
import { logout } from './../Auth/actions';

const drawerWidth = 250;

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [showLogoutButton, setShowLogoutButton] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  const handleToggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const toggleLogoutButton = () => {
    setShowLogoutButton(!showLogoutButton);
  };

  const handleClickOutside = (event) => {
    if (profileRef.current && !profileRef.current.contains(event.target)) {
      setShowLogoutButton(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Barre latérale (Drawer) */}
      <Drawer
        variant="permanent"
        sx={{
          width: collapsed ? 0 : drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: collapsed ? 0 : drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#001529',
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 72, marginBottom: 4 }}>
          <img src={logo} alt="Logo" style={{ width: '120px', height: 'auto' }} />
        </Box>
        <Sidebar />
      </Drawer>

      {/* Contenu principal */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          marginLeft: collapsed ? 0 : `${drawerWidth}px`,
          transition: 'margin-left 0.3s',
          backgroundColor: '#f0f2f5',
          minHeight: '100vh',
          padding: '20px',
          marginTop: '64px', // Pour pousser le contenu sous l'en-tête
        }}
      >
        {/* En-tête (AppBar) */}
        <AppBar
          position="fixed"
          sx={{
            width: `calc(100% - ${collapsed ? 0 : drawerWidth}px)`,
            marginLeft: collapsed ? 0 : `${drawerWidth}px`,
            transition: 'width 0.3s, margin-left 0.3s',
            backgroundColor: '#E3E9F1',
            color: '#001529',
            zIndex: (theme) => theme.zIndex.drawer + 1,
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleToggleCollapse}
              sx={{ mr: 2 }}
            >
              {collapsed ? <MenuIcon /> : <ChevronLeftIcon />}
            </IconButton>
            <Box sx={{ flexGrow: 1, textAlign: 'center', fontSize: '14px', fontWeight: 'bold' }}>
              Plateforme de test et validation de code en intelligence artificielle
            </Box>
            <Box ref={profileRef} sx={{ position: 'relative' }}>
              <IconButton color="inherit" onClick={toggleLogoutButton}>
                <AccountCircle sx={{ fontSize: 40 }} />
              </IconButton>
              {showLogoutButton && (
                <Button
                  variant="contained"
                  onClick={handleLogout}
                  sx={{
                    position: 'absolute',
                    top: '50px',
                    right: 0,
                    zIndex: 1002,
                  }}
                >
                  Se déconnecter
                </Button>
              )}
            </Box>
          </Toolbar>
        </AppBar>

        {/* Contenu des enfants */}
        {children}
      </Box>
    </Box>
  );
};

export default MainLayout;