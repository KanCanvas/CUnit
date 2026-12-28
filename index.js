import fs from 'fs';
import { algoritmDecip } from './DecipAlg/AlgoritmDecip.js';

const main = (key1, key2, key3, resultCipher, entropyLength) => {
    const resultDecipher = algoritmDecip(key1, key2, key3, resultCipher, entropyLength);
    return resultDecipher;
}

const { dataC } = JSON.parse(fs.readFileSync('./dataCD.json', 'utf8'));

const key1 = 75;
const key2 = 47.7;
const key3 = 23;
const entropyLength = 100000;

const result = main(key1, key2, key3, dataC, entropyLength);
console.log('Расшифровано:', result);

export default main;
