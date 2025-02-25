import React from 'react';
import { Box } from '@mui/material';

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#001529', // Même couleur que le Sidebar
        color: '#ffffff',
        padding: '16px',
        textAlign: 'center',
        minWidth:'100%',
        marginBottom: '-20px', // Pour le positionner en bas
        marginLeft: '-100%', // Pour le positionner en bas
        marginRight: '-100%', // Pour le positionner en bas
      }}
    >
      © 2025 application de Cyber Threat Intelligence
    </Box>
  );
};

export default Footer;