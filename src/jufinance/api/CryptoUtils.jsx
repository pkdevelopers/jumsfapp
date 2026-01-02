// // Function to generate a unique 64-character hash
// export const generateUnique64Hash = async (id) => {
//     if (!id) return '';

//     const randomString = Math.random().toString(36).substring(2, 15);
//     const timestamp = Date.now().toString();
//     const combinedString = id + randomString + timestamp;

//     const encoder = new TextEncoder();
//     const data = encoder.encode(combinedString);
//     const hashBuffer = await crypto.subtle.digest("SHA-256", data);

//     const hashArray = Array.from(new Uint8Array(hashBuffer));
//     const hashHex = hashArray.map(byte => byte.toString(16).padStart(2, "0")).join("");

//     return hashHex.slice(0, 64); // Return first 64 characters
// };

// // AES Encryption Configuration
// const algorithm = {
//     name: "AES-GCM",
//     length: 256
// };

// // Generate a random encryption key
// export const generateKey = async () => {
//     return await crypto.subtle.generateKey(algorithm, true, ["encrypt", "decrypt"]);
// };

// // Convert text to an ArrayBuffer
// const encodeText = (text) => new TextEncoder().encode(text);

// // Convert ArrayBuffer to Base64
// const arrayBufferToBase64 = (buffer) => {
//     return btoa(String.fromCharCode(...new Uint8Array(buffer)));
// };

// // Convert Base64 to ArrayBuffer
// const base64ToArrayBuffer = (base64) => {
//     return new Uint8Array(atob(base64).split("").map(char => char.charCodeAt(0)));
// };

// // Encrypt ID
// export const encryptId = async (id, key) => {
//     if (!id) return '';

//     const iv = crypto.getRandomValues(new Uint8Array(12)); // Initialization Vector
//     const encoded = encodeText(id);

//     const encryptedBuffer = await crypto.subtle.encrypt(
//         { name: "AES-GCM", iv },
//         key,
//         encoded
//     );

//     return {
//         encryptedData: arrayBufferToBase64(encryptedBuffer),
//         iv: arrayBufferToBase64(iv) // Store IV for decryption
//     };
// };

// // Decrypt ID
// export const decryptId = async (encryptedData, iv, key) => {
//     const encryptedBuffer = base64ToArrayBuffer(encryptedData);
//     const ivBuffer = base64ToArrayBuffer(iv);

//     const decryptedBuffer = await crypto.subtle.decrypt(
//         { name: "AES-GCM", iv: ivBuffer },
//         key,
//         encryptedBuffer
//     );

//     return new TextDecoder().decode(decryptedBuffer);
// };
