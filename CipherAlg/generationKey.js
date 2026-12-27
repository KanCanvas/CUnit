import { randomInt } from 'crypto';

export const generationKey = () => {
    
    const key1 = randomInt(10, 101);
    const key2 = randomInt(10, 1000) / 10;

    return { key1, key2 };
}