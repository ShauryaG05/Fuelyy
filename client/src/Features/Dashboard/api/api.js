import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || '/api'}/user`;

async function AddRecordAPI(
  user_id,
  fueling_Amount,
  quantiy,
  odometer,
  old_range,
  new_range,
  density
) {
  const res = await axios.post(
    `${API_URL}/addRecord`,
    {
      user_id,
      fueling_Amount,
      quantiy,
      odometer,
      old_range,
      new_range,
      density,
    },
    {
      withCredentials: true,
    }
  );
  return res.data;
}


/** Dashboard key figures for the logged-in user (identified by the login cookie). */
export async function getProfileKey() {
  const { data } = await axios.get(`${API_URL}/profileKey`, { withCredentials: true });
  return data.data;
}
