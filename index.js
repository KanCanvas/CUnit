import { algoritmCUnit } from './CipherAlg/algoritmCUnit.js';

const main = (dataText) => {
    const resultCipher = algoritmCUnit(dataText);
    return resultCipher;
}

export default main;