const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const xpOptions = [
  { value: 10, label: "Quick" },
  { value: 25, label: "Standard" },
  { value: 50, label: "Solid" },
  { value: 100, label: "Epic" },
];

export { API_BASE_URL, xpOptions };
