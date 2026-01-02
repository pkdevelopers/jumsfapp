// import React, { useState, useEffect } from 'react';
// import { NavLink, useNavigate, useLocation } from 'react-router-dom';
// import Header from './component/Header';
// import Modal from 'react-bootstrap/Modal';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { FaArrowLeft } from "react-icons/fa";
// import base_url from './api/Config';
// import Cookies from 'js-cookie';
// import { Geolocation } from '@capacitor/geolocation';

// const Address = () => {
//     const token = Cookies.get('authToken'); // Replace 'authToken' with the correct key if it's different
//     const [landMark, setLandMark] = useState('');
//     const [addressLine, setAddressLine] = useState('');
//     const [pinCode, setPinCode] = useState('');
//     const [longitude, setLongitude] = useState('');
//     const [latitude, setLatitude] = useState('');
//     const [stateCode, setStateCode] = useState('');
//     const [addressType, setAddressType] = useState('');
//     const [isChecked, setIsChecked] = useState(false);
//     const [isCheckedsec, setIsCheckedsec] = useState(false);

//     const [showErrorModal, setShowErrorModal] = useState(false);
//     const [showSuccessModalPreview, setShowSuccessModalPreview] = useState(false);
//     const [showCheckboxModal, setShowCheckboxModal] = useState(false);
//     const [locationFetched, setLocationFetched] = useState(false);
    

//     const navigate = useNavigate();
//     const location = useLocation();
//     const queryParams = new URLSearchParams(location.search);
//     const applicationId = queryParams.get('applicationId');


//   useEffect(() => {
//     let watchId: string | null = null;

//     const startWatchingLocation = async () => {
//       try {
//         const permission = await Geolocation.checkPermissions();
//         if (permission.location !== "granted") {
//           const requested = await Geolocation.requestPermissions();
//           if (requested.location !== "granted") {
//             alert("Location permission is required.");
//             return;
//           }
//         }

//         watchId = Geolocation.watchPosition(
//           {
//             enableHighAccuracy: true,
//             timeout: 10000,
//             maximumAge: 0
//           },
//           (position, err) => {
//             if (err) {
//               console.error("Watch error:", err);
//               return;
//             }

//             const lat = position.coords.latitude.toString();
//             const lon = position.coords.longitude.toString();

//             console.log("📍 Moving Location:", lat, lon);

//             setLatitude(lat);
//             setLongitude(lon);
//             setLocationFetched(true);
//           }
//         );
//       } catch (err) {
//         console.error("Error starting location watch:", err);
//       }
//     };

//     startWatchingLocation();

//     return () => {
//       if (watchId !== null) {
//         Geolocation.clearWatch({ id: watchId });
//       }
//     };
//   }, []);

  
//     // Form submission handler
//     const handleFormSubmit = async (e) => {
//         e.preventDefault();

//         // Ensure consent checkboxes are checked
//         if (!isChecked || !isCheckedsec) {
//             setShowCheckboxModal(true);
//             return;
//         }

//         // Ensure location is fetched
//         if (!locationFetched) {
//             setShowErrorModal(true);
//             return;
//         }

//         // Ensure applicationId exists in query params
//         if (!applicationId) {
//             console.error('Application ID not found in query parameters');
//             setShowErrorModal(true);
//             return;
//         }

//         // Ensure token is available
//         if (!token) {
//             console.error('Token not found in cookies!');
//             setShowErrorModal(true);
//             return;
//         }

//         // Prepare payload for the API request
//         const payload = {
//             landMark,
//             pinCode: parseInt(pinCode),
//             state: parseInt(stateCode),
//             address: addressLine,
//             longitude,
//             latitude,
//             addressType: parseInt(addressType),
//         };

//         console.log('Payload:', payload);

//         try {
//             const response = await fetch(`${base_url}/api/address/addAddress?applicationId=${applicationId}`, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${token}`,
//                 },
//                 body: JSON.stringify(payload),
//             });

