// import React, { useState } from 'react';
// import { useNavigate, NavLink, useLocation } from 'react-router-dom';
// import "../App.css";
// import Header from './component/Header';
// import axios from 'axios';
// import base_url from './api/Config';
// import { FaArrowLeft } from "react-icons/fa";
// import Modal from 'react-bootstrap/Modal';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Cookies from 'js-cookie';

// const Reference = () => {
//   const [showSuccessModal, setShowSuccessModal] = useState(false);
//   const [showErrorModal, setShowErrorModal] = useState(false);
//   const [errorMessage, setErrorMessage] = useState('');

//   const [referenceName, setReferenceName] = useState('');
//   const [referenceMobileNumber, setReferenceMobileNumber] = useState('');
//   const [referenceType, setReferenceType] = useState('');

//   const token = Cookies.get('authToken');
//   const navigate = useNavigate();
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const applicationId = queryParams.get('applicationId');

//   const ReferenceDetailSubmit = async () => {
//     if (!referenceName || !referenceMobileNumber || !referenceType) {
//       setShowErrorModal(true);
//       setErrorMessage('Please fill in all required fields.');
//       return;
//     }

//     if (!token) {
//       alert('Session expired! Please login again.');
//       return;
//     }

//     try {
//       const response = await axios.post(
//         `${base_url}/api/reference/updateReference?applicationId=${applicationId}`,
//         {
//           referenceName,
//           referenceMobileNumber,
//           referenceType,
//         },
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`,
//           },
//         }
//       );

//       setShowSuccessModal(true);
//       console.log('Response:', response.data);
//       alert('Reference Detail successfully submitted!');
//       navigate(`/BureauDetail?applicationId=${applicationId}`);
//     } catch (error) {
//       console.error('Error:', error);
//       setErrorMessage('An error occurred while submitting the reference details.');
//       setShowErrorModal(true);
//     }
//   };

//   return (
//     <div className="container">
//       <div className="row justify-content-center">
//         <div className="col-md-8 col-sm-12">
//           <div className="loginborder mt-5 mb-5">
//             <div className="row align-items-center">
//               <div className="col-md-2 col-sm-2 col-2">
//                 <div className="backarrow text-center mt-2">
//                   <NavLink to={`/Nominee?applicationId=${applicationId}`}><FaArrowLeft /></NavLink>
//                 </div>
//               </div>
//               <div className="col-md-8 col-sm-8 col-8">
//                 <div className="professionalheading text-center mt-2">
//                   <span>Reference <span className="veryy">Details</span></span>
//                 </div>
//               </div>
//               <div className="col-md-2 col-sm-2 col-2">
//                 <div className="headernavbar text-right mt-2 mr-2">
//                   <Header />
//                 </div>
//               </div>
//             </div>

//             <div className="form-group mt-4">
//               <label>Reference Name <span className="stardesign">*</span></label>
//               <input
//                 type="text"
//                 id="referenceName"
//                 name="referenceName"
//                 className="form-control movevalue"
//                 value={referenceName}
//                 onChange={(e) => setReferenceName(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="form-group mt-3">
//               <label>Reference Mobile Number <span className="stardesign">*</span></label>
//               <input
//                 type="text"
//                 id="referenceMobileNumber"
//                 name="referenceMobileNumber"
//                 className="form-control movevalue"
//                 value={referenceMobileNumber}
//                 onChange={(e) => setReferenceMobileNumber(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="form-group mt-3">
//               <label>Reference Type <span className="stardesign">*</span></label>
//               <select
//                 id="referenceType"
//                 name="referenceType"
//                 className="form-control movevalue"
//                 value={referenceType}
//                 onChange={(e) => setReferenceType(e.target.value)}
//                 required
//               >
//                 <option value="">Select Reference Type</option>
//                 <option value="1">Friend</option>
//                 <option value="2">Relative</option>
//                 <option value="3">Colleague</option>
//                 <option value="4">Other</option>
//               </select>
//             </div>

//             <div className="loginbutton mt-5 mb-3">
//               <button type="button" className="btn btn-primary btn-lg" onClick={ReferenceDetailSubmit}>
//                 Proceed
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Success Modal */}
//       <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)} backdrop="static" keyboard={false}>
//         <Modal.Body>
//           <div className="text-center">
//             <strong>Professional details sent successfully!</strong>
//           </div>
//         </Modal.Body>
//         <Modal.Footer>
//           <button className="proceedbtn" onClick={() => navigate(`/BureauDetail?applicationId=${applicationId}`)}>
//             Proceed
//           </button>
//         </Modal.Footer>
//       </Modal>

//       {/* Error Modal */}
//       <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)} backdrop="static" keyboard={false}>
//         <Modal.Body>
//           <div className="text-center">
//             <strong>{errorMessage}</strong>
//           </div>
//         </Modal.Body>
//         <Modal.Footer>
//           <button className="proceedbtn" onClick={() => setShowErrorModal(false)}>Close</button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default Reference;


import React, { useState } from 'react';
import { useNavigate, NavLink, useLocation } from 'react-router-dom';
import "../App.css";
import Header from './component/Header';
import axios from 'axios';
import base_url from './api/Config';
import { FaArrowLeft } from "react-icons/fa";
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import Cookies from 'js-cookie';

const Reference = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [referenceName, setReferenceName] = useState('');
  const [referenceMobileNumber, setReferenceMobileNumber] = useState('');
  const [referenceType, setReferenceType] = useState('');

  const [referenceCount, setReferenceCount] = useState(0); // 👈 Track how many references submitted

  const token = Cookies.get('authToken');
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const applicationId = queryParams.get('applicationId');

  const resetForm = () => {
    setReferenceName('');
    setReferenceMobileNumber('');
    setReferenceType('');
  };

  const ReferenceDetailSubmit = async () => {
    if (!referenceName || !referenceMobileNumber || !referenceType) {
      setShowErrorModal(true);
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (!token) {
      alert('Session expired! Please login again.');
      return;
    }

    try {
      const response = await axios.post(
        `${base_url}/api/reference/updateReference?applicationId=${applicationId}`,
        {
          referenceName,
          referenceMobileNumber,
          referenceType,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      console.log('Response:', response.data);
      const newCount = referenceCount + 1;
      setReferenceCount(newCount);

      if (newCount < 2) {
        // First reference: reset form
        setShowSuccessModal(true);
        resetForm();
      } else {
        // Second reference: go to next page
        alert('All references submitted successfully!');
        navigate(`/DocumentUpload?applicationId=${applicationId}`);
      }
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('An error occurred while submitting the reference details.');
      setShowErrorModal(true);
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-8 col-sm-12">
          <div className="loginborder mt-5 mb-5">
            <div className="row align-items-center">
              <div className="col-md-2 col-sm-2 col-2">
                <div className="backarrow text-center mt-2">
                  {/* <NavLink to={`/Nominee?applicationId=${applicationId}`}><FaArrowLeft /></NavLink> */}
                  <NavLink to={`/CustomerList`}><FaArrowLeft /></NavLink>
                  
                </div>
              </div>
              <div className="col-md-8 col-sm-8 col-8">
                <div className="professionalheading text-center mt-2">
                  <span>Reference <span className="veryy">Details</span></span>
                </div>
              </div>
              <div className="col-md-2 col-sm-2 col-2">
                <div className="headernavbar text-right mt-2 mr-2">
                  <Header />
                </div>
              </div>
            </div>

            <div className="form-group mt-4">
              <label>Reference Name <span className="stardesign">*</span></label>
              <input
                type="text"
                id="referenceName"
                name="referenceName"
                className="form-control movevalue"
                value={referenceName}
                onChange={(e) => setReferenceName(e.target.value)}
                required
              />
            </div>

            <div className="form-group mt-3">
              <label>Reference Mobile Number <span className="stardesign">*</span></label>
              <input
                type="text"
                id="referenceMobileNumber"
                name="referenceMobileNumber"
                className="form-control movevalue"
                value={referenceMobileNumber}
                onChange={(e) => setReferenceMobileNumber(e.target.value)}
                required
              />
            </div>

            <div className="form-group mt-3">
              <label>Reference Type <span className="stardesign">*</span></label>
              <select
                id="referenceType"
                name="referenceType"
                className="form-control movevalue"
                value={referenceType}
                onChange={(e) => setReferenceType(e.target.value)}
                required
              >
                <option value="">Select Reference Type</option>
                <option value="1">Friend</option>
                <option value="2">Relative</option>
                <option value="3">Colleague</option>
                <option value="4">Other</option>
              </select>
            </div>

            <div className="loginbutton mt-5 mb-3">
              <button type="button" className="btn btn-primary btn-lg" onClick={ReferenceDetailSubmit}>
                {referenceCount === 0 ? 'Save First Reference' : 'Save Second Reference & Proceed'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)} backdrop="static" keyboard={false}>
        <Modal.Body>
          <div className="text-center">
            <strong>Reference saved successfully! Please enter another.</strong>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="proceedbtn" onClick={() => setShowSuccessModal(false)}>
            OK
          </button>
        </Modal.Footer>
      </Modal>

      {/* Error Modal */}
      <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)} backdrop="static" keyboard={false}>
        <Modal.Body>
          <div className="text-center">
            <strong>{errorMessage}</strong>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="proceedbtn" onClick={() => setShowErrorModal(false)}>Close</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Reference;
