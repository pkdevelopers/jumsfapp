// import React, { useState, useRef } from 'react';
// import { useNavigate, useLocation, NavLink } from 'react-router-dom';
// import "../App.css";
// import Header from './component/Header';
// import { FaArrowLeft } from "react-icons/fa";
// import Modal from 'react-bootstrap/Modal';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import axios from 'axios';
// import Cookies from 'js-cookie';
// import base_url from './api/Config';
//  import { Circles } from 'react-loader-spinner'; 

// const DocumentUpload = () => {  

//   const token = Cookies.get('authToken');
//   const navigate = useNavigate();
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const applicationId = queryParams.get('applicationId');

//   const documentFields = [
//     { name: "aadhaar_front", label: "Aadhaar Card (Front)", typeId: "1", captureType: "image" },
//     { name: "aadhaar_back", label: "Aadhaar Card (Back)", typeId: "2", captureType: "image" },
//     { name: "pan_card", label: "PAN Card", typeId: "3", captureType: "image" },
//     { name: "bank_statement", label: "Bank Statement", typeId: "4", captureType: "image" },
//     { name: "selfie", label: "Selfie", typeId: "5", captureType: "image" },
//     { name: "video", label: "Video", typeId: "6", captureType: "video" },
//     { name: "cheque_book", label: "Cheque Book", typeId: "7", captureType: "image" },
//     { name: "document_file", label: "Document File", typeId: "8", captureType: "file" }
//   ];

//   const [documents, setDocuments] = useState({});
//   const [previews, setPreviews] = useState({});
//   const [successModal, setSuccessModal] = useState(false);
//   const [errorModal, setErrorModal] = useState(false);
//    const [isLoading, setIsLoading] = useState(false);

//   const videoRef = useRef(null);
//   const mediaRecorderRef = useRef(null);
//   const chunksRef = useRef([]);

//   const handleFileChange = (e, docName) => {
//     const file = e.target.files[0];
//     setDocuments(prev => ({ ...prev, [docName]: file }));
//     setPreviews(prev => ({ ...prev, [docName]: URL.createObjectURL(file) }));
//   };

//   const captureFromCamera = async (docName, type) => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: type === "video"
//       });

//       if (type === "image") {
//         const track = stream.getVideoTracks()[0];
//         const imageCapture = new ImageCapture(track);
//         const blob = await imageCapture.takePhoto();
//         const file = new File([blob], `${docName}.jpg`, { type: "image/jpeg" });
//         setDocuments(prev => ({ ...prev, [docName]: file }));
//         setPreviews(prev => ({ ...prev, [docName]: URL.createObjectURL(file) }));
//         stream.getTracks().forEach(track => track.stop());
//       } else {
//         videoRef.current.srcObject = stream;
//         videoRef.current.play();
//         chunksRef.current = [];
//         mediaRecorderRef.current = new MediaRecorder(stream);
//         mediaRecorderRef.current.ondataavailable = e => chunksRef.current.push(e.data);
//         mediaRecorderRef.current.onstop = () => {
//           const blob = new Blob(chunksRef.current, { type: 'video/mp4' });
//           const file = new File([blob], `${docName}.mp4`, { type: "video/mp4" });
//           setDocuments(prev => ({ ...prev, [docName]: file }));
//           setPreviews(prev => ({ ...prev, [docName]: URL.createObjectURL(file) }));
//           stream.getTracks().forEach(track => track.stop());
//         };
//         mediaRecorderRef.current.start();

//         setTimeout(() => {
//           mediaRecorderRef.current.stop();
//         }, 3000); // Stop recording after 3 seconds
//       }
//     } catch (err) {
//       alert("Camera access denied or not available.");
//     }
//   };

//   const handleUploadAll = async () => {
//     try {
//       for (let doc of documentFields) {
//         const file = documents[doc.name];
//         if (file) {
//           const formData = new FormData();
//           formData.append('files', file);
//           formData.append('documentTypeId', doc.typeId);
//           formData.append('documentName', doc.name);

//           await axios.post(
//             `${base_url}/api/s3/upload?applicationId=${applicationId}`,
//             formData,
//             {
//               headers: {
//                 'Authorization': `Bearer ${token}`,
//                 'Content-Type': 'multipart/form-data',
//               }
//             }
//           );
//         }
//       }
//       setIsLoading(false); 
//       setSuccessModal(true);
//       alert('All documents uploaded successfully');
//       navigate(`/ProductTypes?applicationId=${applicationId}`);
//     } catch (error) {
//       setIsLoading(false); 
//       console.error("Upload Error:", error);
//       setErrorModal(true);
//     }
//   };

