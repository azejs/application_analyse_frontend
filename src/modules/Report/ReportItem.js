import React from "react";
import { TableRow, TableCell, IconButton } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";

const ReportItem = ({ report }) => {
  return (
    <TableRow hover>
      <TableCell>{report.type}</TableCell>
      <TableCell>{report.name}</TableCell>
      <TableCell>{new Date(report.date).toLocaleDateString()}</TableCell>
      <TableCell>{report.status}</TableCell>
      <TableCell>
        <IconButton color="primary" onClick={() => alert(`Voir ${report.name}`)}>
          <VisibilityIcon />
        </IconButton>
        <IconButton color="secondary" onClick={() => alert(`Télécharger ${report.name}`)}>
          <DownloadIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export default ReportItem;
