// import React, { useState } from 'react';
// import "../App.css";
// import { useNavigate, NavLink, useLocation } from 'react-router-dom';
// import base_url from './api/Config';
// import Header from './component/Header';
// import { FaArrowLeft } from "react-icons/fa";
// import { Modal } from 'react-bootstrap';
// import axios from 'axios';
// import Cookies from 'js-cookie';

// function Bankdetail() {
//     const navigate = useNavigate();
//     const location = useLocation();
//     const queryParams = new URLSearchParams(location.search);
//     const applicationId = queryParams.get('applicationId');

//     const [ifscCode, setIfscCode] = useState('');
//     const [accountNumber, setAccountNumber] = useState('');
//     const [bankName, setBankName] = useState('');
//     const [isChecked, setIsChecked] = useState(false);
//     const [showWhydo, setShowWhydo] = useState(false);

//     const token = Cookies.get('authToken'); // Token from cookies

//     const handleIfscChange = (e) => {
//         const value = e.target.value.toUpperCase();
//         setIfscCode(value);

//         if (value.length === 11) {
//             fetchBankName(value);
//         }
//     };

//     const fetchBankName = async (ifsc) => {
//         try {
//             const response = await axios.get(`https://ifsc.razorpay.com/${ifsc}`);
//             setBankName(response.data.BANK || '');
//         } catch (error) {
//             console.error('Invalid IFSC code or API error', error);
//             setBankName('');
//         }
//     };

//     const handleFormSubmit = async (e) => {
//         e.preventDefault();

//         if (!token) {
//             alert('Session expired! Please login again.');
//             return;
//         }

//         if (!applicationId) {
//             console.error('Application ID not found in URL');
//             alert('Application ID missing.');
//             return;
//         }

//         if (!isChecked) {
//             alert("Please agree to the terms before proceeding.");
//             return;
//         }

//         const payload = {
//             accountNumber,
//             ifscCode,
//             bankName
//         };

