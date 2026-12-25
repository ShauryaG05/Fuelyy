import axios from 'axios';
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
