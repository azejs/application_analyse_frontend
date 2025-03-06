import { styled } from "@mui/system";
import { Box, TableRow, IconButton } from "@mui/material";

// Conteneur du tableau avec une meilleure mise en page
export const TableWrapper = styled(Box)({
  width: "100%",
  marginTop: "20px",
  padding: "20px",
  backgroundColor: "#ffffff",
  borderRadius: "10px",
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
});

// Lignes du tableau améliorées
export const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#f9f9f9",
  },
  "&:hover": {
    backgroundColor: "#e3f2fd",
  },
}));

// Conteneur des boutons d'action
export const ActionButtons = styled(Box)({
  display: "flex",
  gap: "10px",
  justifyContent: "center",
});

// Icône de recherche stylisée
export const SearchIconButton = styled(IconButton)({
  backgroundColor: "#1976D2",
  color: "white",
  "&:hover": {
    backgroundColor: "#1565C0",
  },
  padding: "8px",
  borderRadius: "50%",
  transition: "0.3s",
});
