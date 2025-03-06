import React, { useCallback } from "react";
import PropTypes from "prop-types";
import { TableRow, TableCell, IconButton, Tooltip } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";

const severityColors = {
  Élevé: "orange",
  Moyen: "blue",
  Critique: "red",
  Faible: "green",
};

const KnownThreatItem = ({ threat }) => {
  const handleViewDetails = useCallback(() => {
    alert(`Voir ${threat.name}`);
  }, [threat]);

  const handleReportThreat = useCallback(() => {
    alert(`Signaler ${threat.name}`);
  }, [threat]);

  return (
    <TableRow hover>
      <TableCell align="left">{threat.type}</TableCell>
      <TableCell align="left">{threat.name}</TableCell>
      <TableCell align="center" sx={{ color: severityColors[threat.severity], fontWeight: "bold" }}>
        {threat.severity}
      </TableCell>
      <TableCell align="center">{new Date(threat.dateDetected).toLocaleDateString()}</TableCell>
      <TableCell align="center">
        <Tooltip title="Voir les détails">
          <IconButton color="primary" onClick={handleViewDetails}>
            <VisibilityIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Signaler cette menace">
          <IconButton color="error" onClick={handleReportThreat}>
            <ReportProblemIcon />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
};

KnownThreatItem.propTypes = {
  threat: PropTypes.shape({
    type: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    severity: PropTypes.string.isRequired,
    dateDetected: PropTypes.string.isRequired,
  }).isRequired,
};

export default KnownThreatItem;
