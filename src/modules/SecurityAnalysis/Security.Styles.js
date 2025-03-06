import { styled } from '@mui/system';
import { Box, Button } from "@mui/material";

// Conteneur principal
export const Container = styled(Box)({
  padding: "20px",
  backgroundColor: "#f5f5f5",
  borderRadius: "10px",
  boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
  position: "relative",
});

// Zone de glisser-déposer (DropZone)
export const DropZone = styled(Box)({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.2)",
  border: "2px dashed #fff",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "#fff",
  fontSize: "20px",
  fontWeight: "bold",
  borderRadius: "10px",
  zIndex: 10,
});

// Style du ModalBox pour importer un fichier
export const ModalBox = styled(Box)({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  backgroundColor: "#fff",
  borderRadius: "8px",
  padding: "20px",
  boxShadow: "0px 2px 10px rgba(0,0,0,0.3)",
});

// Style des boutons de sélection
export const SelectionButton = styled(Button)(({ selected }) => ({
  marginRight: "10px",
  backgroundColor: selected ? "#1976D2" : "#E0E0E0",
  color: selected ? "#fff" : "#000",
  "&:hover": {
    backgroundColor: selected ? "#115293" : "#D6D6D6",
  }
}));
