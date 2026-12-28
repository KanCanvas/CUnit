import fs from "fs";


export const algoritmDecip = (key1, key2, resultCipher, entropyLength) => {
    const chars = "3gA4O`vzW,BUb!S%9l<NP@Yj^.iE{#GIKyTwRdZm6&D~]5nhpFL'xV2sQ(X)+0_a?qMkf:8$->\\C=tc[J;7H*r|e1u/o}";

    console.log("Длина:", chars.length);
    console.log("Уникальных:", new Set(chars).size);

    // вторая часть генерации ключей
    const arrayKey = [];
    const key210 = Math.round(key2 * 10);
    const multipliers = String(key210).split("").map(Number);

    const encryptedLength = resultCipher.length - entropyLength;

    for (let i = 0; i < encryptedLength; i++) {
        arrayKey.push(key1 * multipliers[i % multipliers.length]);
    }

    // Дешифрования данных
    const entropyFirst = Math.floor(entropyLength / 2);
    const entropySecond = Math.ceil(entropyLength / 2);

    let resultDataText = resultCipher;

    // Удаляем вторую половину энтропии с конца
    resultDataText = resultDataText.slice(0, -entropySecond);

    let extractedDataText = "";

    const insertedCount = Math.floor(entropyFirst / 10);

    for (let i = 0; i < entropyFirst + insertedCount; i++) {
        if ((i + 1) % 11 === 0) {
            extractedDataText += resultDataText[i];
        }
    }

    let decryptedDataText = "";

    const mixedLength = entropyFirst + insertedCount;
    const encryptedDataText = extractedDataText + resultDataText.slice(mixedLength);

    for (let i = 0; i < encryptedDataText.length; i++) {
        const symbol = encryptedDataText[i];

        const index = chars.indexOf(symbol);

        if (index === -1) {
            throw new Error("Invalid symbol");
        }

        const shift = arrayKey[i] % chars.length;
        const oldIndex = (index - shift + chars.length) % chars.length;

        decryptedDataText += chars[oldIndex];
    }

    console.log("Ожидаемая длина:", encryptedLength);
    console.log("Восстановленная длина:", encryptedDataText.length);

    const data = JSON.parse(fs.readFileSync("./dataCD.json", "utf8"));

    data.dataD = decryptedDataText;

    fs.writeFileSync("./dataCD.json", JSON.stringify(data, null, 4), "utf8");

    return decryptedDataText;

}