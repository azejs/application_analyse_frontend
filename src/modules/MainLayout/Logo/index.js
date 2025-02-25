import React from 'react';
import { Box } from '@mui/material';
import logoSmall from './../../../assets/images/log1.jpg';
import logoLarge from './../../../assets/images/log2.jpg';

const Logo = ({ collapsed }) => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 72, marginBottom: 4 }}>
      <img
        src={collapsed ? logoSmall : logoLarge}
        alt="Logo"
        style={{ width: collapsed ? '50px' : '120px', height: 'auto' }}
      />
    </Box>
  );
};

export default Logo;