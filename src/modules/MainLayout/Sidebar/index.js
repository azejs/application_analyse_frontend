import React, { useEffect, useState } from 'react';
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText, Drawer, Collapse } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import SidebarContainer from './style.Sidebar'; // Style du Sidebar
import Logo from './../Logo';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ReportIcon from '@mui/icons-material/Report';
import SecurityIcon from '@mui/icons-material/Security';
import ToolsIcon from '@mui/icons-material/Build';
import AdminIcon from '@mui/icons-material/AdminPanelSettings';
import SettingsIcon from '@mui/icons-material/Settings';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const Sidebar = ({ collapsed, handleToggleCollapse }) => {
  const location = useLocation();
  const [selectedKey, setSelectedKey] = useState('/');
  const [openSubMenus, setOpenSubMenus] = useState({});

  useEffect(() => {
    setSelectedKey(location.pathname);
  }, [location]);

  // Réinitialiser les sous-menus lorsque collapsed change
  useEffect(() => {
    if (collapsed) {
      setOpenSubMenus({});
    }
  }, [collapsed]);

  const menuItems = [
    { key: '/dashboard', icon: <DashboardIcon />, text: 'Tableau de Bord' },
    {
      key: '/analyse',
      icon: <AssessmentIcon />,
      text: 'Analyse',
      subMenu: [
        { key: '/analyse/fichiers', text: 'Fichiers' },
        { key: '/analyse/hachages', text: 'Hachages' },
        { key: '/analyse/domaines', text: 'Domaines' },
        { key: '/analyse/ips', text: 'Adresses IP' },
      ],
    },
    { key: '/rapports', icon: <ReportIcon />, text: 'Rapports' },
    {
      key: '/base-de-connaissances',
      icon: <SecurityIcon />,
      text: 'Base de Connaissances',
      subMenu: [
        { key: '/base-de-connaissances/menaces-connues', text: 'Menaces Connues' },
        { key: '/base-de-connaissances/flux-de-menaces', text: 'Flux de Menaces' },
        { key: '/base-de-connaissances/signatures', text: 'Signatures' },
      ],
    },
    {
      key: '/outils',
      icon: <ToolsIcon />,
      text: 'Outils',
      subMenu: [
        { key: '/outils/sandbox', text: 'Sandbox' },
        { key: '/outils/analyse-statique', text: 'Analyse Statique' },
        { key: '/outils/analyse-dynamique', text: 'Analyse Dynamique' },
      ],
    },
    {
      key: '/administration',
      icon: <AdminIcon />,
      text: 'Administration',
      subMenu: [
        { key: '/administration/utilisateurs', text: 'Gestion des Utilisateurs' },
        { key: '/administration/logs', text: 'Logs d\'Activité' },
        { key: '/administration/configuration', text: 'Configuration' },
      ],
    },
    { key: '/parametres', icon: <SettingsIcon />, text: 'Paramètres' },
  ];

  const handleToggleSubMenu = (key) => {
    setOpenSubMenus((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  return (
    <SidebarContainer collapsed={collapsed}>
      <Drawer variant="permanent">
        <Logo collapsed={collapsed} />
        <List>
          {menuItems.map((item) => (
            <div key={item.key}>
              <ListItem disablePadding>
                <ListItemButton
                  component={item.subMenu ? 'div' : Link}
                  to={item.subMenu ? undefined : item.key}
                  selected={selectedKey === item.key}
                  onClick={item.subMenu ? () => handleToggleSubMenu(item.key) : undefined}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  {!collapsed && <ListItemText primary={item.text} />}
                  {item.subMenu && (
                    <ExpandMoreIcon
                      style={{
                        transform: openSubMenus[item.key] ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s',
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>

              {item.subMenu && (
                <Collapse in={openSubMenus[item.key] && !collapsed} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.subMenu.map((subItem) => (
                      <ListItem key={subItem.key} disablePadding>
                        <ListItemButton component={Link} to={subItem.key} selected={selectedKey === subItem.key}>
                          <ListItemText primary={subItem.text} />
                        </ListItemButton>
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
              )}
            </div>
          ))}
        </List>
      </Drawer>
    </SidebarContainer>
  );
};

export default Sidebar;
