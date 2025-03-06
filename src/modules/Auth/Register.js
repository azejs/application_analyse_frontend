import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { demandeInscription } from '../Auth/actions';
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

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'user',
  });

  const dispatch = useDispatch();
  const error = useSelector((state) => state.login.registerError);
  const isRegistered = useSelector((state) => state.login.isRegistered);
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
    dispatch(demandeInscription(formData));
  };

  useEffect(() => {
    if (isRegistered) {
      navigate('/login');
    }
  }, [isRegistered, navigate]);

  return (
    <LoginContainer>
      <CssBaseline />
      <ImageContainer />
      <LoginFormContainer component={Paper} elevation={6}>
        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Inscription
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
            id="firstName"
            label="Prénom"
            name="firstName"
            autoComplete="given-name"
            autoFocus
            value={formData.firstName}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="lastName"
            label="Nom"
            name="lastName"
            autoComplete="family-name"
            value={formData.lastName}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Adresse Email"
            name="email"
            autoComplete="email"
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
            autoComplete="new-password"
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
            S'inscrire
          </Button>
          <Grid container>
            <Grid item>
              <Link to="/login" variant="body2">
                {"Déjà un compte ? Se connecter"}
              </Link>
            </Grid>
          </Grid>
        </Box>
      </LoginFormContainer>
    </LoginContainer>
  );
};

export default Register;