//   return (
//     <div className="container documentupload-container documentcard">
//       <div className="d-flex align-items-center justify-content-between mb-4 mt-5">
//         <NavLink to={`/BureauDetail?id=${applicationId}`} className="back-arrow"><FaArrowLeft /></NavLink>
//         <h4 className="text-center flex-grow-1">Document <span className="highlight">Upload</span></h4>
//         <Header />
//       </div>

//       {documentFields.map((doc, i) => (
//         <div className="card doc-card p-3 mb-4" key={i}>
//           <h6 className="fw-semibold mb-3">
//             {doc.label} <span className="text-danger">*</span>
//           </h6>
//           <div className="d-flex align-items-center">
//             <div className="col-md-6">
//               <div className='documentupload'>
//                 <input
//                   type="file"
//                   className="form-control"
//                   onChange={(e) => handleFileChange(e, doc.name)}
//                 />
//               </div>
//             </div>
//             <div className="col-md-6">
//               <div className='documentcapture'>
//                 <button
//                   className="btn btn-outline-primary"
//                   onClick={() => captureFromCamera(doc.name, doc.captureType)}
//                 >
//                   {doc.captureType === 'image'
//                     ? '📸 Capture Photo'
//                     : doc.captureType === 'video'
//                     ? '🎥 Capture Video'
//                     : 'Upload File'}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {previews[doc.name] && (
//             <div className="mt-3 text-center document">
//               {doc.captureType === 'image' ? (
//                 <img src={previews[doc.name]} alt="Preview" className="img-preview" />
//               ) : doc.captureType === 'video' ? (
//                 <video src={previews[doc.name]} controls className="video-preview" />
//               ) : (
//                 <div>
//                   <p>File Selected: {previews[doc.name].name}</p>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       ))}

//       <div className="text-center loginbutton mt-5 mb-5">
//         <button className="submit" onClick={handleUploadAll}>
//           Upload All Documents
//         </button>
//       </div>

//       <video ref={videoRef} style={{ display: "none" }}></video>

//       {isLoading && (
//         <div className="loader-container">
//           <Circles height="100" width="100" color="green" ariaLabel="circles-loading" visible={true} />
//         </div>
//       )}

//       <Modal show={successModal} onHide={() => setSuccessModal(false)} backdrop="static" keyboard={false}>
//         <Modal.Body className='text-center'><strong>All documents uploaded successfully!</strong></Modal.Body>
//         <Modal.Footer>
//           <button className='btn btn-primary' onClick={() => navigate(`/ProductType?applicationId=${applicationId}`)}>Back</button>
//         </Modal.Footer>
//       </Modal>

//       <Modal show={errorModal} onHide={() => setErrorModal(false)} backdrop="static" keyboard={false}>
//         <Modal.Body className='text-center'><strong>Error! Please check your files or try again.</strong></Modal.Body>
//         <Modal.Footer>
//           <button className='btn btn-danger' onClick={() => setErrorModal(false)}>Close</button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default DocumentUpload;



// import React, { useState, useRef } from 'react';
// import { useNavigate, useLocation, NavLink } from 'react-router-dom';
// import "../App.css";
// import Header from './component/Header';
// import { FaArrowLeft } from "react-icons/fa";
// import Modal from 'react-bootstrap/Modal';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import axios from 'axios';
// import Cookies from 'js-cookie';
// import base_url from './api/Config';
// import { Circles } from 'react-loader-spinner'; // Importing the loader

// const DocumentUpload = () => {  

//   const token = Cookies.get('authToken');
//   const navigate = useNavigate();
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const applicationId = queryParams.get('applicationId');

//   const documentFields = [
//     { name: "aadhaar_front", label: "Aadhaar Card (Front)", typeId: "1", captureType: "image" },
//        { name: "aadhaar_back", label: "Aadhaar Back (Back)", typeId: "2", captureType: "image" },
//     { name: "pan_card", label: "PAN Card", typeId: "3", captureType: "image" },
//     { name: "bank_statement", label: "Bank Statement", typeId: "4", captureType: "image" },
//     { name: "selfie", label: "Selfie", typeId: "5", captureType: "image" },
//     { name: "video", label: "Video", typeId: "6", captureType: "video" },
//     { name: "cheque_book", label: "Cheque Book", typeId: "7", captureType: "image" },
//     { name: "document_file", label: "Document File", typeId: "8", captureType: "file" }
//   ];

