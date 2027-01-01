import fs from 'fs';
import {algoritmCUnit} from './CipherAlg/algoritmCUnit.js';
import { algoritmDecip } from './DecipAlg/AlgoritmDecip.js';
import { CKey } from './CDKey/CKey.js';
import { DKey } from './CDKey/DKey.js';

export const main = (dataText, cipherData, CipherKey, DecipherKey) => {
    if(dataText !== undefined) {
        class Cipher {
            constructor(dataText) {
                this.dataText = dataText;
            }
            Cipher() {
                return algoritmCUnit(this.dataText);
            }
        }
        
        const cipher = new Cipher(dataText);
        const resultCipher = cipher.Cipher();
    }
    if(cipherData !== undefined) {
        class Decipher {
            constructor(cipherData) {
                this.cipherData = cipherData;
            }
            Decipher() {
                return algoritmDecip(this.cipherData);
            }
        }
        const decipher = new Decipher(cipherData);
        const resultDecipher = decipher.Decipher();
        console.log(resultDecipher);
    }
    if(CipherKey !== undefined) {
        const resultCKey = CKey(CKey);
        console.log(resultCKey);
    }
    if(DecipherKey !== undefined) {
        const resultDKey = DKey(DKey);
        console.log(resultDKey);
    }
}
