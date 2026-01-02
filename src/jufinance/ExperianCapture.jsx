// import React, { useState } from 'react';
// import axios from 'axios';

// function ExperianCapture() {
//   const [imageUrl, setImageUrl] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleCapture = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get('http://localhost:8080/api/proxy/experian-screenshot');
//       setImageUrl(res.data); // Set S3 URL returned from backend
//     } catch (err) {
//       alert('Failed to capture screenshot: ' + err.message);
//     }
//     setLoading(false);
//   };

//   return (
//     <div style={{ padding: '20px', fontFamily: 'Arial' }}>
//       <h2>Experian Screenshot Uploader</h2>
//       <button onClick={handleCapture} disabled={loading}>
//         {loading ? 'Capturing...' : 'Capture Screenshot from Backend'}
//       </button>

//       {imageUrl && (
//         <div style={{ marginTop: '20px' }}>
//           <h4>Uploaded Screenshot:</h4>
//           <a href={imageUrl} target="_blank" rel="noopener noreferrer">{imageUrl}</a>
//           <div>
//             <img src={imageUrl} alt="Uploaded Screenshot" style={{ width: '80%', marginTop: '10px', border: '1px solid #ccc' }} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ExperianCapture;