//             // Check if response is successful
//             if (response.ok) {
//                 const data = await response.json();
//                 console.log('Success:', data);  // Log the success data
//                 setShowSuccessModalPreview(true);  // Show the success modal
//                 navigate(`/BankDetail?applicationId=${applicationId}`);
//             } else {
//                 console.error('Error:', response.statusText);
//                 setShowErrorModal(true);
//             }
//         } catch (error) {
//             console.error('Error:', error);
//             setShowErrorModal(true);
//         }
//     };

//     return (
//         <>
//             <div className="container">
//                 <div className="row">
//                     <div className="col-md-4"></div>
//                     <div className="col-md-4">
//                         <form onSubmit={handleFormSubmit}>
//                             <div className="loginborder mt-3 mb-2">
//                                 <div className='row'>
//                                     <div className="col-lg-2 col-md-2 col-sm-2 col-2">
//                                         <div className='backarrow text-right mt-2'>
//                                             <NavLink to={`/Register`}><FaArrowLeft /></NavLink>
//                                         </div>
//                                     </div>
//                                     <div className="col-md-8 col-sm-8 col-8">
//                                         <div className="addressheading text-justify mb-4 mt-2 ml-3">
//                                             <span>Address Details</span>
//                                         </div>
//                                     </div>
//                                     <div className="col-md-2 col-sm-2 col-2">
//                                         <div className='headernavnbar mb-4 mt-2 mr-3'>
//                                             <Header />
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Address Form Fields */}
//                                 <div className="col-md-12">
//                                     <div className="address mb-2">
//                                         <label htmlFor="addressLine">Address Line 1</label>
//                                         <input
//                                             type="text"
//                                             id="addressLine"
//                                             className='movevalue'
//                                             name="addressLine"
//                                             value={addressLine}
//                                             onChange={(e) => setAddressLine(e.target.value)}
//                                             style={{ textTransform: 'uppercase' }}
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="address mb-2">
//                                         <label htmlFor="landMark">Land Mark</label>
//                                         <input
//                                             type="text"
//                                             id="landMark"
//                                             name="landMark"
//                                             className='movevalue'
//                                             value={landMark}
//                                             onChange={(e) => setLandMark(e.target.value)}
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="address mb-2">
//                                         <label htmlFor="pinCode">Pin Code</label>
//                                         <input
//                                             type="text"
//                                             className='movevalue'
//                                             id="pinCode"
//                                             name="pinCode"
//                                             maxLength={6}
//                                             value={pinCode}
//                                             onChange={(e) => setPinCode(e.target.value)}
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="address mb-3">
//                                         <label htmlFor="select-option">Select State</label> <br />
//                                         <select
//                                             className='movevalue'
//                                             id="select-option"
//                                             name="stateCode"
//                                             value={stateCode}
//                                             onChange={(e) => setStateCode(e.target.value)}
//                                         >
//                                             <option value="" hidden>Select State</option>
//                                             <option value="01">Andhra Pradesh</option>
//                                             <option value="02">Arunachal Pradesh</option>
//                                             <option value="03">Assam</option>
//                                             <option value="04">Bihar</option>
//                                             <option value="05">Chhattisgarh</option>
//                                             <option value="06">Goa</option>
//                                             <option value="07">Gujarat</option>
//                                             <option value="08">Haryana</option>
//                                             <option value="09">Himachal Pradesh</option>
//                                             <option value="10">Jharkhand</option>
//                                             <option value="11">Karnataka</option>
//                                             <option value="12">Kerala</option>
//                                             <option value="13">Madhya Pradesh</option>
//                                             <option value="14">Maharashtra</option>
//                                             <option value="15">Manipur</option>
//                                             <option value="16">Meghalaya</option>
//                                             <option value="17">Mizoram</option>
//                                             <option value="18">Nagaland</option>
//                                             <option value="19">Odisha</option>
//                                             <option value="20">Punjab</option>
//                                             <option value="21">Rajasthan</option>
//                                             <option value="22">Sikkim</option>
//                                             <option value="23">Tamil Nadu</option>
//                                             <option value="24">Telangana</option>
//                                             <option value="25">Tripura</option>
//                                             <option value="26">Uttar Pradesh</option>
//                                             <option value="27">Uttarakhand</option>
//                                             <option value="28">West Bengal</option>
//                                             <option value="29">Andaman and Nicobar Islands</option>
//                                             <option value="30">Chandigarh</option>
//                                             <option value="31">Dadra and Nagar Haveli and Daman and Diu</option>
//                                             <option value="32">Delhi</option>
//                                             <option value="33">Jammu and Kashmir</option>
//                                             <option value="34">Ladakh</option>
//                                             <option value="35">Lakshadweep</option>
//                                             <option value="36">Puducherry</option>

