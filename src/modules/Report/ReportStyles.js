import { styled } from "@mui/system";
import { Box, TableCell, TableHead } from "@mui/material";

export const ReportContainer = styled(Box)({
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const SearchContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  width: "100%",
  marginBottom: "10px",
});

export const StyledTableHead = styled(TableCell)({
  fontWeight: "bold",
  backgroundColor: "#f5f5f5",
});
