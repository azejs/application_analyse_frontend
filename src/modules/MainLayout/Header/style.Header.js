import styled from '@emotion/styled';
import { AppBar } from '@mui/material';

const AppBarStyled = styled(AppBar)(({ theme, collapsed }) => ({
  width: `calc(100% - ${collapsed ? 60 : 240}px)`,
  transition: 'width 0.3s ease-in-out, margin-left 0.3s ease-in-out',
  backgroundColor: '#E3E9F1',
  color: '#001529',
  zIndex: theme.zIndex.drawer + 1,
  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)', // Ajout d'une ombre légère
}));

export default AppBarStyled;
