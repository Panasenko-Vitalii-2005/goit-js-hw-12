// Test
import axios from 'axios';

const API_KEY = '56785609-45ae74415ec3f635a6edb5777'; // Вставь свой API-ключ
const BASE_URL = 'https://pixabay.com/api/';

export function getImagesByQuery(query) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  };

  return axios.get(BASE_URL, { params }).then(response => response.data);
}