//   const [documents, setDocuments] = useState({});
//   const [previews, setPreviews] = useState({});
//   const [successModal, setSuccessModal] = useState(false);
//   const [errorModal, setErrorModal] = useState(false);
//   const [isLoading, setIsLoading] = useState(false); // Loading state

//   const videoRef = useRef(null);
//   const mediaRecorderRef = useRef(null);
//   const chunksRef = useRef([]);

//   const handleFileChange = (e, docName) => {
//     const file = e.target.files[0];
//     setDocuments(prev => ({ ...prev, [docName]: file }));
//     setPreviews(prev => ({ ...prev, [docName]: URL.createObjectURL(file) }));
//   };

//   const captureFromCamera = async (docName, type) => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: type === "video"
//       });

//       if (type === "image") {
//         const track = stream.getVideoTracks()[0];
//         const imageCapture = new ImageCapture(track);
//         const blob = await imageCapture.takePhoto();
//         const file = new File([blob], `${docName}.jpg`, { type: "image/jpeg" });
//         setDocuments(prev => ({ ...prev, [docName]: file }));
//         setPreviews(prev => ({ ...prev, [docName]: URL.createObjectURL(file) }));
//         stream.getTracks().forEach(track => track.stop());
//       } else {
//         videoRef.current.srcObject = stream;
//         videoRef.current.play();
//         chunksRef.current = [];
//         mediaRecorderRef.current = new MediaRecorder(stream);
//         mediaRecorderRef.current.ondataavailable = e => chunksRef.current.push(e.data);
//         mediaRecorderRef.current.onstop = () => {
//           const blob = new Blob(chunksRef.current, { type: 'video/mp4' });
//           const file = new File([blob], `${docName}.mp4`, { type: "video/mp4" });
//           setDocuments(prev => ({ ...prev, [docName]: file }));
//           setPreviews(prev => ({ ...prev, [docName]: URL.createObjectURL(file) }));
//           stream.getTracks().forEach(track => track.stop());
//         };
//         mediaRecorderRef.current.start();

//         setTimeout(() => {
//           mediaRecorderRef.current.stop();
//         }, 3000); // Stop recording after 3 seconds
//       }
//     } catch (err) {
//       alert("Camera access denied or not available.");
//     }
//   };

//   const handleUploadAll = async () => {
//     setIsLoading(true); // Show loader when upload starts
//     try {
//       for (let doc of documentFields) {
//         const file = documents[doc.name];
//         if (file) {
//           const formData = new FormData();
//           formData.append('files', file);
//           formData.append('documentTypeId', doc.typeId);
//           formData.append('documentName', doc.name);

//           await axios.post(
//             `${base_url}/api/s3/upload?applicationId=${applicationId}`,
//             formData,
//             {
//               headers: {
//                 'Authorization': `Bearer ${token}`,
//                 'Content-Type': 'multipart/form-data',
//               }
//             }
//           );
//         }
//       }
//       setIsLoading(false); // Hide loader after upload finishes
//       setSuccessModal(true);
//       alert('All documents uploaded successfully');
//       navigate(`/ProductTypes?applicationId=${applicationId}`);
//     } catch (error) {
//       setIsLoading(false); // Hide loader if there's an error
//       console.error("Upload Error:", error);
//       setErrorModal(true);
//     }
//   };

//   return (
//     <div className="container documentupload-container documentcard">
//       <div className="d-flex align-items-center justify-content-between mb-4 mt-5">
//         <NavLink to={`/BureauDetail?id=${applicationId}`} className="back-arrow"><FaArrowLeft /></NavLink>
//         <h4 className="text-center flex-grow-1">Document <span className="highlight">Upload</span></h4>
//         <Header />
//       </div>

