// import React, { useState } from 'react';
// import "../App.css";
// import { useNavigate } from 'react-router-dom';
// // import Modal from 'react-bootstrap/Modal';
// import base_url from './api/Config';
// import Header from './component/Header';

// function RoughPage() {
//     // const [show, setShow] = useState(false);
//     const [pan, setPan] = useState("");
//     const [isChecked, setIsChecked] = useState(false);
//     const navigate = useNavigate();

//     const handleSubmit = async () => {
//         if (!pan || pan.length !== 10 || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan)) {
//             alert('Please enter a valid PAN code.');
//             return;
//         }
//         if (!isChecked) {
//             alert('Please check the consent checkbox.');
//             return;
//         }
        
//         try {
//             const response = await fetch(`${base_url}/api/pan/AllPanDetails/13`, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify({ pan })
//             });
//             const data = await response.json();
//             if (response.ok) {
//                 alert('PAN card verified successfully.');
//                 navigate("/Address");
//             } else {
//                 console.error(data.message);
//                 alert('Error verifying PAN: ' + data.message);
//             }
//         } catch (error) {
//             console.error('Error:', error);
//             alert('Error verifying PAN.');
//         } 
//         // finally {
//         //     setShow(false); // Ensure the modal is hidden if it was shown
//         // }
//     };

//     return (
//         <>
//             <div className="container bgimagee">
//                 <div className="row">
//                     <div className="col-md-4"></div>
//                     <div className="col-md-4">
//                         <div className="loginborder mt-5">
//                             <div className='row'>
//                                 <div className='col-md-9 col-sm-9 col-9'>
//                                     <div className="panverify text-center">
//                                         <span>Pan <span className='veryy'>Verification</span></span>
//                                     </div>
//                                 </div>
//                                 <div className="col-md-3 col-sm-3 col-3">
//                                     <div className='headernavnbar text-center'>
//                                         <Header />
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className='row'>
//                                 <div className="pagesetup">
//                                     <div className='col-md-12'>
//                                         <div className="panno mb-3">
//                                             <label>Pan Number<span className='stardesign'>*</span></label>
//                                             <input
//                                                 type="text"
//                                                 id="panno"
//                                                 name="panno"
//                                                 onChange={(e) => setPan(e.target.value)}
//                                                 onKeyPress={(event) => event.key.match(/[0-9a-zA-Z]/)}
//                                             />
//                                         </div>
//                                     </div>
//                                     <div className='col-md-12'>
//                                         <div className="panno mb-3">
//                                             <label>Purpose of Loan<span className='stardesign'>*</span></label>
//                                             <select name="select" id="select-option" className="form-control">
//                                                 <option value="Purpose">Please Select Purpose</option>
//                                                 <option value="Appliance Purchase">Appliance Purchase</option>
//                                                 <option value="Business Funding">Business Funding</option>
//                                                 <option value="Debt Consolidation">Debt Consolidation</option>
//                                                 <option value="Family Event">Family Event</option>
//                                                 <option value="Home Improvement">Home Improvement</option>
//                                                 <option value="Wedding">Wedding</option>
//                                                 <option value="Education">Education</option>
//                                                 <option value="Pay Day">Pay Day</option>
//                                                 <option value="Land Purchase">Land Purchase</option>
//                                                 <option value="Four Wheeler / Two Wheeler Purchase">Four Wheeler / Two Wheeler Purchase</option>
//                                                 <option value="Medical">Medical</option>
//                                                 <option value="Travel / Vacation">Travel / Vacation</option>
//                                                 <option value="Other">Other</option>
//                                             </select>
//                                         </div>
//                                     </div>
//                                     <div className='col-md-12'>
//                                         <div className="pancheckbox mb-3">
//                                             <input
//                                                 name="panverify"
//                                                 type="checkbox"
//                                                 id="panverify"
//                                                 checked={isChecked}
//                                                 onChange={(e) => setIsChecked(e.target.checked)}
//                                             />
//                                             <span className="panfont">Consent to the JUMSF or its Agents or Partners for verifying my PAN CARD for Loan Assessment.</span>
//                                         </div>
//                                     </div>
//                                     <div className='col-md-12'>
//                                         <div className="submittbutton mb-5">
//                                             <input type="button" value="Submit" onClick={handleSubmit} />
//                                         </div>
//                                     </div>
//                                     {/* <div className='col-md-12'>
//                                         <Modal show={show} onHide={() => setShow(false)}>
//                                             <Modal.Header closeButton>
//                                                 <Modal.Title></Modal.Title>
//                                             </Modal.Header>
//                                             <Modal.Body>
//                                                 <div className='col-md-12'>
//                                                     <div className='modalborder'>
//                                                         <div className='col-md-12'>
//                                                             <div className='modalborderr mt-4'>
//                                                                 <div className='col-md-12'>
//                                                                     <div className='modalimageee text-center'>
//                                                                         <img src="../assets/images/pancardpopup.webp" alt="" width="100px" height="50px" />
//                                                                     </div>
//                                                                 </div>
//                                                                 <div className='col-md-12 text-center'>
//                                                                     <div className='popuptext mt-5'>
//                                                                         <strong>Please Wait, We Verify Your Pan</strong>
//                                                                     </div>
//                                                                 </div>
//                                                                 <div className='col-md-12'>
//                                                                     <div className='modalimageeee mt-5 text-center'>
//                                                                         <img src="../assets/images/clockpopup.gif" alt="" width="60px" height="60px" />
//                                                                     </div>
//                                                                 </div>
//                                                             </div>
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             </Modal.Body>
//                                             <Modal.Footer></Modal.Footer>
//                                         </Modal>
//                                     </div> */}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                     <div className="col-md-4"></div>
//                 </div>
//             </div>
//         </>
//     );
// }

