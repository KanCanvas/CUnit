import crypto from "crypto";

// Шифрование ключей
export const CKey = (publicKey) => {

    const data = JSON.parse(fs.readFileSync("./dataCD.json", "utf8"));

    const encryptedKeys = crypto.publicEncrypt(
        {
            key: publicKey,
            padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
            oaepHash: "sha256"
        },
        Buffer.from(data.resKey1Key2)
    );
    console.log(encryptedKeys.toString("base64"))  
}
