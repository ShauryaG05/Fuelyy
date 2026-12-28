const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function requestAuth(path, payload) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error?.message || `Request failed with status ${response.status}`);
  }

  return data;
}

export const authApi = {
  signup(name, username, email, password, vehicle, fuelType, odometer_reading) {
    return requestAuth('/auth/signup', {
      name,
      username,
      email,
      password,
      vehicle,
      fuelType,
      odometer_reading:
        odometer_reading === '' || odometer_reading === undefined
          ? undefined
          : Number(odometer_reading),
    });
  },

  login(email, password) {
    return requestAuth('/auth/login', { email, password });
  },
};

export const { login, signup } = authApi;
