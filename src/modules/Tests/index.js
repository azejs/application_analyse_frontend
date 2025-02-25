import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  CircularProgress,
} from '@mui/material';
import {
  StyledContainer,
  StyledFormContainer,
  StyledReportContainer,
} from './VirusTotalAnalyzer.styles'; // Import des styles

const VirusTotalAnalyzer = () => {
  const [input, setInput] = useState('');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!input) {
      setError('Veuillez entrer un fichier, un domaine ou une URL.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Remplacez cette URL par l'endpoint de l'API VirusTotal
      const response = await axios.post('https://api.virustotal.com/v3/urls', {
        url: input,
      }, {
        headers: {
          'x-apikey': 'VOTRE_CLE_API_VIRUSTOTAL', // Remplacez par votre clé API
        },
      });

      setReport(response.data);
    } catch (err) {
      setError('Une erreur s\'est produite lors de l\'analyse.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledContainer>
      <Typography variant="h4" gutterBottom>
        Analyse VirusTotal
      </Typography>

      <StyledFormContainer elevation={3}>
        <TextField
          fullWidth
          label="Entrez un fichier, un domaine ou une URL"
          variant="outlined"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          sx={{ marginBottom: 2 }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : 'Analyser'}
        </Button>
        {error && (
          <Typography color="error" sx={{ marginTop: 2 }}>
            {error}
          </Typography>
        )}
      </StyledFormContainer>

      {report && (
        <StyledReportContainer elevation={3}>
          <Typography variant="h6" gutterBottom>
            Rapport d'analyse
          </Typography>
          <pre>{JSON.stringify(report, null, 2)}</pre>
        </StyledReportContainer>
      )}
    </StyledContainer>
  );
};

export default VirusTotalAnalyzer;