//                                         </select>
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="address mb-2">
//                                         <label htmlFor="longitude">Longitude</label>
//                                         <input
//                                             type="text"
//                                             className='movevalue'
//                                             id="longitude"
//                                             name="longitude"
//                                             maxLength={20}
//                                             value={longitude}
//                                             disabled
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="address mb-2">
//                                         <label htmlFor="latitude">Latitude</label>
//                                         <input
//                                             type="text"
//                                             className='movevalue'
//                                             id="latitude"
//                                             name="latitude"
//                                             maxLength={20}
//                                             value={latitude}
//                                             disabled
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="address mb-2">
//                                         <label htmlFor="addressType">Address Type</label>
//                                         <select
//                                             id="addressType"
//                                             className='movevalue'
//                                             name="addressType"
//                                             value={addressType}
//                                             onChange={(e) => setAddressType(e.target.value)}
//                                         >
//                                             <option value="" hidden>Select Address Type</option>
//                                             <option value="1">Permanent</option>
//                                             <option value="2">Office</option>
//                                             <option value="3">Present</option>
//                                         </select>
//                                     </div>
//                                 </div>

//                                 {/* Consent Checkbox */}
//                                 <div className="col-md-12">
//                                     <div className="allinfo text-justify mt-2">
//                                         <input
//                                             type="checkbox"
//                                             id="allinfo"
//                                             checked={isChecked}
//                                             onChange={(e) => setIsChecked(e.target.checked)}
//                                         />
//                                         <label htmlFor="allinfo" style={{ marginLeft: '5px' }}>
//                                             All information provided by my side is correct and valid
//                                         </label>
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="consent text-justify mb-3">
//                                         <input
//                                             type="checkbox"
//                                             id="consent1"
//                                             checked={isCheckedsec}
//                                             onChange={(e) => setIsCheckedsec(e.target.checked)}
//                                         />
//                                         <label htmlFor="consent1" style={{ marginLeft: '5px' }}>
//                                             I consent to JUMSF its Agents or Partners for obtaining a report of my credit record and using the information from that report for Credit Assessment for Loan
//                                         </label>
//                                     </div>
//                                 </div>

//                                 {/* Submit Button */}
//                                 <div className="col-md-12">
//                                     <div className="loginbutton mb-5 mt-5">
//                                         <button type="submit">
//                                             Proceed
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         </form>
//                     </div>
//                     <div className="col-md-4"></div>
//                 </div>
//             </div>

//             {/* Modals */}
//             <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)}>
//                 <Modal.Header closeButton>
//                     <Modal.Title>Information</Modal.Title>
//                 </Modal.Header>
//                 <Modal.Body><strong>Something went wrong. Please try again.</strong></Modal.Body>
//                 <Modal.Footer>
//                     <button className="btn btn-secondary" onClick={() => setShowErrorModal(false)}>Okay</button>
//                 </Modal.Footer>
//             </Modal>

//             <Modal show={showSuccessModalPreview} onHide={() => setShowSuccessModalPreview(false)}>
//                 <Modal.Header closeButton>
//                     <Modal.Title>Success</Modal.Title>
//                 </Modal.Header>
//                 <Modal.Body className='text-center'>
//                     <strong>Address saved successfully!</strong>
//                 </Modal.Body>
//                 <Modal.Footer className='text-center'>
//                     <button className="btn btn-primary" onClick={() => setShowSuccessModalPreview(false)}>Okay Proceed</button>
//                 </Modal.Footer>
//             </Modal>

