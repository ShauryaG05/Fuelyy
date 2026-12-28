import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || '/api'}/vehicles`;

export async function getVehicles() {
  const { data } = await axios.get(API_URL, { withCredentials: true });
  return data.vehicles;
}

export async function addVehicle(name) {
  const { data } = await axios.post(API_URL, { name }, { withCredentials: true });
  return data.vehicle;
}
