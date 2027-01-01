import crypto from "crypto";

// Дешифрование ключей
export const DKey = (privateKey, encryptedKeys) => {
    const decryptedKeys = crypto.privateDecrypt(
        {
            key: privateKey,
            padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
            oaepHash: "sha256"
        },
        Buffer.from(encryptedKeys, "base64")
    );
    
    const keys = JSON.parse(decryptedKeys.toString());
    
    console.log(keys.resKey1Key2);
}