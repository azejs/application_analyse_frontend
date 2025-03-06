import styled from '@emotion/styled';

// Conteneur pour le graphique
export const StyledChartContainer = styled.div`
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin: 16px;
  transition: box-shadow 0.3s ease-in-out;
  flex-grow: 1; // Pour remplir l'espace disponible
  display: flex;
  flex-direction: column;

  &:hover {
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
  }

  .recharts-cartesian-grid line {
    stroke: #e0e0e0;
  }

  .recharts-tooltip {
    background-color: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 8px;
  }

  .recharts-legend-wrapper {
    padding-top: 16px;
  }
`;