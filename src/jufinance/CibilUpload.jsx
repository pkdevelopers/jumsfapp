// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate, useLocation } from 'react-router-dom';
// import base_url from './api/Config';
// import Cookies from 'js-cookie';
// import { Circles } from 'react-loader-spinner';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const CibilUpload = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const token = Cookies.get('authToken');

//   const queryParams = new URLSearchParams(location.search);
//   const applicationId = queryParams.get('applicationId');

//   const [file, setFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState('');
//   const [score, setScore] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState('');

//   const handleFileChange = (e) => {
//     const selected = e.target.files[0];
//     if (selected) {
//       setFile(selected);
//       setPreviewUrl(URL.createObjectURL(selected));
//     }
//   };

//   const handleUpload = async () => {
//     if (!file || !score) {
//       setErrorMsg("Please upload a CIBIL report and enter the score.");
//       return;
//     }

//     setIsLoading(true);
//     setErrorMsg('');

//     try {
//       const formData = new FormData();
//       formData.append('files', file);
//       formData.append('documentTypeId', '9'); // you can change as per your backend
//       formData.append('documentName', 'cibil_report');
//       formData.append('cibilScore', score);

//       await axios.post(
//         `${base_url}/api/s3/upload?applicationId=${applicationId}`,
//         formData,
//         {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'multipart/form-data',
//           },
//         }
//       );

//       alert('CIBIL report uploaded successfully');
//       // navigate(`/register`);
//       navigate(`/Address?applicationId=${applicationId}`);
//     } catch (error) {
//       console.error(error);
//       setErrorMsg("Upload failed. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="container mt-5 p-4 shadow bg-white rounded">
//       <h4 className="mb-4 text-center">Upload CIBIL Report</h4>

//       <div className="mb-3">
//         <label className="form-label">CIBIL Report File <span className="text-danger">*</span></label>
//         <input type="file" className="form-control" onChange={handleFileChange} />
//         {previewUrl && (
//           <div className="mt-3 text-center">
//             {file.type.startsWith('image') ? (
//               <img src={previewUrl} alt="Preview" className="img-thumbnail" width="300" />
//             ) : (
//               <p className="text-muted">File selected: {file.name}</p>
//             )}
//           </div>
//         )}
//       </div>

//       <div className="mb-4">
//         <label className="form-label">CIBIL Score <span className="text-danger">*</span></label>
//         <input
//           type="number"
//           className="form-control"
//           placeholder="Enter CIBIL Score"
//           value={score}
//           onChange={(e) => setScore(e.target.value)}
//         />
//       </div>

//       {errorMsg && <div className="alert alert-danger text-center">{errorMsg}</div>}

//       <div className="text-center loginbutton">
//         <button className="btn btn-success " onClick={handleUpload} disabled={isLoading}>
//           {isLoading ? 'Uploading...' : 'Upload CIBIL Report'}
//         </button>
        
//       </div>

//       {isLoading && (
//         <div className="text-center mt-4">
//           <Circles height="80" width="80" color="green" />
//         </div>
//       )}
//     </div>
//   );
// };

// export default CibilUpload;


// ... existing imports



// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate, useLocation } from 'react-router-dom';
// import base_url from './api/Config';
// import Cookies from 'js-cookie';
// import { Circles } from 'react-loader-spinner';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const CibilUpload = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const token = Cookies.get('authToken');

//   const queryParams = new URLSearchParams(location.search);
//   const applicationId = queryParams.get('applicationId');

//   const [file, setFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState('');
//   const [score, setScore] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState('');

//   const handleFileChange = (e) => {
//     const selected = e.target.files[0];
//     if (selected) {
//       setFile(selected);
//       setPreviewUrl(URL.createObjectURL(selected));
//     }
//   };

//   const handleUpload = async () => {
//     if (!file || !score) {
//       setErrorMsg("Please upload a CIBIL report and enter the score.");
//       return;
//     }

//     setIsLoading(true);
//     setErrorMsg('');

//     try {
//       // Step 1: Upload to S3
//       const formData = new FormData();
//       formData.append('files', file);
//       formData.append('documentTypeId', '9');
//       formData.append('documentName', 'cibil_report');
//       formData.append('cibilScore', score);

//       await axios.post(
//         `${base_url}/api/s3/upload?applicationId=${applicationId}`,
//         formData,
//         {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'multipart/form-data',
//           },
//         }
//       );

//       // Step 2: Call bureau score update API
//       await axios.post(
//         `${base_url}/api/bureau/updateAddBureau?applicationId=${applicationId}`,
//         { bureauScore: score },
//         {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           }
//         }
//       );

//       // Step 3: Check loan status from status-tracker
//       const statusResponse = await axios.get(
//         `${base_url}/api/status-tracker?applicationId=${applicationId}`,
//         {
//           headers: {
//             'Authorization': `Bearer ${token}`
//           }
//         }
//       );

//       const status = statusResponse.data?.customerStatusCode;

//       if (status === "15") {
//         alert("Loan rejected. Please try with a different customer.");
//         navigate('/CustomerList'); // 🔁 redirect to customer list page
//       } else {
//         alert('CIBIL report uploaded and score submitted successfully!');
//         navigate(`/Address?applicationId=${applicationId}`);
//       }

