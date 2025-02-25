import React from "react";
import { Provider } from "react-redux";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import HashRouter from './router';
import store from "./modules/store";
import './GlobalStyles.css';

// Créez un thème Material UI personnalisé
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Couleur principale
    },
    secondary: {
      main: '#dc004e', // Couleur secondaire
    },
  },
  
});

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline /> {/* Réinitialise les styles CSS */}
        <HashRouter />
      </ThemeProvider>
    </Provider>
  );
}

export default App;