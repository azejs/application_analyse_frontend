import React, { useEffect, useState } from 'react';
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import AssessmentIcon from '@mui/icons-material/Assessment';
import BugReportIcon from '@mui/icons-material/BugReport';

const Sidebar = () => {
  const location = useLocation();
  const [selectedKey, setSelectedKey] = useState('/');

  useEffect(() => {
    setSelectedKey(location.pathname);
  }, [location]);

  const menuItems = [
    {
      key: '/home/dashboard',
      icon: <DashboardIcon />,
      text: 'Accueil',
    },
    {
      key: '/home/tests',
      icon: <AssessmentIcon />,
      text: 'Tests de Performance',
    },
  ];

  return (
    <StyledList>
      {menuItems.map((item) => (
        <ListItem key={item.key} disablePadding>
          <ListItemButton
            component={Link}
            to={item.key}
            selected={selectedKey === item.key}
            sx={{
              '&.Mui-selected': {
                backgroundColor: '#1890ff',
                color: '#ffffff',
              },
              '&:hover': {
                backgroundColor: '#1890ff',
                color: '#ffffff',
              },
            }}
          >
            <ListItemIcon sx={{ color: 'inherit' }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        </ListItem>
      ))}
    </StyledList>
  );
};

const StyledList = styled(List)(({ theme }) => ({
  backgroundColor: '#001529',
  color: '#ffffff',
  height: '100%',
  paddingTop: theme.spacing(2),
}));

export default Sidebar;