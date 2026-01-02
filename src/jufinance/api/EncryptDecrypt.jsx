// import React, { useState, useEffect } from 'react';
// import { generateKey, encryptId, decryptId } from './CryptoUtils';

// const EncryptDecrypt = () => {
//     const [id, setId] = useState('');
//     const [encryptedData, setEncryptedData] = useState('');
//     const [iv, setIv] = useState('');
//     const [decryptedId, setDecryptedId] = useState('');
//     const [key, setKey] = useState(null);

//     // Generate encryption key once on component mount
//     useEffect(() => {
//         generateKey().then(setKey);
//     }, []);

//     // Automatically encrypt and decrypt whenever the ID changes
//     useEffect(() => {
//         if (!id) return;

//         const encryptDecrypt = async () => {
//             if (!key) {
//                 console.error("Encryption key not ready.");
//                 return;
//             }

//             try {
//                 // Encrypt the ID
//                 const result = await encryptId(id, key);
//                 setEncryptedData(result.encryptedData);
//                 setIv(result.iv);

//                 // Automatically decrypt after encryption
//                 const decrypted = await decryptId(result.encryptedData, result.iv, key);
//                 setDecryptedId(decrypted);
//             } catch (error) {
//                 console.error("Encryption/Decryption Error:", error);
//             } finally {
//             }
//         };

//         encryptDecrypt();
//     }, [id, key]);  // Re-run when `id` or `key` changes

//     return (
//         <div style={{ padding: '20px', maxWidth: '500px', margin: 'auto', fontFamily: 'Arial' }}>
//             <h2>Encrypt & Decrypt ID</h2>
            
//             {/* Input for ID */}
//             <input
//                 type="text"
//                 placeholder="Enter ID"
//                 value={id}
//                 onChange={(e) => setId(e.target.value)}
//                 style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
//             />

//             <div><strong>Encrypted Data:</strong> <p>{encryptedData || 'N/A'}</p></div>
//             <div><strong>IV:</strong> <p>{iv || 'N/A'}</p></div>
//             <div><strong>Decrypted ID:</strong> <p>{decryptedId || 'N/A'}</p></div>
//         </div>
//     );
// };

// export default EncryptDecrypt;
