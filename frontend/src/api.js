const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export async function fetchMenu() {
  // Later: real backend call
  return [
    { id: 1, name: "Dosa", price: 40 },
    { id: 2, name: "Tea", price: 10 },
    { id: 3, name: "Biriyani", price: 80 },
  ];
}
