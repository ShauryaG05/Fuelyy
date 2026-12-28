import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || '/api'}/vehicles`;

/** Must match the fuel types the server accepts. */
export const FUEL_TYPES = [
  { value: 'petrol', label: 'Petrol' },
  { value: 'diesel', label: 'Diesel' },
];

export const fuelLabel = (value) => FUEL_TYPES.find((type) => type.value === value)?.label ?? value;

export async function getVehicles() {
  const { data } = await axios.get(API_URL, { withCredentials: true });
  return data.vehicles;
}

export async function addVehicle(name, fuelType) {
  const { data } = await axios.post(API_URL, { name, fuelType }, { withCredentials: true });
  return data.vehicle;
}
