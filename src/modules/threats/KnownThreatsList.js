import React, { useState, useMemo } from "react";
import { Table, TableBody, TableContainer, Paper, TablePagination, TableHead, TableRow } from "@mui/material";
import KnownThreatItem from "./KnownThreatItem";
import { ThreatsContainer, StyledTableCell } from "./ThreatsStyles";
import AdvancedSearchBar from "./../../components/search"; 

const KnownThreatsList = ({ threats }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  
  const availableTags = ["Malware", "Phishing", "Ransomware", "Exploit"];

  const filteredThreats = useMemo(() => {
    let filtered = threats.filter((threat) =>
      threat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    if (selectedTags.length > 0) {
      filtered = filtered.filter((threat) => selectedTags.includes(threat.type));
    }

    return filtered;
  }, [searchQuery, threats, selectedTags]);

  return (
    <ThreatsContainer>
      {/* Barre de recherche avancée */}
      <AdvancedSearchBar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        availableTags={availableTags} 
        selectedTags={selectedTags} 
        setSelectedTags={setSelectedTags} 
      />

      <TableContainer component={Paper} sx={{ borderRadius: "10px", overflow: "hidden", boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)" }}>
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableCell align="left">Type</StyledTableCell>
              <StyledTableCell align="left">Nom</StyledTableCell>
              <StyledTableCell align="center">Gravité</StyledTableCell>
              <StyledTableCell align="center">Date Détection</StyledTableCell>
              <StyledTableCell align="center">Actions</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredThreats.length > 0 ? (
              filteredThreats.map((threat) => (
                <KnownThreatItem key={threat.id} threat={threat} />
              ))
            ) : (
              <TableRow>
                <StyledTableCell colSpan={5} align="center">
                  Aucun résultat trouvé.
                </StyledTableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredThreats.length}
        page={0}
        rowsPerPage={5}
        onPageChange={() => {}}
        onRowsPerPageChange={() => {}}
      />
    </ThreatsContainer>
  );
};

export default KnownThreatsList;
