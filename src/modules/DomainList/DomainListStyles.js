import { styled } from "@mui/system";
import { Box, TextField } from "@mui/material";

export const DomainTableContainer = styled(Box)({
  padding: "20px",
  borderRadius: "8px",
  backgroundColor: "#ffffff",
  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
});

export const SearchBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "20px",
  backgroundColor: "#f5f5f5",
  borderRadius: "8px",
  padding: "8px 12px",
  boxShadow: "inset 0 2px 5px rgba(0, 0, 0, 0.1)",
});

export const SearchInput = styled(TextField)({
  flex: 1,
  "& input": {
    padding: "8px",
  },
});

export const ActionIcons = styled(Box)({
  display: "flex",
  justifyContent: "center",
  gap: "10px",
});
