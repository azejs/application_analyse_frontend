import { styled } from "@mui/system";
import { Box, TextField } from "@mui/material";

// Conteneur principal
export const SearchContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  width: "100%",
  backgroundColor: "#f5f5f5",
  padding: "10px",
  borderRadius: "50px",
  boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
});

// Icône circulaire
export const SearchIconWrapper = styled(Box)({
  width: "40px",
  height: "40px",
  backgroundColor: "#1976D2",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "50%",
  cursor: "pointer",
  transition: "0.3s",
  "&:hover": {
    backgroundColor: "#1565C0",
  },
});

// Champ de saisie
export const SearchInput = styled(TextField)({
  flexGrow: 1,
  backgroundColor: "#ffffff",
  borderRadius: "25px",
  "& .MuiOutlinedInput-root": {
    borderRadius: "25px",
    "& fieldset": {
      borderColor: "#d1d1d1",
    },
    "&:hover fieldset": {
      borderColor: "#a1a1a1",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#1976D2",
    },
  },
});

// Conteneur des tags
export const TagsContainer = styled(Box)({
  display: "flex",
  flexWrap: "wrap",
  gap: "5px",
  marginTop: "10px",
});