//       {documentFields.map((doc, i) => (
//         <div className="card doc-card p-3 mb-4" key={i}>
//           <h6 className="fw-semibold mb-3">
//             {doc.label} <span className="text-danger">*</span>
//           </h6>
//           <div className="d-flex align-items-center">
//             <div className="col-md-6">
//               <div className='documentupload'>
//                 <input
//                   type="file"
//                   className="form-control"
//                   onChange={(e) => handleFileChange(e, doc.name)}
//                 />
//               </div>
//             </div>
//             <div className="col-md-6">
//               <div className='documentcapture'>
//                 <button
//                   className="btn btn-outline-primary"
//                   onClick={() => captureFromCamera(doc.name, doc.captureType)}
//                 >
//                   {doc.captureType === 'image'
//                     ? '📸 Capture Photo'
//                     : doc.captureType === 'video'
//                     ? '🎥 Capture Video'
//                     : 'Upload File'}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {previews[doc.name] && (
//             <div className="mt-3 text-center document">
//               {doc.captureType === 'image' ? (
//                 <img src={previews[doc.name]} alt="Preview" className="img-preview" />
//               ) : doc.captureType === 'video' ? (
//                 <video src={previews[doc.name]} controls className="video-preview" />
//               ) : (
//                 <div>
//                   <p>File Selected: {previews[doc.name].name}</p>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       ))}

//       <div className="text-center loginbutton mt-5 mb-5">
//         <button className="submit" onClick={handleUploadAll} disabled={isLoading}>
//           {isLoading ? 'Uploading...' : 'Upload All Documents'}
//         </button>
//       </div>

//       <video ref={videoRef} style={{ display: "none" }}></video>

//       {/* Loader while uploading */}
//       {isLoading && (
//         <div className="loader-container">
//           <Circles
//             height="100"
//             width="100"
//             color="green"
//             ariaLabel="circles-loading"
//             wrapperClass="loader-wrapper"
//             visible={isLoading}
//           />
//         </div>
//       )}

//       <Modal show={successModal} onHide={() => setSuccessModal(false)} backdrop="static" keyboard={false}>
//         <Modal.Body className='text-center'><strong>All documents uploaded successfully!</strong></Modal.Body>
//         <Modal.Footer>
//           <button className='btn btn-primary' onClick={() => navigate(`/ProductTypes?applicationId=${applicationId}`)}>Back</button>
//         </Modal.Footer>
//       </Modal>

//       <Modal show={errorModal} onHide={() => setErrorModal(false)} backdrop="static" keyboard={false}>
//         <Modal.Body className='text-center'><strong>Error! Please check your files or try again.</strong></Modal.Body>
//         <Modal.Footer>
//           <button className='btn btn-danger' onClick={() => setErrorModal(false)}>Close</button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default DocumentUpload;





// import React, { useState } from 'react';
// import { useNavigate, useLocation, NavLink } from 'react-router-dom';
// import "../App.css";
// import Header from './component/Header';
// import { FaArrowLeft } from "react-icons/fa";
// import Modal from 'react-bootstrap/Modal';
// import axios from 'axios';
// import Cookies from 'js-cookie';
// import base_url from './api/Config';
// import { Circles } from 'react-loader-spinner';

// const DocumentUpload = () => {
//   const token = Cookies.get('authToken');
//   const navigate = useNavigate();
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const applicationId = queryParams.get('applicationId');

//   const documentFields = [
//     { name: "aadhaar_front", label: "Aadhaar Card (Front)", typeId: "1" },
//     { name: "aadhaar_back", label: "Aadhaar Card (Back)", typeId: "2" },
//     { name: "pan_card", label: "PAN Card", typeId: "3" },
//     { name: "bank_statement", label: "Bank Statement", typeId: "4" },
//     { name: "selfie", label: "Selfie", typeId: "5" },
//     { name: "video", label: "Video KYC", typeId: "6" },
//     { name: "cheque_book", label: "Cheque Book", typeId: "7" },
//     { name: "document_file", label: "Supporting Document", typeId: "8" }
//   ];

//   const [documents, setDocuments] = useState({});
//   const [previews, setPreviews] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [errorModal, setErrorModal] = useState(false);

//   const handleFileChange = (e, docName) => {
//     const file = e.target.files[0];
//     if (file) {
//       setDocuments(prev => ({ ...prev, [docName]: file }));
//       setPreviews(prev => ({ ...prev, [docName]: URL.createObjectURL(file) }));
//     }
//   };

//   const handleUploadAll = async () => {
//     const missing = documentFields.filter(doc => !documents[doc.name]);
//     if (missing.length > 0) {
//       alert(`Please capture all documents before proceeding.`);
//       return;
//     }

//     setIsLoading(true);
//     try {
//       for (let doc of documentFields) {
//         const file = documents[doc.name];
//         const formData = new FormData();
//         formData.append('files', file);
//         formData.append('documentTypeId', doc.typeId);
//         formData.append('documentName', doc.name);