//     } catch (error) {
//       console.error(error);
//       setErrorMsg("Upload or Score Update failed. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="container mt-5 p-4 shadow bg-white rounded" style={{ maxWidth: '600px' }}>
//       <h4 className="mb-4 text-center">Upload CIBIL Report</h4>

//       <div className="mb-3">
//         <label className="form-label">CIBIL Report File <span className="text-danger">*</span></label>
//         <input type="file" className="form-control" accept=".pdf,image/*" onChange={handleFileChange} />
//         {previewUrl && (
//           <div className="mt-3 text-center">
//             {file?.type === 'application/pdf' ? (
//               <embed src={previewUrl} type="application/pdf" width="100%" height="400px" />
//             ) : file?.type?.startsWith('image') ? (
//               <img src={previewUrl} alt="Preview" className="img-thumbnail" width="300" />
//             ) : (
//               <p className="text-muted">File selected: {file.name}</p>
//             )}
//           </div>
//         )}
//       </div>

//       <div className="mb-4">
//         <label className="form-label">CIBIL Score <span className="text-danger">*</span></label>
//         <input
//           type="number"
//           className="form-control"
//           placeholder="Enter CIBIL Score"
//           value={score}
//           onChange={(e) => setScore(e.target.value)}
//         />
//       </div>

//       {errorMsg && <div className="alert alert-danger text-center">{errorMsg}</div>}

//       <div className="text-center loginbutton">
//         <button className="btn btn-success px-4" onClick={handleUpload} disabled={isLoading}>
//           {isLoading ? 'Uploading...' : 'Upload CIBIL Report'}
//         </button>
//       </div>

//       {isLoading && (
//         <div className="text-center mt-4">
//           <Circles height="80" width="80" color="green" />
//         </div>
//       )}
//     </div>
//   );
// };

// export default CibilUpload;





import React, { useState } from 'react';
import axios from 'axios';
import {NavLink, useNavigate, useLocation  } from 'react-router-dom';
import Header from './component/Header';
import { FaArrowLeft } from "react-icons/fa";
import base_url from './api/Config';
import Cookies from 'js-cookie';
import { Circles } from 'react-loader-spinner';
import 'bootstrap/dist/css/bootstrap.min.css';

const CibilUpload = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = Cookies.get('authToken');

  const queryParams = new URLSearchParams(location.search);
  const applicationId = queryParams.get('applicationId');

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [score, setScore] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    if (!file || !score) {
      setErrorMsg("Please upload the CIBIL report and enter the score.");
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      // 1. Upload document to S3
      const formData = new FormData();
      formData.append('files', file);
      formData.append('documentTypeId', '9');
      formData.append('documentName', 'cibil_report');
      formData.append('cibilScore', score);

      await axios.post(
        `${base_url}/api/s3/upload?applicationId=${applicationId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      // 2. Update bureau score
      await axios.post(
        `${base_url}/api/bureau/updateAddBureau?applicationId=${applicationId}`,
        { bureauScore: score },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      // 3. Check status-tracker
      const statusRes = await axios.get(
        `${base_url}/api/status-tracker?applicationId=${applicationId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const status = statusRes.data?.customerStatusCode;

      if (status === '15') {
        alert("Loan rejected. Please try with a different customer.");
        navigate('/CustomerList');
      } else {
        alert('CIBIL report uploaded and score updated successfully.');
        navigate(`/Address?applicationId=${applicationId}`);
      }

    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong while uploading or updating score.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mt-5 p-4 shadow bg-white rounded" style={{ maxWidth: '600px' }}>
       <div className='row'>
                        <div className="col-2">
                          <NavLink to={`/CustomerList`}><FaArrowLeft /></NavLink>
                        </div>
                        <div className="col-8 text-center">
                          <h4>CIBIL Upload</h4>
                        </div>
                        <div className="col-2 text-right">
                          <Header />
                        </div>
                      </div>

      {/* File Upload */}
      <div className="mb-3">
        <label className="form-label fw-bold">CIBIL Report File <span className="text-danger">*</span></label>
        <input type="file" className="form-control" accept=".pdf,image/*" onChange={handleFileChange} />
        
        {previewUrl && (
          <div className="mt-3 text-center">
            {file?.type === 'application/pdf' ? (
              <embed src={previewUrl} type="application/pdf" width="100%" height="400px" />
            ) : file?.type?.startsWith('image') ? (
              <img src={previewUrl} alt="Preview" className="img-thumbnail" width="300" />
            ) : (
              <p className="text-muted">Selected file: {file.name}</p>
            )}
          </div>
        )}
      </div>

      {/* Score Input */}
      <div className="mb-4">
        <label className="form-label fw-bold">CIBIL Score <span className="text-danger">*</span></label>
        <input
          type="number"
          className="form-control"
          placeholder="Enter CIBIL Score"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />
      </div>

      {/* Error Message */}
      {errorMsg && <div className="alert alert-danger text-center">{errorMsg}</div>}

      {/* Upload Button */}
      <div className="text-center">
        <button className="btn btn-success px-4" onClick={handleUpload} disabled={isLoading}>
          {isLoading ? 'Uploading...' : 'Upload CIBIL Report'}
        </button>
      </div>

      {/* Loader */}
      {isLoading && (
        <div className="text-center mt-4">
          <Circles height="80" width="80" color="green" />
        </div>
      )}
    </div>
  );
};

export default CibilUpload;