//         try {
//             const response = await axios.post(
//                 `${base_url}/api/account/updateAddAccount?applicationId=${applicationId}`,
//                 payload,
//                 {
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${token}`,
//                     },
//                 }
//             );
//             console.log('Success:', response.data);
//             alert('Bank details updated successfully!');
//             navigate(`/Employmentdetails?applicationId=${applicationId}`);
//         } catch (error) {
//             console.error('Error updating bank details:', error);
//             alert('Something went wrong. Please try again.');
//         }
//     };

//     const handleShowWhydo = () => setShowWhydo(true);
//     const handleCloseWhydo = () => setShowWhydo(false);
    

//     return (
//         <>
//             <div className="container">
//                 <div className="row">
//                     <div className="col-md-4"></div>
//                     <div className="col-md-4 mt-2 mb-5">
//                         <div className="loginborder mt-5 mb-5">
//                             <div className="row">
//                                 <div className="col-2 text-center mt-2">
//                                     {/* <NavLink to={`/Address?applicationId=${applicationId}`} className="backarrow">
//                                         <FaArrowLeft />
//                                     </NavLink> */}
//                                  <NavLink to={`/CustomerList`}><FaArrowLeft /></NavLink>
//                                 </div>
//                                 <div className="col-8 text-center mt-2">
//                                     <div className="professionalheading">
//                                         <span>Bank <span className='veryy'>Details</span></span>
//                                     </div>
//                                 </div>
//                                 <div className="col-2 text-end mt-2">
//                                     <Header />
//                                 </div>
//                             </div>

//                             <form onSubmit={handleFormSubmit}>
//                                 <div className="col-md-12">
//                                     <div className="bankkdetails mt-3">
//                                         <label>IFSC Code<span className='stardesign'>*</span></label>
//                                         <input
//                                             type="text"
//                                             inputMode="text"  // <-- This is important for mobile keyboard
//                                             id="ifscCode"
//                                             name="ifscCode"
//                                             className='movevalue'
//                                             value={ifscCode}
//                                             onChange={handleIfscChange}
//                                             maxLength="11"
//                                             required
//                                             style={{ textTransform: 'uppercase' }}
//                                         />

//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="bankkdetails mt-1">
//                                         <label>Account Number<span className='stardesign'>*</span></label>
//                                         <input
//                                             type="text"
//                                             className='movevalue'
//                                             id="accountNumber"
//                                             name="accountNumber"
//                                             value={accountNumber}
//                                             onChange={(e) => setAccountNumber(e.target.value)}
//                                             pattern="[0-9]*"
//                                             required
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="bankkdetails mt-1">
//                                         <label>Bank Name<span className='stardesign'>*</span></label>
//                                         <input
//                                             type="text"
//                                             className='movevalue'
//                                             id="bankName"
//                                             name="bankName"
//                                             value={bankName}
//                                             readOnly
//                                             required
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="iagreecheckbox text-justify mt-3">
//                                         <input
//                                             className="check-inputtt"
//                                             type="checkbox"
//                                             checked={isChecked}
//                                             onChange={(e) => setIsChecked(e.target.checked)}
//                                             required
//                                         />
//                                         <strong> I agree and confirm this account number belongs to me and agree to disburse the loan amount to this account.</strong>
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="loginbutton mb-5 mt-5">
//                                         <button type="submit">Proceed</button>
//                                     </div>
//                                 </div>

//                                 <div className="col-md-12">
//                                     <div className="whywetakeaccntno text-center mt-3 mb-2">
//                                         <span>Why we take account number - <span onClick={handleShowWhydo} id='clickherecolor'>Click Here</span></span>
//                                     </div>
//                                 </div>
//                             </form>
//                         </div>
//                     </div>
//                     <div className="col-md-4"></div>
//                 </div>
//             </div>

//             {/* Modal for why we take account number */}
//             <Modal show={showWhydo} onHide={handleCloseWhydo} backdrop="static" keyboard={false}>
//                 <Modal.Body>
//                     <div className='text-justify'>
//                         <strong>Account numbers are collected to facilitate payment processing, verify banking details, prevent fraud, enable direct deposits, and link customers to their financial activities.</strong>
//                     </div>
//                     <div className='text-center mt-5'>
//                         <button name='okaybutton' id='okaybutton' onClick={handleCloseWhydo}>Okay</button>
//                     </div>
//                 </Modal.Body>
//             </Modal>
//         </>
//     );
// }

// export default Bankdetail;


import React, { useState } from 'react';
import "../App.css";
import { useNavigate, NavLink, useLocation } from 'react-router-dom';
import base_url from './api/Config';
import Header from './component/Header';
import { FaArrowLeft } from "react-icons/fa";
import { Modal } from 'react-bootstrap';
import axios from 'axios';
import Cookies from 'js-cookie';

function Bankdetail() {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const applicationId = queryParams.get('applicationId');

    const [ifscCode, setIfscCode] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [bankName, setBankName] = useState('');
    const [isChecked, setIsChecked] = useState(false);
    const [showWhydo, setShowWhydo] = useState(false);

    const [isVerified, setIsVerified] = useState(false);
    const [verifying, setVerifying] = useState(false);
    const [verifyMessage, setVerifyMessage] = useState('');

    const token = Cookies.get('authToken'); // Token from cookies

    const handleIfscChange = (e) => {
        const value = e.target.value.toUpperCase();
        setIfscCode(value);

        if (value.length === 11) {
            fetchBankName(value);
        }
    };

    const fetchBankName = async (ifsc) => {
        try {
            const response = await axios.get(`https://ifsc.razorpay.com/${ifsc}`);
            setBankName(response.data.BANK || '');
        } catch (error) {
            console.error('Invalid IFSC code or API error', error);
            setBankName('');
        }
    };

    const handleVerifyBank = async () => {
        if (!accountNumber || !ifscCode) {
            alert("Please enter Account Number and IFSC Code first.");
            return;
        }

        setVerifying(true);
        setVerifyMessage('');

        try {
            const response = await axios.post(
                `${base_url}/api/bank/verify?accountNumber=${accountNumber}&ifsc=${ifscCode}`,
                {},
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            console.log("Bank verification response:", response.data);

            setIsVerified(true);
            setVerifyMessage("Bank account verified successfully!");
        } catch (error) {
            console.error("Bank verification failed:", error.response?.data || error.message);
            setIsVerified(false);
            setVerifyMessage("Bank verification failed! Please check account number and IFSC.");
        } finally {
            setVerifying(false);
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        if (!isVerified) {
            alert("Bank account must be verified before saving.");
            return;
        }

        if (!isChecked) {
            alert("Please agree to the terms before proceeding.");
            return;
        }

        const payload = {
            accountNumber,
            ifscCode,
            bankName
        };

        try {
            const response = await axios.post(
                `${base_url}/api/account/updateAddAccount?applicationId=${applicationId}`,
                payload,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                }
            );
            console.log('Bank details saved:', response.data);
            alert('Bank details updated successfully!');
            navigate(`/Employmentdetails?applicationId=${applicationId}`);
        } catch (error) {
            console.error('Error saving bank details:', error);
            alert('Something went wrong. Please try again.');
        }
    };

    const handleShowWhydo = () => setShowWhydo(true);
    const handleCloseWhydo = () => setShowWhydo(false);

    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-md-4"></div>
                    <div className="col-md-4 mt-2 mb-5">
                        <div className="loginborder mt-5 mb-5">
                            <div className="row">
                                <div className="col-2 text-center mt-2">
                                    <NavLink to={`/CustomerList`}><FaArrowLeft /></NavLink>
                                </div>
                                <div className="col-8 text-center mt-2">
                                    <div className="professionalheading">
                                        <span>Bank <span className='veryy'>Details</span></span>
                                    </div>
                                </div>
                                <div className="col-2 text-end mt-2">
                                    <Header />
                                </div>
                            </div>

                            <form onSubmit={handleFormSubmit}>
                                {/* IFSC Code */}
                                <div className="col-md-12">
                                    <div className="bankkdetails mt-3">
                                        <label>IFSC Code<span className='stardesign'>*</span></label>
                                        <input
                                            type="text"
                                            inputMode="text"
                                            id="ifscCode"
                                            name="ifscCode"
                                            className='movevalue'
                                            value={ifscCode}
                                            onChange={handleIfscChange}
                                            maxLength="11"
                                            required
                                            style={{ textTransform: 'uppercase' }}
                                            disabled={isVerified}
                                        />
                                    </div>
                                </div>

                                {/* Account Number */}
                                <div className="col-md-12">
                                    <div className="bankkdetails mt-1">
                                        <label>Account Number<span className='stardesign'>*</span></label>
                                        <input
                                            type="text"
                                            className='movevalue'
                                            id="accountNumber"
                                            name="accountNumber"
                                            value={accountNumber}
                                            onChange={(e) => setAccountNumber(e.target.value)}
                                            pattern="[0-9]*"
                                            required
                                            disabled={isVerified}
                                        />
                                    </div>
                                </div>

                                {/* Bank Name */}
                                <div className="col-md-12">
                                    <div className="bankkdetails mt-1">
                                        <label>Bank Name<span className='stardesign'>*</span></label>
                                        <input
                                            type="text"
                                            className='movevalue'
                                            id="bankName"
                                            name="bankName"
                                            value={bankName}
                                            readOnly
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Verify Button */}
                                {!isVerified && (
                                    <div className="col-md-12 mt-2">
                                        <button
                                            type="button"
                                            onClick={handleVerifyBank}
                                            disabled={verifying || !accountNumber || !ifscCode}
                                            className='btn btn-primary w-100'
                                        >
                                            {verifying ? "Verifying..." : "Verify Bank Account"}
                                        </button>
                                        {verifyMessage && <div className='text-center mt-2'>{verifyMessage}</div>}
                                    </div>
                                )}

                                {/* Terms Checkbox */}
                                {isVerified && (
                                    <div className="col-md-12">
                                        <div className="iagreecheckbox text-justify mt-3">
                                            <input
                                                className="check-inputtt"
                                                type="checkbox"
                                                checked={isChecked}
                                                onChange={(e) => setIsChecked(e.target.checked)}
                                                required
                                            />
                                            <strong> I agree and confirm this account number belongs to me and agree to disburse the loan amount to this account.</strong>
                                        </div>
                                    </div>
                                )}

                                {/* Submit Button */}
                                {isVerified && (
                                    <div className="col-md-12">
                                        <div className="loginbutton mb-5 mt-5">
                                            <button type="submit">Proceed</button>
                                        </div>
                                    </div>
                                )}

                                <div className="col-md-12">
                                    <div className="whywetakeaccntno text-center mt-3 mb-2">
                                        <span>Why we take account number - <span onClick={handleShowWhydo} id='clickherecolor'>Click Here</span></span>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="col-md-4"></div>
                </div>
            </div>

            {/* Modal for why we take account number */}
            <Modal show={showWhydo} onHide={handleCloseWhydo} backdrop="static" keyboard={false}>
                <Modal.Body>
                    <div className='text-justify'>
                        <strong>Account numbers are collected to facilitate payment processing, verify banking details, prevent fraud, enable direct deposits, and link customers to their financial activities.</strong>
                    </div>
                    <div className='text-center mt-5'>
                        <button name='okaybutton' id='okaybutton' onClick={handleCloseWhydo}>Okay</button>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default Bankdetail;