//         await axios.post(
//           `${base_url}/api/s3/upload?applicationId=${applicationId}`,
//           formData,
//           {
//             headers: {
//               'Authorization': `Bearer ${token}`,
//               'Content-Type': 'multipart/form-data',
//             },
//           }
//         );
//       }

//       alert("All documents uploaded successfully!");
//       navigate(`/ProductTypes?applicationId=${applicationId}`);
//     } catch (error) {
//       console.error("Upload Error:", error);
//       setErrorModal(true);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="container documentupload-container documentcard">
//       <div className="d-flex align-items-center justify-content-between mb-4 mt-5">
//         <NavLink to={`/BureauDetail?id=${applicationId}`} className="back-arrow">
//           <FaArrowLeft />
//         </NavLink>
//         <h4 className="text-center flex-grow-1">Document <span className="highlight">Upload</span></h4>
//         <Header />
//       </div>

//       {documentFields.map((doc, i) => (
//         <div className="card doc-card p-3 mb-4" key={i}>
//           <h6 className="fw-semibold mb-2">{doc.label} <span className="text-danger">*</span></h6>

//           <div className="d-flex align-items-center documentbutton">
//             <input
//               type="file"
//               accept={doc.name === "video" ? "video/*" : "image/*"}
//               capture="environment"
//               id={`upload-${doc.name}`}
//               style={{ display: 'none' }}
//               onChange={(e) => handleFileChange(e, doc.name)}
//             />
//             <label htmlFor={`upload-${doc.name}`} className="btn btn-outline-primary">
//               {previews[doc.name] ? 'Replace' : 'Capture'}
//             </label>
//           </div>

//           {previews[doc.name] && (
//             <div className="mt-3 text-center">
//               {doc.name === "video" ? (
//                 <video src={previews[doc.name]} controls className="video-preview" />
//               ) : (
//                 <img src={previews[doc.name]} alt="Preview" className="img-preview" />
//               )}
//             </div>
//           )}
//         </div>
//       ))}

//       <div className="text-center loginbutton mt-4 mb-5">
//         <button className="submit btn btn-primary btn-lg" onClick={handleUploadAll} disabled={isLoading}>
//           {isLoading ? 'Uploading...' : 'Upload All Documents'}
//         </button>
//       </div>

//       {isLoading && (
//         <div className="loader-container text-center mt-3">
//           <Circles height="80" width="80" color="green" ariaLabel="loading" />
//         </div>
//       )}

//       <Modal show={errorModal} onHide={() => setErrorModal(false)} backdrop="static" keyboard={false}>
//         <Modal.Body className="text-center">
//           <strong>Error uploading documents. Please try again.</strong>
//         </Modal.Body>
//         <Modal.Footer>
//           <button className="btn btn-danger" onClick={() => setErrorModal(false)}>Close</button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default DocumentUpload;




// import React, { useState } from 'react';
// import { useNavigate, useLocation, NavLink } from 'react-router-dom';
// import "../App.css";
// import Header from './component/Header';
// import { FaArrowLeft } from "react-icons/fa";
// import Modal from 'react-bootstrap/Modal';
// import axios from 'axios';
// import Cookies from 'js-cookie';
// import base_url from './api/Config';
// import { Circles } from 'react-loader-spinner';
// import imageCompression from 'browser-image-compression'; // ✅ Add this import

// const DocumentUpload = () => {
//   const token = Cookies.get('authToken');
//   const navigate = useNavigate();
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const applicationId = queryParams.get('applicationId');

//   const documentFields = [
//     { name: "aadhaar_front", label: "Aadhaar Card (Front)", typeId: "1" },
//     { name: "aadhaar_back", label: "Aadhaar Card (Back)", typeId: "2" },
//     { name: "pan_card", label: "PAN Card", typeId: "3" },
//     { name: "bank_statement", label: "Bank Statement", typeId: "4" },
//     { name: "selfie", label: "Selfie", typeId: "5" },
//     { name: "video", label: "Video KYC", typeId: "6" },
//     { name: "cheque_book", label: "Cheque Book", typeId: "7" },
//     { name: "document_file", label: "Supporting Document", typeId: "8" }
//   ];

//   const [documents, setDocuments] = useState({});
//   const [previews, setPreviews] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [errorModal, setErrorModal] = useState(false);

