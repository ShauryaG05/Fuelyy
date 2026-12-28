import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || '/api'}/history`;

/** All fueling records of the logged-in user, newest first. */
export async function getRefuelHistory() {
  const { data } = await axios.get(API_URL, { withCredentials: true });
  return data.records;
}

/** Latest mileage, calculated by the server: `{ mileage, unit, message }`. */
export async function getMileage(vehicleId) {
  const { data } = await axios.get(`${API_URL}/mileage`, {
    params: { vehicleId },
    withCredentials: true,
  });
  return data;
}
