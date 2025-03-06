import * as React from 'react';
import { PieChart, pieArcLabelClasses } from '@mui/x-charts/PieChart';

const PieChartComponent = ({ score }) => {
  const data = [
    { label: "Sécurité", value: score },
    { label: "Popularité", value: 100 - score },
    { label: "Menaces", value: score < 50 ? 80 : 20 },
    { label: "Fiabilité", value: score > 70 ? 90 : 40 },
    { label: "Protection", value: score > 50 ? 70 : 30 },
  ];

  return (
    <PieChart
      series={[
        {
          data,
          arcLabel: (item) => `${item.value}%`,
          arcLabelMinAngle: 15,
          arcLabelRadius: '60%',
        },
      ]}
      sx={{
        [`& .${pieArcLabelClasses.root}`]: {
          fontWeight: 'bold',
        },
      }}
      width={400}
      height={300}
    />
  );
};

export default PieChartComponent;
