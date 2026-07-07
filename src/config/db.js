import mongoose from 'mongoose';

// Переменная для хранения текущего статуса подключения
let isConnected = false;

export const connectToDatabase = async () => {
  // Если подключение уже активно, используем его повторно
  if (isConnected) {
    return;
  }

  const dbUri = process.env.MONGODB_URI;
  if (!dbUri) {
    throw new Error('Переменная окружения MONGODB_URI не задана');
  }

  try {
    const db = await mongoose.connect(dbUri);
    // Проверяем статус: 1 означает 'connected'
    isConnected = db.connections[0].readyState === 1;
    console.log('Успешное подключение к MongoDB');
  } catch (error) {
    console.error('Ошибка при подключении к MongoDB:', error.message);
    throw error;
  }
};
