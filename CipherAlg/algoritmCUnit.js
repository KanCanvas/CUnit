import { entropyGeneration } from './entropyGeneration.js';
import { generationKey } from './generationKey.js';
import fs from "fs";

export const algoritmCUnit = (dataText) => {
    const entropy = entropyGeneration();
    const { key1, key2 } = generationKey();
    console.log("key1:", key1);
    console.log("key2:", key2);

    const entropyFirst = Math.floor(entropy.length / 2);

    const chars = "3gA4O`vzW,BUb!S%9l<NP@Yj^.iE{#GIKyTwRdZm6&D~]5nhpFL'xV2sQ(X)+0_a?qMkf:8$->\\C=tc[J;7H*r|e1u/o}";

    console.log("Длина:", chars.length);
    console.log("Уникальных:", new Set(chars).size);

    // вторая часть генерации ключей
    const arrayKey = [];
    const key210 = Math.round(key2 * 10);
    const multipliers = String(key210).split("").map(Number);

    for (let i = 0; i < dataText.length; i++) {
        arrayKey.push(key1 * multipliers[i % multipliers.length]);
    }

    // Шифрование данных
    let resultDataText = "";

    for (let i = 0; i < dataText.length; i++) {
        const symbol = dataText[i];

        const index = chars.indexOf(symbol);

        if (index === -1) {
            throw new Error("Invalid symbol");
        }

        const newIndex = (index + arrayKey[i]) % chars.length;

        resultDataText += chars[newIndex];
    }

    const key3 = resultDataText.length;
    console.log("key3:", key3);
    console.log("entropyLength:", entropy.length);

    let resultEntropyFirstDataText = "";

    for (let i = 0; i < entropyFirst; i++) {
        resultEntropyFirstDataText += entropy[i];

        if ((i + 1) % 10 === 0 && resultDataText.length > 0) {
            resultEntropyFirstDataText += resultDataText[0];
            resultDataText = resultDataText.slice(1);
        }
    }

    resultEntropyFirstDataText += resultDataText;

    for (let j = entropyFirst; j < entropy.length; j++) {
        resultEntropyFirstDataText += entropy[j];
    }

    const ResKey2Key3 = key2.toFixed(1).replace(".", ",") + key3;

    // Шифрования ключей
    const keys = {
        key1: key1,
        key2key3: ResKey2Key3,
    }

    // Запись в файл
    const data = JSON.parse(fs.readFileSync("./dataCD.json", "utf8"));

    data.dataC = resultEntropyFirstDataText;
    data.key1 = key1;
    data.key2 = key2;
    data.resKey1Key2 = ResKey2Key3;

    fs.writeFileSync("./dataCD.json", JSON.stringify(data, null, 4), "utf8");

    console.log(resultEntropyFirstDataText);
    return resultEntropyFirstDataText;
}