//             <Modal show={showCheckboxModal} onHide={() => setShowCheckboxModal(false)}>
//                 <Modal.Header closeButton>
//                     <Modal.Title>Consent Required</Modal.Title>
//                 </Modal.Header>
//                 <Modal.Body><strong>Please check all required consent boxes to proceed.</strong></Modal.Body>
//                 <Modal.Footer>
//                     <button className="btn btn-secondary" onClick={() => setShowCheckboxModal(false)}>Close</button>
//                 </Modal.Footer>
//             </Modal>
//         </>
//     );
// };

// export default Address;



// import React, { useState, useEffect } from 'react';
// import { NavLink, useNavigate, useLocation } from 'react-router-dom';
// import Header from './component/Header';
// import Modal from 'react-bootstrap/Modal';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { FaArrowLeft } from "react-icons/fa";
// import base_url from './api/Config';
// import Cookies from 'js-cookie';
// import { Geolocation } from '@capacitor/geolocation';

// const Address = () => {
//   const token = Cookies.get('authToken');
//   const navigate = useNavigate();
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const applicationId = queryParams.get('applicationId');

//   const [landMark, setLandMark] = useState('');
//   const [addressLine, setAddressLine] = useState('');
//   const [pinCode, setPinCode] = useState('');
//   const [longitude, setLongitude] = useState('');
//   const [latitude, setLatitude] = useState('');
//   const [stateName, setStateName] = useState('');
//   const [city, setCity] = useState('');
//   const [addressType, setAddressType] = useState('');
//   const [isChecked, setIsChecked] = useState(false);
//   const [isCheckedsec, setIsCheckedsec] = useState(false);

//   const [showErrorModal, setShowErrorModal] = useState(false);
//   const [showSuccessModal, setShowSuccessModal] = useState(false);
//   const [showCheckboxModal, setShowCheckboxModal] = useState(false);
//   const [locationFetched, setLocationFetched] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   // Fetch location coordinates
//   useEffect(() => {
//     const fetchLocation = async () => {
//       try {
//         const permission = await Geolocation.checkPermissions();
//         if (permission.location !== "granted") {
//           const requested = await Geolocation.requestPermissions();
//           if (requested.location !== "granted") return;
//         }

//         const position = await Geolocation.getCurrentPosition({ enableHighAccuracy: true });
//         setLatitude(position.coords.latitude.toString());
//         setLongitude(position.coords.longitude.toString());
//         setLocationFetched(true);
//       } catch (err) {
//         console.error("Error fetching location:", err);
//       }
//     };

//     fetchLocation();
//   }, []);

//   // Fetch City + State by Pincode
//   useEffect(() => {
//     const fetchPincodeDetails = async () => {
//       if (pinCode.length === 6) {
//         setIsLoading(true);
//         try {
//           const response = await fetch(`${base_url}/api/postal/${pinCode}`);
//           if (response.ok) {
//             const data = await response.json();
//             if (data.length > 0) {
//               setCity(data[0].city);
//               setStateName(data[0].stateName);
//             }
//           } else {
//             setShowErrorModal(true);
//           }
//         } catch (err) {
//           console.error("Error fetching pincode:", err);
//           setShowErrorModal(true);
//         } finally {
//           setIsLoading(false);
//         }
//       }
//     };

//     fetchPincodeDetails();
//   }, [pinCode]);

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();

//     if (!isChecked || !isCheckedsec) {
//       setShowCheckboxModal(true);
//       return;
//     }

//     if (!locationFetched || !latitude || !longitude) {
//       setShowErrorModal(true);
//       return;
//     }

//     if (!applicationId || !token) {
//       setShowErrorModal(true);
//       return;
//     }

