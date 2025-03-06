import React, { useState, useEffect } from "react";
import KnownThreatsList from "./KnownThreatsList";

const mockThreats = [
  { id: 1, type: "Malware", name: "Trojan.Win32.Agent", severity: "Élevé", dateDetected: "2024-03-04" },
  { id: 2, type: "Phishing", name: "FakeBankingLogin", severity: "Moyen", dateDetected: "2024-03-03" },
  { id: 3, type: "Ransomware", name: "Locky", severity: "Critique", dateDetected: "2024-03-02" },
  { id: 4, type: "Exploit", name: "CVE-2023-XYZ", severity: "Faible", dateDetected: "2024-03-01" },
];

function fetchThreats() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockThreats), 500);
  });
}

function ThreatsApp() {
  const [threats, setThreats] = useState([]);

  useEffect(() => {
    fetchThreats().then(setThreats);
  }, []);

  return <KnownThreatsList threats={threats} />;
}

export default ThreatsApp;
