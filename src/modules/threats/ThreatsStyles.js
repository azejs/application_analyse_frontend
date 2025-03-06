import { styled } from "@mui/system";
import { Box, TableCell } from "@mui/material";

// Conteneur principal
export const ThreatsContainer = styled(Box)({
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

// Style des en-têtes de tableau
export const StyledTableCell = styled(TableCell)({
  fontWeight: "bold",
  backgroundColor: "#3f51b5",
  color: "#fff",
  padding: "10px",
  textAlign: "center",
  "&:first-of-type": {
    borderTopLeftRadius: "10px",
  },
  "&:last-of-type": {
    borderTopRightRadius: "10px",
  },
});

// Style des lignes du tableau
export const StyledTableRow = styled(Box)({
  "&:nth-of-type(even)": {
    backgroundColor: "#f9f9f9",
  },
  "&:hover": {
    backgroundColor: "#e3f2fd",
  },
});
