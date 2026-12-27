import { randomBytes } from 'crypto';

// Функция для генерации случайных символов
export const entropyGeneration = () => {
    const entropyRandom = randomBytes(75000).toString("base64").slice(0, 100000);

    return entropyRandom;
}