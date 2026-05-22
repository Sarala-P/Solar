import axios from 'axios';

const client = axios.create({
  baseURL: '/api/v1/location',
  timeout: 15000,
});

export async function searchLocations(query) {
  const { data } = await client.get('/search', { params: { q: query } });
  return data;
}

export async function reverseGeocode(lat, lon) {
  const { data } = await client.get('/reverse', { params: { lat, lon } });
  return data;
}

export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported in this browser'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => reject(new Error(err.message || 'Could not get your location')),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  });
}
