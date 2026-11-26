import GameSavingLoader from './GameSavingLoader';

(async () => {
  try {
    const saving = await GameSavingLoader.load();
    console.log(saving);
  } catch (error) {
    // Сюда попадают ошибки чтения и разбора JSON.
    console.error('Не удалось загрузить сохранение:', error);
  }
})();
