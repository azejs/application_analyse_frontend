import React from "react";
import { Box, TextField, Chip, InputAdornment, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { SearchContainer, SearchInput, SearchIconWrapper, TagsContainer } from "./AdvancedSearchBarStyles";

const AdvancedSearchBar = ({ 
  searchQuery, 
  setSearchQuery, 
  availableTags = [], 
  selectedTags = [], 
  setSelectedTags 
}) => {

  const addTag = (tag) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const removeTag = (tag) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  return (
    <Box>
      {/* Conteneur principal de la recherche */}
      <SearchContainer>
        {/* Icône circulaire de recherche */}
        <SearchIconWrapper>
          <IconButton>
            <SearchIcon sx={{ color: "white" }} />
          </IconButton>
        </SearchIconWrapper>

        {/* Champ de recherche */}
        <SearchInput
          variant="outlined"
          size="small"
          placeholder="Rechercher..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            sx: { paddingLeft: "15px" },
          }}
        />
      </SearchContainer>

      {/* Liste des tags sélectionnés */}
      <TagsContainer>
        {selectedTags.map((tag) => (
          <Chip key={tag} label={tag} onDelete={() => removeTag(tag)} color="primary" sx={{ margin: "5px" }} />
        ))}
      </TagsContainer>

      {/* Liste des tags disponibles */}
      <TagsContainer>
        {availableTags.map((tag) => (
          <Chip key={tag} label={tag} onClick={() => addTag(tag)} variant="outlined" sx={{ margin: "5px", cursor: "pointer" }} />
        ))}
      </TagsContainer>
    </Box>
  );
};

export default AdvancedSearchBar;
