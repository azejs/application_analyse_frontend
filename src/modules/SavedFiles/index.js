import React, { useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
  TablePagination,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ReplayIcon from "@mui/icons-material/Replay";
import FolderIcon from "@mui/icons-material/Folder";
import AdvancedSearchBar from "./../../components/search"; // 🔥 Intégration de la recherche avancée
import { TableWrapper, StyledTableRow, ActionButtons } from "./SavedFiles.style";

const SavedFilesTable = () => {
  const [files, setFiles] = useState([
    { id: 1, name: "rapport_analytique.pdf", size: "1.2 MB", date: "2024-10-12", score: 25, type: "PDF" },
    { id: 2, name: "projet_final.docx", size: "800 KB", date: "2024-10-10", score: 50, type: "DOCX" },
    { id: 3, name: "setup.exe", size: "2.5 MB", date: "2024-10-05", score: 90, type: "EXE" },
    { id: 4, name: "données_sensibles.txt", size: "350 KB", date: "2024-09-30", score: 10, type: "TXT" },
    { id: 5, name: "confidential_data.pdf", size: "2.8 MB", date: "2024-10-01", score: 45, type: "PDF" },
    { id: 6, name: "threat_report.docx", size: "900 KB", date: "2024-09-28", score: 60, type: "DOCX" },
    { id: 7, name: "malware_test.exe", size: "3.1 MB", date: "2024-09-20", score: 95, type: "EXE" },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const availableTags = ["PDF", "DOCX", "EXE", "TXT"]; // Critères de recherche

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (selectedTags.length === 0 || selectedTags.includes(file.type))
  );

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TableWrapper>
      <Typography variant="h6" sx={{ mb: 2 }}>📂 Fichiers Analysés</Typography>

      {/* Barre de recherche avancée */}
      <AdvancedSearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        availableTags={availableTags}
        selectedTags={selectedTags}
        setSelectedTags={setSelectedTags}
      />

      {/* Tableau des fichiers analysés */}
      <TableContainer component={Paper} sx={{ borderRadius: "10px", overflow: "hidden", boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="left">📁 Nom du Fichier</TableCell>
              <TableCell align="center">📏 Taille</TableCell>
              <TableCell align="center">📅 Date d'Analyse</TableCell>
              <TableCell align="center">⚠ Score de Menace</TableCell>
              <TableCell align="center">🔧 Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredFiles.length > 0 ? (
              filteredFiles.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((file) => (
                <StyledTableRow key={file.id}>
                  <TableCell>
                    <FolderIcon sx={{ mr: 1, color: "#1976D2" }} />
                    {file.name}
                  </TableCell>
                  <TableCell align="center">{file.size}</TableCell>
                  <TableCell align="center">{file.date}</TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: file.score > 75 ? "red" : file.score > 30 ? "orange" : "green" }}
                  >
                    {file.score}/100
                  </TableCell>
                  <TableCell align="center">
                    <ActionButtons>
                      <IconButton color="primary" onClick={() => alert(`Réanalyse du fichier ${file.name}`)}>
                        <ReplayIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => setFiles(files.filter((f) => f.id !== file.id))}>
                        <DeleteIcon />
                      </IconButton>
                    </ActionButtons>
                  </TableCell>
                </StyledTableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center">Aucun fichier trouvé.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={2}>
        <TablePagination
          component="div"
          count={filteredFiles.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Lignes par page"
          rowsPerPageOptions={[5, 10, 15]}
        />
      </Box>
    </TableWrapper>
  );
};

export default SavedFilesTable;