//     const payload = {
//       landMark,
//       pinCode: parseInt(pinCode),
//       state: stateName,
//       city,
//       address: addressLine,
//       longitude: parseFloat(longitude),
//       latitude: parseFloat(latitude),
//       addressType: parseInt(addressType),
//     };

//     try {
//       setIsLoading(true);
//       const response = await fetch(`${base_url}/api/address/save`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       if (response.ok) {
//         setShowSuccessModal(true);
//         navigate(`/BankDetail?applicationId=${applicationId}`);
//       } else {
//         setShowErrorModal(true);
//       }
//     } catch (err) {
//       console.error(err);
//       setShowErrorModal(true);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="container">
//       {isLoading && (
//         <div className="loader-overlay">
//           <div className="spinner-border text-primary" role="status">
//             <span className="sr-only">Loading...</span>
//           </div>
//         </div>
//       )}

//       <div className="row">
//         <div className="col-md-4"></div>
//         <div className="col-md-4">
//           <form onSubmit={handleFormSubmit}>
//             <div className="loginborder mt-3 mb-2">
//               <div className='row mb-3'>
//                 <div className="col-2"><NavLink to={`/Register`}><FaArrowLeft /></NavLink></div>
//                 <div className="col-8 text-center"><h5>Address Details</h5></div>
//                 <div className="col-2 text-right"><Header /></div>
//               </div>

//               {/* Form Fields */}
//               <input type="text" placeholder="Address Line 1" value={addressLine} onChange={e => setAddressLine(e.target.value)} className="form-control mb-2"/>
//               <input type="text" placeholder="Land Mark" value={landMark} onChange={e => setLandMark(e.target.value)} className="form-control mb-2"/>
//               <input type="text" placeholder="Pin Code" maxLength={6} value={pinCode} onChange={e => setPinCode(e.target.value)} className="form-control mb-2"/>
//               <input type="text" placeholder="City" value={city} disabled className="form-control mb-2"/>
//               <input type="text" placeholder="State" value={stateName} disabled className="form-control mb-2"/>
//               <input type="text" placeholder="Longitude" value={longitude} onChange={e => setLongitude(e.target.value)} className="form-control mb-2"/>
//               <input type="text" placeholder="Latitude" value={latitude} onChange={e => setLatitude(e.target.value)} className="form-control mb-2"/>
//               <select value={addressType} onChange={e => setAddressType(e.target.value)} className="form-control mb-2">
//                 <option value="" hidden>Select Address Type</option>
//                 <option value="1">Permanent</option>
//                 <option value="2">Office</option>
//                 <option value="3">Present</option>
//               </select>

//               <div className="mb-2">
//                 <input type="checkbox" checked={isChecked} onChange={e => setIsChecked(e.target.checked)}/>
//                 <label style={{ marginLeft: '5px' }}>All information provided by my side is correct and valid</label>
//               </div>
//               <div className="mb-3">
//                 <input type="checkbox" checked={isCheckedsec} onChange={e => setIsCheckedsec(e.target.checked)}/>
//                 <label style={{ marginLeft: '5px' }}>I consent to JUMSF and its partners for credit assessment</label>
//               </div>

//               <button type="submit" className="btn btn-primary w-100">Proceed</button>
//             </div>
//           </form>
//         </div>
//         <div className="col-md-4"></div>
//       </div>

//       {/* Modals */}
//       <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)}>
//         <Modal.Header closeButton><Modal.Title>Error</Modal.Title></Modal.Header>
//         <Modal.Body>Something went wrong. Please try again.</Modal.Body>
//         <Modal.Footer><button className="btn btn-secondary" onClick={() => setShowErrorModal(false)}>Okay</button></Modal.Footer>
//       </Modal>

//       <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)}>
//         <Modal.Header closeButton><Modal.Title>Success</Modal.Title></Modal.Header>
//         <Modal.Body>Address saved successfully!</Modal.Body>
//         <Modal.Footer><button className="btn btn-primary" onClick={() => setShowSuccessModal(false)}>Okay</button></Modal.Footer>
//       </Modal>