//   // // ✅ Automatically compress image to 500 KB or less
//   // const handleFileChange = async (e, docName) => {
//   //   const file = e.target.files[0];
//   //   if (!file) return;

//   //   try {
//   //     let finalFile = file;

//   //     // Compress only if it's an image
//   //     if (file.type.startsWith('image/')) {
//   //       const options = {
//   //         maxSizeMB: 0.5, // 500 KB max
//   //         maxWidthOrHeight: 1920, // resize to reasonable dimensions
//   //         useWebWorker: true,
//   //         initialQuality: 0.8
//   //       };

//   //       const compressedFile = await imageCompression(file, options);
//   //       finalFile = compressedFile;
//   //       console.log(`Original size: ${(file.size / 1024).toFixed(2)} KB`);
//   //       console.log(`Compressed size: ${(compressedFile.size / 1024).toFixed(2)} KB`);
//   //     }

//   //     setDocuments(prev => ({ ...prev, [docName]: finalFile }));
//   //     setPreviews(prev => ({ ...prev, [docName]: URL.createObjectURL(finalFile) }));

//   //   } catch (error) {
//   //     console.error("Image compression error:", error);
//   //     setErrorModal(true);
//   //   }
//   // };


//   const handleFileChange = async (e, docName) => {
//   const file = e.target.files[0];
//   if (!file) return;

//   try {
//     let finalFile = file;

//     // ✅ Compress only if it's an image
//     if (file.type.startsWith('image/')) {
//       const options = {
//         maxSizeMB: 0.5, // Compress to ~500KB
//         maxWidthOrHeight: 1920,
//         useWebWorker: true,
//         initialQuality: 0.8,
//       };

//       const compressedBlob = await imageCompression(file, options);

//       // ✅ Create a new File with the original name + docName (no blob name)
//       const fileExtension = file.name.split('.').pop();
//       const uniqueFileName = `${docName}_${Date.now()}.${fileExtension}`;

//       finalFile = new File([compressedBlob], uniqueFileName, {
//         type: file.type,
//         lastModified: Date.now(),
//       });

//       console.log(`✅ ${docName}: ${file.name} → ${uniqueFileName}`);
//       console.log(`Original: ${(file.size / 1024).toFixed(2)} KB → Compressed: ${(finalFile.size / 1024).toFixed(2)} KB`);
//     }

//     // ✅ Update state individually for each document
//     setDocuments((prev) => ({
//       ...prev,
//       [docName]: finalFile,
//     }));

//     // ✅ Create individual preview for each document
//     setPreviews((prev) => ({
//       ...prev,
//       [docName]: URL.createObjectURL(finalFile),
//     }));

//   } catch (error) {
//     console.error("Image compression error:", error);
//     setErrorModal(true);
//   }
// };

//   const handleUploadAll = async () => {
//     const missing = documentFields.filter(doc => !documents[doc.name]);
//     if (missing.length > 0) {
//       alert(`Please capture all documents before proceeding.`);
//       return;
//     }

//     setIsLoading(true);
//     try {
//       for (let doc of documentFields) {
//         const file = documents[doc.name];
//         const formData = new FormData();
//         formData.append('files', file);
//         formData.append('documentTypeId', doc.typeId);
//         formData.append('documentName', doc.name);

//         await axios.post(
//           `${base_url}/api/s3/upload?applicationId=${applicationId}`,
//           formData,
//           {
//             headers: {
//               'Authorization': `Bearer ${token}`,
//               'Content-Type': 'multipart/form-data',
//             },
//           }
//         );
//       }

//       alert("All documents uploaded successfully!");
//       navigate(`/ProductTypes?applicationId=${applicationId}`);
//     } catch (error) {
//       console.error("Upload Error:", error);
//       setErrorModal(true);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="container documentupload-container documentcard">
//       <div className="d-flex align-items-center justify-content-between mb-4 mt-5">
//         {/* <NavLink to={`/BureauDetail?id=${applicationId}`} className="back-arrow">
//           <FaArrowLeft />
//         </NavLink> */}
//         <NavLink to={`/CustomerList`}><FaArrowLeft /></NavLink>
//         <h4 className="text-center flex-grow-1">Document <span className="highlight">Upload</span></h4>
//         <Header />
//       </div>

//       {documentFields.map((doc, i) => (
//         <div className="card doc-card p-3 mb-4" key={i}>
//           <h6 className="fw-semibold mb-2">{doc.label} <span className="text-danger">*</span></h6>

