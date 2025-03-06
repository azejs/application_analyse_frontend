import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Pagination,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DeleteIcon from "@mui/icons-material/Delete";
import ReplayIcon from "@mui/icons-material/Replay";
import { DomainTableContainer, SearchBox, SearchInput, ActionIcons } from "./DomainListStyles";

const mockData = [
  { id: 1, name: "example.com", lastChecked: "2024-10-12", riskScore: 25 },
  { id: 2, name: "test-domain.net", lastChecked: "2024-10-10", riskScore: 50 },
  { id: 3, name: "malicious.org", lastChecked: "2024-10-05", riskScore: 90 },
  { id: 4, name: "secure-site.xyz", lastChecked: "2024-09-30", riskScore: 10 },
];

const DomainsTable = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const filteredData = mockData.filter((domain) =>
    domain.name.toLowerCase().includes(search.toLowerCase())
  );

  const paginatedData = filteredData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <DomainTableContainer>
      <Typography variant="h6" sx={{ mb: 2 }}>
        🌍 Domaines Analysés
      </Typography>

      {/* Barre de Recherche */}
      <SearchBox>
        <SearchInput
          placeholder="Rechercher un domaine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <IconButton color="primary">
          <SearchIcon />
        </IconButton>
      </SearchBox>

      {/* Tableau des domaines */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nom du Domaine</TableCell>
              <TableCell align="center">Dernière Analyse</TableCell>
              <TableCell align="center">Score de Risque</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((domain) => (
              <TableRow key={domain.id}>
                <TableCell>{domain.name}</TableCell>
                <TableCell align="center">{domain.lastChecked}</TableCell>
                <TableCell align="center" style={{ color: domain.riskScore > 70 ? "red" : domain.riskScore > 30 ? "orange" : "green" }}>
                  {domain.riskScore}/100
                </TableCell>
                <TableCell align="center">
                  <ActionIcons>
                    <IconButton color="primary">
                      <ReplayIcon />
                    </IconButton>
                    <IconButton color="error">
                      <DeleteIcon />
                    </IconButton>
                  </ActionIcons>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" sx={{ mt: 2 }}>
        <Pagination count={Math.ceil(filteredData.length / itemsPerPage)} page={page} onChange={(e, value) => setPage(value)} color="primary" />
      </Box>
    </DomainTableContainer>
  );
};

export default DomainsTable;
