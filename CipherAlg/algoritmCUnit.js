import { entropyGeneration } from './entropyGeneration';
import { generationKey } from './generationKey';

export const algoritmCUnit = (dataText) => {
    const entropy = entropyGeneration();
    const { key1, key2 } = generationKey();

    const entropyFirst = Math.floor(entropy.length / 2);
    const entropySecond = Math.ceil(entropy.length / 2);

    const chars = "3gA4O`vzW,BUb!S%9l<NP@Yj^.iE{#GIKyTwRdZm6&D~]5nhpFL'xV2sQ(X)+0_a?qMkf:8$->\C=tc[J;7H*r|e1u/o}";

    // вторая часть генерации ключей
    const arrayKey = [];
    const key210 = key2 * 10;
    const multipliers = String(key210).split("").map(Number);

    for (symbol of dataText) {
        arrayKey.push(key1 * multipliers[i % 3]);
    }

    // Шифрование данных
    let resultDataText = "";
    
    for (let i = 0; i < dataText.length; i++) {
        const symbol = dataText[i];

        const index = chars.indexOf(symbol);

        if(index === -1) {
            throw new Error("Invalid symbol");
        }

        const newIndex = (index + arrayKey[i]) % chars.length;
        
        resultDataText += chars[newIndex];
    }
}