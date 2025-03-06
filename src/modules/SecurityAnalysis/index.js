import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  CircularProgress,
  TextField,
  IconButton,
  Modal,
  Tabs,
  Tab,
  Paper,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import PieChartComponent from "./PieChartComponent";
import SecurityTable from "./SecurityTable";
import { Container, DropZone, ModalBox } from "./Security.Styles";

const Dashboard = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [score, setScore] = useState(50);
  const [analysisType, setAnalysisType] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // Gestion de la recherche
  const handleSearch = () => {
    setAnalysisType("URL / IP / Domaine");
    setScore(Math.floor(Math.random() * 100)); // Génère un score aléatoire
  };

  // Gestion du glisser-déposer
  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      setUploadedFile(file);
      setOpenModal(true);
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setOpenModal(true);
    }
  };

  return (
    <Container onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
      {/* Cadre de glisser-déposer */}
      {isDragging && (
        <DropZone>
          <Typography variant="h6">Déposez votre fichier ici</Typography>
        </DropZone>
      )}

      {/* Barre de recherche + bouton d'importation */}
      <Box display="flex" alignItems="center" gap={2} sx={{ mb: 2 }}>
        <TextField
          fullWidth
          label="Entrez une URL, Adresse IP ou Domaine"
          variant="outlined"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <input type="file" accept=".pdf,.txt,.docx" style={{ display: "none" }} id="file-upload" onChange={handleFileUpload} />
        <label htmlFor="file-upload">
          <IconButton component="span" color="primary">
            <CloudUploadIcon fontSize="large" />
          </IconButton>
        </label>
      </Box>

      {/* Tableau de bord */}
      <Paper elevation={3} sx={{ padding: 3 }}>
        <Grid container spacing={3} alignItems="center">
          {/* Score avec CircularProgress */}
          <Grid item xs={12} md={4} sx={{ textAlign: "center" }}>
            <Typography variant="h5">Analyse de {analysisType || "..."}</Typography>
            <CircularProgress
              variant="determinate"
              value={score}
              size={100}
              thickness={6}
              color={score > 50 ? "error" : "success"}
            />
            <Typography variant="h6" color={score > 50 ? "red" : "green"}>
              Score : {score}/100
            </Typography>
            <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleSearch}>
              Réanalyser
            </Button>
          </Grid>

          {/* Informations sur l'analyse */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6">Informations</Typography>
            <Typography variant="body1"><b>Type :</b> {analysisType || "..."}</Typography>
            <Typography variant="body1"><b>Pays :</b> France</Typography>
            <Typography variant="body1"><b>Statut :</b> Actif</Typography>
            <Typography variant="body1"><b>Hébergeur :</b> Hostinger</Typography>
            <Typography variant="body1"><b>Adresse IP :</b> 85.31.238.94</Typography>
            <Typography variant="body1"><b>Réseau :</b> AS 47583</Typography>
          </Grid>

          {/* Graphique PieChart */}
          <Grid item xs={12} md={4}>
            <PieChartComponent score={score} />
          </Grid>
        </Grid>
      </Paper>

      {/* Tableau des Fournisseurs de Sécurité */}
      <SecurityTable />

      {/* Onglets */}
      <Tabs value={selectedTab} onChange={(event, newValue) => setSelectedTab(newValue)} sx={{ mt: 3 }}>
        <Tab label="Détection" />
        <Tab label="Détails" />
        <Tab label="Relations" />
        <Tab label="Behavior" />
        <Tab label="Communauté" />
      </Tabs>

      {/* Affichage des résultats selon l'onglet sélectionné */}
      {selectedTab === 0 && <SecurityTable />} 
      {selectedTab === 1 && (
        <Paper elevation={3} sx={{ padding: 3, mt: 2 }}>
          <Typography variant="h6">Détails Réseau</Typography>
          <Typography variant="body1"><b>Autonomous System Number :</b> 47583</Typography>
          <Typography variant="body1"><b>Fournisseur :</b> Hostinger</Typography>
          <Typography variant="body1"><b>Certificat SSL :</b> Let's Encrypt</Typography>
        </Paper>
      )}
      {selectedTab === 2 && (
        <Paper elevation={3} sx={{ padding: 3, mt: 2 }}>
          <Typography variant="h6">Relations</Typography>
          <Typography variant="body1"><b>Résolutions DNS :</b> 2024-10-12</Typography>
          <Typography variant="body1"><b>Domaines associés :</b> niedersachsenhaus.ma</Typography>
        </Paper>
      )}

      {/* Modal de confirmation d'importation */}
      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <ModalBox>
          <Typography variant="h6">📁 Confirmer l'importation</Typography>
          {uploadedFile && (
            <Box sx={{ p: 2, backgroundColor: "#f5f5f5", borderRadius: "8px", mb: 2 }}>
              <Typography variant="body1"><b>Nom :</b> {uploadedFile.name}</Typography>
              <Typography variant="body1"><b>Taille :</b> {(uploadedFile.size / 1024).toFixed(2)} KB</Typography>
              <Typography variant="body1"><b>Type :</b> {uploadedFile.type}</Typography>
            </Box>
          )}
        </ModalBox>
      </Modal>
    </Container>
  );
};

export default Dashboard;