//       <Modal show={showCheckboxModal} onHide={() => setShowCheckboxModal(false)}>
//         <Modal.Header closeButton><Modal.Title>Consent Required</Modal.Title></Modal.Header>
//         <Modal.Body>Please check all required consent boxes to proceed.</Modal.Body>
//         <Modal.Footer><button className="btn btn-secondary" onClick={() => setShowCheckboxModal(false)}>Close</button></Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default Address;


import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import Header from './component/Header';
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaArrowLeft } from "react-icons/fa";
import base_url from './api/Config';
import Cookies from 'js-cookie';
import { Geolocation } from '@capacitor/geolocation';

const Address = () => {
  const token = Cookies.get('authToken');
  const [landMark, setLandMark] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [longitude, setLongitude] = useState('');
  const [latitude, setLatitude] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [addressType, setAddressType] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [isCheckedsec, setIsCheckedsec] = useState(false);

  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showSuccessModalPreview, setShowSuccessModalPreview] = useState(false);
  const [showCheckboxModal, setShowCheckboxModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [locationFetched, setLocationFetched] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const applicationId = queryParams.get('applicationId');

  // Function to request location and set coords
  const getCurrentLocation = async () => {
    try {
      const permission = await Geolocation.checkPermissions();
      if (permission.location !== "granted") {
        const requested = await Geolocation.requestPermissions();
        if (requested.location !== "granted") {
          alert("Location permission is required to proceed.");
          setLocationFetched(false);
          return;
        }
      }

      const position = await Geolocation.getCurrentPosition({ enableHighAccuracy: true });
      setLatitude(position.coords.latitude.toString());
      setLongitude(position.coords.longitude.toString());
      setLocationFetched(true);
    } catch (err) {
      console.error("Error fetching location:", err);
      alert("Unable to fetch location. Please ensure location is ON.");
      setLocationFetched(false);
    }
  };

  // Auto-fetch location on page load
  useEffect(() => {
    getCurrentLocation();
  }, []);

  // Fetch city/state by pincode
  useEffect(() => {
    const fetchPincodeDetails = async () => {
      if (pinCode.length === 6) {
        setIsLoading(true);
        try {
          const response = await fetch(`${base_url}/api/postal/${pinCode}`, {
            headers: { 'Content-Type': 'application/json' }
          });
          if (response.ok) {
            const data = await response.json();
            if (data && data.length > 0) {
              const first = data[0];
              setCity(first.city);
            //   setStateName(first.state);
            setState(first.stateName || first.state); // ✅ use setState here

            }
          } else {
            setShowErrorModal(true);
          }
        } catch (err) {
          console.error("Error fetching pincode details:", err);
          setShowErrorModal(true);
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchPincodeDetails();
  }, [pinCode]);

  // Form submit
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!isChecked || !isCheckedsec) {
      setShowCheckboxModal(true);
      return;
    }

    if (!locationFetched) {
      alert("Please enable location to proceed.");
      return;
    }

    if (!applicationId || !token) {
      setShowErrorModal(true);
      return;
    }

    const payload = {
      landMark,
      pinCode: parseInt(pinCode),
      state,
      city,
      address: addressLine,
      longitude,
      latitude,
      addressType: parseInt(addressType),
    };

    try {
      setIsLoading(true);
      const response = await fetch(`${base_url}/api/address/addAddress?applicationId=${applicationId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Success:', data);
        setShowSuccessModalPreview(true);
        navigate(`/BankDetail?applicationId=${applicationId}`);
      } else {
        setShowErrorModal(true);
      }
    } catch (error) {
      console.error('Error:', error);
      setShowErrorModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="container">
        {isLoading && (
          <div className="loader-overlay">
            <div className="spinner-border text-primary" role="status">
              <span className="sr-only">Loading...</span>
            </div>
          </div>
        )}

        <div className="row">
          <div className="col-md-4"></div>
          <div className="col-md-4">
            <form onSubmit={handleFormSubmit}>
              <div className="loginborder mt-3 mb-2">
                <div className='row'>
                  <div className="col-2">
                    <NavLink to={`/CustomerList`}><FaArrowLeft /></NavLink>
                  </div>
                  <div className="col-8 text-center">
                    <h4>Address Details</h4>
                  </div>
                  <div className="col-2 text-right">
                    <Header />
                  </div>
                </div>

                <div className="address mb-2">
                  <label>Address Line 1</label>
                  <input type="text" value={addressLine} onChange={(e) => setAddressLine(e.target.value)} />
                </div>

                <div className="address mb-2">
                  <label>Land Mark</label>
                  <input type="text" value={landMark} onChange={(e) => setLandMark(e.target.value)} />
                </div>

                <div className="address mb-2">
                  <label>Pin Code</label>
                  <input type="text" maxLength={6} value={pinCode} onChange={(e) => setPinCode(e.target.value)} />
                </div>

                <div className="address mb-2">
                  <label>City</label>
                  <input type="text" value={city} disabled />
                </div>

                <div className="address mb-2">
                  <label>State</label>
                  <input type="text" value={state} disabled />
                </div>

                <div className="address mb-2">
                  <label>Longitude</label>
                  <input type="text" value={longitude} disabled />
                </div>

                <div className="address mb-2">
                  <label>Latitude</label>
                  <input type="text" value={latitude} disabled />
                </div>

                <div className="address mb-2">
                  <label>Address Type</label>
                  <select value={addressType} onChange={(e) => setAddressType(e.target.value)}>
                    <option value="" hidden>Select Address Type</option>
                    <option value="1">Permanent</option>
                    <option value="2">Office</option>
                    <option value="3">Present</option>
                  </select>
                </div>

                <div className="allinfo mb-2">
                  <input type="checkbox" checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)} />
                  <label>All information provided by my side is correct and valid</label>
                </div>

                <div className="consent mb-3">
                  <input type="checkbox" checked={isCheckedsec} onChange={(e) => setIsCheckedsec(e.target.checked)} />
                  <label>I consent to JUMSF and its partners for credit assessment</label>
                </div>
                <div className="loginbutton mb-5 mt-5" disabled={!locationFetched}>
                                        <button type="submit">
                                            Proceed
                                        </button>
                                    </div>
                {/* <button type="submit" className="btn btn-primary mb-3" >
                  Proceed
                </button> */}

                {!locationFetched && (
                  <div className="text-danger mb-2">
                    Location not fetched! Please enable location to proceed.
                  </div>
                )}
              </div>
            </form>
          </div>
          <div className="col-md-4"></div>
        </div>
      </div>

      {/* Modals */}
      <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)}>
        <Modal.Header closeButton><Modal.Title>Information</Modal.Title></Modal.Header>
        <Modal.Body><strong>Something went wrong. Please try again.</strong></Modal.Body>
        <Modal.Footer>
          <button className="btn btn-secondary" onClick={() => setShowErrorModal(false)}>Okay</button>
        </Modal.Footer>
      </Modal>

      <Modal show={showSuccessModalPreview} onHide={() => setShowSuccessModalPreview(false)}>
        <Modal.Header closeButton><Modal.Title>Success</Modal.Title></Modal.Header>
        <Modal.Body className='text-center'><strong>Address saved successfully!</strong></Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary" onClick={() => setShowSuccessModalPreview(false)}>Okay Proceed</button>
        </Modal.Footer>
      </Modal>

      <Modal show={showCheckboxModal} onHide={() => setShowCheckboxModal(false)}>
        <Modal.Header closeButton><Modal.Title>Consent Required</Modal.Title></Modal.Header>
        <Modal.Body><strong>Please check all required consent boxes to proceed.</strong></Modal.Body>
        <Modal.Footer>
          <button className="btn btn-secondary" onClick={() => setShowCheckboxModal(false)}>Close</button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Address;