// export default RoughPage;

// import React, { useState, useEffect  } from 'react';
// // import Button from 'react-bootstrap/Button';
// // import Modal from 'react-bootstrap/Modal';
// // import axios from 'axios';
// import { useNavigate,useLocation } from 'react-router-dom';
// import base_url from './api/Config';
// import Header from './component/Header';
// import axios from 'axios';


// const LoanType = () => {
//     const [products, setProducts] = useState([]);
//     const [selectedLoanType, setSelectedLoanType] = useState(null);
//     const [loanDetails, setLoanDetails] = useState(null);
//     const navigate = useNavigate();
//     const location = useLocation();

//     const useQuery = () => {
//         return new URLSearchParams(location.search);
//     };

//     const queryParams = useQuery();
//     const id = queryParams.get('id');

//     useEffect(() => {
//         console.log('Inside useEffect, ID:', id); // Check if ID is logged correctly

//         const getOnePermission = async () => {
//             try {
//                 const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
//                 console.log(response.data);
//             } catch (error) {
//                 console.error("Error fetching Customer data:", error);
                
//             }
//         };

//         if (id) {
//             getOnePermission();
//         } else {
//             console.error("ID is null or undefined");
//         }
//     }, [id]);



//     useEffect(() => {
//         // Fetching products from the API
//         fetch(`${base_url}/api/product/our-products`)
//             .then(response => response.json())
//             .then(data => {
//                 console.log(data);  // Log data to verify structure
//                 setProducts(data);
//             })
//             .catch(error => console.error('Error fetching products:', error));
//     }, []);

//     const handleLoanTypeClick = (loanType) => {
//         setSelectedLoanType(loanType);
//         // Fetching loan details based on selected loan type
//         fetch(`${base_url}/api/product/byType/${loanType}`)
//             .then(response => response.json())
//             .then(data => {
//                 console.log(`Details for ${loanType}:`, data);  // Log details to verify structure
//                 setLoanDetails(data);
//                 window.alert(`${loanType} selected successfully `)
//                 navigate(`/PanVerification?id=${id}`)
//             })
//             .catch(error => console.error('Error fetching loan details:', error));
//     };


//     return (
//         <div className="container bgimagee">
//             <div className="row">                         
//                 <div className="col-lg-9 col-md-9 col-sm-9 col-9 mt-2">
//                             <div className="productheading">
//                                 <span><b>Products</b></span>
//                             </div>
//                 </div>
//                 <div className="col-lg-3 col-md-3 col-sm-3 col-3  mt-2">
//                 <div className='headermenu'>
//                     <Header/>
//                 </div>  
//                 </div>
//                     <div className="col-md-12">
//                     <div className='loantypesbuttons'>
//                     {products.length > 0 ? (
//                                     products.map((product, index) => (
//                                         <div className="col-md-12" key={index}>
//                                             <div className="loanbuttons text-center mb-4">
//                                                 <button onClick={() => handleLoanTypeClick(product.ourProduct)}>
//                                                 {product.ourProduct}</button>
//                                             </div>
//                                         </div>                              
//                             ))
//                         ) : (
//                             <div className="col-md-12 text-center mb-4">
//                                 <p>Loading products...</p>
//                             </div>
//                         )} 
//                     </div>
//                     </div>
//                              {/* Display selected loan type details */}
//                              {selectedLoanType && loanDetails && (
//                         <div className="loan-details mt-5">
//                             <h4>Details for {selectedLoanType}</h4>
//                             {/* <pre>{JSON.stringify(loanDetails, null, 2)}</pre> */}
//                         </div>
//                     )}
//                 </div>
        
//             {/* <div className="col-md-12">
//                 <Modal show={show} onHide={handleClose}>
//                     <Modal.Header closeButton>
//                         <Modal.Title></Modal.Title>
//                     </Modal.Header>
//                     <Modal.Body>
//                         <div className="col-md-12">
//                             <div className="modalborder">
//                                 <div className="col-md-12">
//                                     <div className="modalborderr mt-4">
//                                         <div className="col-md-12">
//                                             <div className="modalimageee text-center">
//                                                 <img src="../assets/images/popuptick.webp" alt="" width="60px" height="60px" />
//                                             </div>
//                                         </div>
//                                         <div className="col-md-12 text-center">
//                                             <div className="popuptext mt-5">
//                                                 <strong>Hey, You Definitely get Pre- Salary</strong>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </Modal.Body>
//                     <Modal.Footer></Modal.Footer>
//                 </Modal>
//             </div> */}
//         </div>
//     );
// }

// export default LoanType;


