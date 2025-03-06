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
import { IPTableContainer, SearchBox, SearchInput, ActionIcons } from "./SecurityIPStyles";

const mockData = [
  { id: 1, ip: "192.168.1.1", lastChecked: "2024-10-12", riskScore: 25, country: "France" },
  { id: 2, ip: "185.32.45.12", lastChecked: "2024-10-10", riskScore: 50, country: "USA" },
  { id: 3, ip: "85.31.238.94", lastChecked: "2024-10-05", riskScore: 90, country: "Germany" },
  { id: 4, ip: "102.85.45.22", lastChecked: "2024-09-30", riskScore: 10, country: "Canada" },
];

const IPTable = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const filteredData = mockData.filter((ip) =>
    ip.ip.toLowerCase().includes(search.toLowerCase())
  );

  const paginatedData = filteredData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <IPTableContainer>
      <Typography variant="h6" sx={{ mb: 2 }}>
        🌐 Adresses IP Analysées
      </Typography>

      {/* Barre de Recherche */}
      <SearchBox>
        <SearchInput
          placeholder="Rechercher une adresse IP..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <IconButton color="primary">
          <SearchIcon />
        </IconButton>
      </SearchBox>

      {/* Tableau des Adresses IP */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Adresse IP</TableCell>
              <TableCell align="center">Pays</TableCell>
              <TableCell align="center">Dernière Analyse</TableCell>
              <TableCell align="center">Score de Risque</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((ip) => (
              <TableRow key={ip.id}>
                <TableCell>{ip.ip}</TableCell>
                <TableCell align="center">{ip.country}</TableCell>
                <TableCell align="center">{ip.lastChecked}</TableCell>
                <TableCell align="center" style={{ color: ip.riskScore > 70 ? "red" : ip.riskScore > 30 ? "orange" : "green" }}>
                  {ip.riskScore}/100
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
    </IPTableContainer>
  );
};

export default IPTable;