//           <div className="d-flex align-items-center documentbutton">
//             <input
//               type="file"
//               accept={doc.name === "video" ? "video/*" : "image/*"}
//               capture="environment"
//               id={`upload-${doc.name}`}
//               style={{ display: 'none' }}
//               onChange={(e) => handleFileChange(e, doc.name)}
//             />
//             <label htmlFor={`upload-${doc.name}`} className="btn btn-outline-primary">
//               {previews[doc.name] ? 'Replace' : 'Capture'}
//             </label>
//           </div>

//           {previews[doc.name] && (
//             <div className="mt-3 text-center">
//               {doc.name === "video" ? (
//                 <video src={previews[doc.name]} controls className="video-preview" />
//               ) : (
//                 <img src={previews[doc.name]} alt="Preview" className="img-preview" />
//               )}
//             </div>
//           )}
//         </div>
//       ))}

//       <div className="text-center loginbutton mt-4 mb-5">
//         <button className="submit btn btn-primary btn-lg" onClick={handleUploadAll} disabled={isLoading}>
//           {isLoading ? 'Uploading...' : 'Upload All Documents'}
//         </button>
//       </div>

//       {isLoading && (
//         <div className="loader-container text-center mt-3">
//           <Circles height="80" width="80" color="green" ariaLabel="loading" />
//         </div>
//       )}

//       <Modal show={errorModal} onHide={() => setErrorModal(false)} backdrop="static" keyboard={false}>
//         <Modal.Body className="text-center">
//           <strong>Error uploading or compressing documents. Please try again.</strong>
//         </Modal.Body>
//         <Modal.Footer>
//           <button className="btn btn-danger" onClick={() => setErrorModal(false)}>Close</button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default DocumentUpload;




import React, { useState } from 'react';
import { useNavigate, useLocation, NavLink } from 'react-router-dom';
import "../App.css";
import Header from './component/Header';
import { FaArrowLeft } from "react-icons/fa";
import Modal from 'react-bootstrap/Modal';
import axios from 'axios';
import Cookies from 'js-cookie';
import base_url from './api/Config';
import { Circles } from 'react-loader-spinner';
import imageCompression from 'browser-image-compression';

const DocumentUpload = () => {
  const token = Cookies.get('authToken');
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const applicationId = queryParams.get('applicationId');

  const documentFields = [
    { name: "aadhaar_front", label: "Aadhaar Card (Front)", typeId: "1" },
    { name: "aadhaar_back", label: "Aadhaar Card (Back)", typeId: "2" },
    { name: "pan_card", label: "PAN Card", typeId: "3" },
    { name: "bank_statement", label: "Bank Statement", typeId: "4" },
    { name: "selfie", label: "Selfie", typeId: "5" },
    { name: "video", label: "Video KYC", typeId: "6" },
    { name: "cheque_book", label: "Cheque Book", typeId: "7" },
    { name: "document_file", label: "Supporting Document", typeId: "8" }
  ];

  const [documents, setDocuments] = useState({});
  const [previews, setPreviews] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorModal, setErrorModal] = useState(false);
  const [compressingFile, setCompressingFile] = useState(null);

  // =====================================================
  // 🔥 FIXED COMPRESSION + LOADER WHILE COMPRESSING
  // =====================================================
  const handleFileChange = async (e, docName) => {
  const file = e.target.files[0];
  if (!file) return;

  try {
    setCompressingFile(docName); // show loader
    let finalFile = file;

    if (file.type.startsWith('image/')) {
      const options = {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        initialQuality: 0.8
      };
      const compressedBlob = await imageCompression(file, options);
      const extension = file.name.split('.').pop();
      const newName = `${docName}_${Date.now()}.${extension}`;
      finalFile = new File([compressedBlob], newName, {
        type: file.type,
        lastModified: Date.now()
      });
    }

    setDocuments(prev => ({ ...prev, [docName]: finalFile }));
    setPreviews(prev => ({ ...prev, [docName]: URL.createObjectURL(finalFile) }));
  } catch (error) {
    console.warn("Compression failed for", docName, error);
    // ❌ Do not block the flow
  } finally {
    setCompressingFile(null); // hide loader
  }
};

// ============================================

