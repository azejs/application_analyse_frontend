import { makeStyles } from '@mui/styles';

const useTopbarStyles = makeStyles((theme) => ({
  button: {
    color: '#001529',
    padding: '8px',
    marginLeft:'20px',
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.04)', // Effet de survol léger
    },
  },
  menu: {
    marginTop: '10px', // Espace entre l'icône et le modal
    
    borderRadius: '8px', // Bords arrondis
    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)', // Ombre légère
  },
}));

export default useTopbarStyles;