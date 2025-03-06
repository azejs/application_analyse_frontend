import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { demandeConnexion } from '../Auth/actions';
import { useNavigate, Link } from 'react-router-dom';
import {
  Grid,
  CssBaseline,
  Paper,
  Avatar,
  Typography,
  TextField,
  Button,
  Box,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { LoginContainer, ImageContainer, LoginFormContainer } from './LoginStyles';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const dispatch = useDispatch();
  const error = useSelector((state) => state.auth?.loginError ?? null); // ✅ Correction ici
  const isLoggedIn = useSelector((state) => state.auth?.isAuthenticated ?? false); // ✅ Correction ici
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(demandeConnexion(formData));
  };

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/dashboard');
    }
  }, [isLoggedIn, navigate]);

  return (
    <LoginContainer>
      <CssBaseline />
      <ImageContainer />
      <LoginFormContainer component={Paper} elevation={6}>
        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Connexion
        </Typography>
        {error && (
          <Typography variant="body2" color="error" align="center" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%', maxWidth: 400 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Adresse Email"
            name="email"
            autoComplete="email"
            autoFocus
            value={formData.email}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Mot de passe"
            type="password"
            id="password"
            autoComplete="current-password"
            value={formData.password}
            onChange={handleChange}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ mt: 3, mb: 2 }}
          >
            Se connecter
          </Button>
          <Grid container>
            {/* <Grid item>
              <Link to="/register" variant="body2">
                {"Pas de compte ? S'inscrire"}
              </Link>
            </Grid> */}
          </Grid>
        </Box>
      </LoginFormContainer>
    </LoginContainer>
  );
};

export default Login;
