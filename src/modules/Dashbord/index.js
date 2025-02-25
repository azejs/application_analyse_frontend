import React from 'react';
import { Grid, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadialBarChart, RadialBar, LineChart, Line } from 'recharts';
import { StyledChartContainer } from './StaticChart.styles'; // Import des styles

// Données statiques pour les graphiques
const barData = [
  { name: 'Jan', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Feb', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Mar', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Apr', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'May', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Jun', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Jul', uv: 3490, pv: 4300, amt: 2100 },
];

const pieData = [
  { name: 'Group A', value: 400 },
  { name: 'Group B', value: 300 },
  { name: 'Group C', value: 300 },
  { name: 'Group D', value: 200 },
];

const radialData = [
  { name: 'A', uv: 31.47, pv: 2400, fill: '#8884d8' },
  { name: 'B', uv: 26.69, pv: 4567, fill: '#83a6ed' },
  { name: 'C', uv: 15.69, pv: 1398, fill: '#8dd1e1' },
  { name: 'D', uv: 8.22, pv: 9800, fill: '#82ca9d' },
  { name: 'E', uv: 8.63, pv: 3908, fill: '#a4de6c' },
  { name: 'F', uv: 2.63, pv: 4800, fill: '#d0ed57' },
  { name: 'G', uv: 6.67, pv: 4800, fill: '#ffc658' },
];

const lineData = [
  { name: 'Jan', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Feb', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Mar', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Apr', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'May', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Jun', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Jul', uv: 3490, pv: 4300, amt: 2100 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042']; // Couleurs pour le PieChart

const Chart = () => {
  return (
    <Grid container spacing={2}>
      {/* Bar Chart */}
      <Grid item xs={12} md={6}>
        <StyledChartContainer>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="pv" fill="#8884d8" />
              <Bar dataKey="uv" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </StyledChartContainer>
      </Grid>

      {/* Pie Chart */}
      <Grid item xs={12} md={6}>
        <StyledChartContainer>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </StyledChartContainer>
      </Grid>

      {/* Radial Bar Chart */}
      <Grid item xs={12} md={6}>
        <StyledChartContainer>
          <ResponsiveContainer width="100%" height={300}>
            <RadialBarChart innerRadius="10%" outerRadius="80%" data={radialData}>
              <RadialBar minAngle={15} background clockWise dataKey="uv" />
              <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
              <Tooltip />
            </RadialBarChart>
          </ResponsiveContainer>
        </StyledChartContainer>
      </Grid>

      {/* Line Chart */}
      <Grid item xs={12} md={6}>
        <StyledChartContainer>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="pv" stroke="#8884d8" />
              <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </StyledChartContainer>
      </Grid>
    </Grid>
  );
};

export default Chart;