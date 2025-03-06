import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from "@mui/material";

const securityResults = [
  { provider: "BitDefender", result: "Phishing", color: "red" },
  { provider: "ESET", result: "Malware", color: "red" },
  { provider: "Kaspersky", result: "Clean", color: "green" },
  { provider: "Fortinet", result: "Phishing", color: "red" },
  { provider: "AlienVault", result: "Clean", color: "green" },
];

const SecurityTable = () => {
  return (
    <TableContainer component={Paper} sx={{ mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Fournisseur</TableCell>
            <TableCell>Résultat</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {securityResults.map((row, index) => (
            <TableRow key={index}>
              <TableCell>{row.provider}</TableCell>
              <TableCell sx={{ color: row.color }}>{row.result}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default SecurityTable;
