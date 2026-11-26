import GameSavingLoader from './GameSavingLoader';

(async () => {
  try {
    const saving = await GameSavingLoader.load();
    console.log(saving);
  } catch (error) {
    // Здесь обрабатываем и сбой чтения, и ошибку разбора данных.
    console.error('Не удалось загрузить сохранение:', error);
  }
})();
