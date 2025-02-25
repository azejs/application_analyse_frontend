import { styled } from '@mui/system';
import faculteImage from './../../assets/images/53.jpg';
// Conteneur principal
export const LoginContainer = styled('div')({
  display: 'flex',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
});

// Conteneur pour l'image (3/4 de l'écran)
export const ImageContainer = styled('div')(({ theme }) => ({
  flex: 3,
  background: `url(${faculteImage}) no-repeat center center`,
  backgroundSize: 'cover',
  height: '100vh',
  [theme.breakpoints.down('md')]: {
    display: 'none', // Cache l'image sur les petits écrans
  },
}));

// Conteneur pour le formulaire (1/4 de l'écran)
export const LoginFormContainer = styled('div')(({ theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: theme.spacing(4),
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[4],
  height: '100vh',
}));