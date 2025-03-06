import React, { useState, useEffect } from "react";
import { TextField, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination } from "@mui/material";
import ReportItem from "./ReportItem";
import { ReportContainer, SearchContainer, StyledTableHead } from "./ReportStyles";

const ReportList = ({ reports }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredReports, setFilteredReports] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    const filtered = reports.filter((report) =>
      report.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredReports(filtered);
  }, [searchTerm, reports]);

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <ReportContainer>
      <SearchContainer>
        <TextField
          label="Rechercher un rapport..."
          variant="outlined"
          fullWidth
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchContainer>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableHead>Type</StyledTableHead>
              <StyledTableHead>Nom</StyledTableHead>
              <StyledTableHead>Date</StyledTableHead>
              <StyledTableHead>Statut</StyledTableHead>
              <StyledTableHead>Actions</StyledTableHead>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredReports
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((report) => (
                <ReportItem key={report.id} report={report} />
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredReports.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </ReportContainer>
  );
};

export default ReportList;
