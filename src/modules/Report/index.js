import React, { useState, useEffect } from "react";
import ReportList from "./ReportList";

const mockReports = [
  { id: 1, type: "Fichier", name: "test1.pdf", date: "2024-03-04", status: "Analyse en cours" },
  { id: 2, type: "Domaine", name: "example.com", date: "2024-03-03", status: "Sécurisé" },
  { id: 3, type: "Adresse IP", name: "192.168.1.1", date: "2024-03-02", status: "Menace détectée" },
  { id: 4, type: "URL", name: "http://malicious.com", date: "2024-03-01", status: "Bloqué" },
];

function App() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    // Simulation du chargement immédiat
    setReports(mockReports);
  }, []);

  return <ReportList reports={reports} />;
}

export default App;
