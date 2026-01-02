// utils/encryptionUtils.js
import CryptoJS from 'crypto-js';

const secretKey = 'JuMicroSolutionFoundation'; // Use the same key for consistency

export const encryptData = (data) => {
    return CryptoJS.AES.encrypt(data, secretKey).toString();
};

export const decryptData = (encryptedData) => {
    try {
        const bytes = CryptoJS.AES.decrypt(encryptedData, secretKey);
        return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
        console.error("Error decrypting data:", error);
        return null;
    }
};

export const generateRandomUrl = () => {
    const randomStr = Math.random().toString(36).substring(2, 65);
    return encryptData(randomStr);
};
