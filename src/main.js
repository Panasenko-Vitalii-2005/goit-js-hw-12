import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';
const searchForm = document.querySelector('.form');
searchForm.addEventListener('submit', event => {
  event.preventDefault();

  // Получаем введенную строку и убираем лишние пробелы по краям
  const query = event.target.elements['search-text'].value.trim();

  // 1. Проверка на пустой ввод
  if (!query) {
    iziToast.warning({
      title: 'Caution',
      message: 'Please enter a search query!',
      position: 'topRight',
    });
    return;
  }

  // Очищаем галерею перед новым запросом
  clearGallery();

  // Показываем лоадер
  showLoader();

  // Выполняем запрос к API и обрабатываем результаты
  getImagesByQuery(query)
    .then(data => {
      if (data.hits.length === 0) {
        iziToast.error({
          title: 'Error',
          message: 'No images found!',
          position: 'topRight',
        });
      } else {
        // Отрисовываем изображения
        createGallery(data.hits);
      }
    })
    .catch(error => {
      console.error('Error fetching images:', error);
      iziToast.error({
        title: 'Error',
        message: 'Failed to fetch images!',
        position: 'topRight',
      });
    })
    .finally(() => {
      // Скрываем лоадер
      hideLoader();
      searchForm.reset(); // Очищаем форму поиска после выполнения запроса
    });
});
