import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Box, styled } from '@mui/material';
import logo from './../assets/images/log1.jpg';

// Styles personnalisés avec styled de Material UI
const LogoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#003366', // Couleur de fond
}));

const LogoWrapper = styled(Box)(({ theme }) => ({
  width: '350px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const LogoImage = styled('img')(({ theme, collapsed }) => ({
  width: collapsed ? '70px' : '150px',
  height: 'auto',
}));

function Logo({ collapsed }) {
  return (
    <LogoContainer>
      <Link to="/" style={{ display: 'contents' }}>
        <LogoWrapper>
          <LogoImage
            alt="Hotel"
            src={logo}
            collapsed={collapsed}
          />
        </LogoWrapper>
      </Link>
    </LogoContainer>
  );
}

// Validation des propriétés
Logo.propTypes = {
  collapsed: PropTypes.bool, // .isRequired
};

export default Logo;