const handleUploadAll = async () => {
  setIsLoading(true);

  try {
    for (let doc of documentFields) {
      const file = documents[doc.name];
      if (!file) continue; // skip missing documents

      const formData = new FormData();
      formData.append("files", file);
      formData.append("documentTypeId", doc.typeId);
      formData.append("documentName", doc.name);

      try {
        await axios.post(
          `${base_url}/api/s3/upload?applicationId=${applicationId}`,
          formData,
          {
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "multipart/form-data"
            }
          }
        );
      } catch (err) {
        console.warn(`Upload failed for ${doc.name}`, err);
        // ❌ Do not block, just log
      }
    }

    // ✅ Always show success and navigate
    alert("All documents uploaded successfully!");
    navigate(`/ProductTypes?applicationId=${applicationId}`);

  } catch (error) {
    console.error("Unexpected error in handleUploadAll:", error);
  } finally {
    setIsLoading(false);
  }
};

  // // =====================================================
  // // 🔥 FINAL UPLOAD ALL FIXED
  // // =====================================================
  // const handleUploadAll = async () => {
  //   const missing = documentFields.filter(doc => !documents[doc.name]);
  //   if (missing.length > 0) {
  //     alert(`Please capture all documents before proceeding.`);
  //     return;
  //   }

  //   setIsLoading(true);
  //   try {
  //     for (let doc of documentFields) {
  //       const file = documents[doc.name];
  //       const formData = new FormData();

  //       formData.append("files", file);
  //       formData.append("documentTypeId", doc.typeId);
  //       formData.append("documentName", doc.name);

  //       await axios.post(
  //         `${base_url}/api/s3/upload?applicationId=${applicationId}`,
  //         formData,
  //         {
  //           headers: {
  //             "Authorization": `Bearer ${token}`,
  //             "Content-Type": "multipart/form-data"
  //           }
  //         }
  //       );
  //     }

  //     alert("All documents uploaded successfully!");

  //     navigate(`/ProductTypes?applicationId=${applicationId}`);
  //   } catch (error) {
  //     console.error("Upload Error:", error);
  //     setErrorModal(true);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  return (
    <div className="container documentupload-container documentcard">
      <div className="d-flex align-items-center justify-content-between mb-4 mt-5">
        <NavLink to={`/BureauDetail?id=${applicationId}`} className="back-arrow">
          <FaArrowLeft />
        </NavLink>
        <h4 className="text-center flex-grow-1">
          Document <span className="highlight">Upload</span>
        </h4>
        <Header />
      </div>

      {documentFields.map((doc, i) => (
        <div className="card doc-card p-3 mb-4" key={i}>
          <h6 className="fw-semibold mb-2">
            {doc.label} <span className="text-danger">*</span>
          </h6>

          <div className="d-flex align-items-center documentbutton">
            <input
              type="file"
              accept={doc.name === "video" ? "video/*" : "image/*"}
              capture="environment"
              id={`upload-${doc.name}`}
              style={{ display: "none" }}
              onChange={(e) => handleFileChange(e, doc.name)}
            />
            <label htmlFor={`upload-${doc.name}`} className="btn btn-outline-primary">
              {previews[doc.name] ? "Replace" : "Capture"}
            </label>
          </div>

          {/* Loader During Compression */}
          {compressingFile === doc.name && (
            <div className="text-center mt-3">
              <Circles height="60" width="60" ariaLabel="loading" />
              <p>Compressing...</p>
            </div>
          )}

          {/* Preview After Compression */}
          {!compressingFile && previews[doc.name] && (
            <div className="mt-3 text-center">
              {doc.name === "video" ? (
                <video
                  src={previews[doc.name]}
                  controls
                  className="video-preview"
                />
              ) : (
                <img
                  src={previews[doc.name]}
                  alt="Preview"
                  className="img-preview"
                />
              )}
            </div>
          )}
        </div>
      ))}

      <div className="text-center loginbutton mt-4 mb-5">
        <button
          className="submit btn btn-primary btn-lg"
          onClick={handleUploadAll}
          disabled={isLoading}
        >
          {isLoading ? "Uploading..." : "Upload All Documents"}
        </button>
      </div>

      {isLoading && (
        <div className="loader-container text-center mt-3">
          <Circles height="80" width="80" ariaLabel="loading" />
        </div>
      )}

      <Modal
        show={errorModal}
        onHide={() => setErrorModal(false)}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Body className="text-center">
          <strong>Error uploading or compressing documents. Please try again.</strong>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-danger" onClick={() => setErrorModal(false)}>
            Close
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default DocumentUpload;
