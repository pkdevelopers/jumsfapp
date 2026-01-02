import React, { useState, useEffect } from 'react';
import {useLocation, NavLink } from 'react-router-dom';
import axios from 'axios';
import base_url from './api/Config';
import { FaSms, FaMapMarkerAlt, FaBell, FaFolder, FaCamera, FaShieldAlt,FaArrowLeft } from "react-icons/fa";
// import {encryptId, decryptId, generateKey } from '../jufinance/api/CryptoUtils';
// import EncryptDecrypt from './EncryptDecrypt';


const Permission = () => {
    const [termsConsent, setTermsConsent] = useState(false);
    const [error, setError] = useState('');
    const location = useLocation();  
    // const [encryptedId, setEncryptedId] = useState(null);
    // const [decryptedId, setDecryptedId] = useState(null);
    // const [iv, setIv] = useState(null);  // Store IV for decryption
    // const [encryptionKey, setEncryptionKey] = useState(null);


    // Function to handle ID change, or you can extract it from URL/query params
    const useQuery = () => {
        return new URLSearchParams(location.search);
    };
    const queryParams = useQuery();
    // 
    const id = queryParams.get('id');

    // Generate encryption key once
    // useEffect(() => {
    //     const fetchKey = async () => {
    //         const key = await generateKey();
    //         setEncryptionKey(key);
    //     };
    //     fetchKey();
    // }, []);

    // // Encrypt ID when available
    // useEffect(() => {
    //     if (id && encryptionKey) {
    //         const encryptData = async () => {
    //             try {
    //                 const { encryptedData, iv } = await encryptId(id, encryptionKey);
    //                 setEncryptedId(encryptedData);
    //                 setIv(iv);  // Store IV for later decryption
    //             } catch (error) {
    //                 console.error("Error encrypting ID:", error);
    //             }
    //         };
    //         encryptData();
    //     }
    // }, [id, encryptionKey]);

    // // Decrypt ID when encrypted ID is available
    // useEffect(() => {
    //     if (encryptedId && iv && encryptionKey) {
    //         const decryptData = async () => {
    //             try {
    //                 const decryptedData = await decryptId(encryptedId, iv, encryptionKey);
    //                 setDecryptedId(decryptedData);
    //             } catch (error) {
    //                 console.error("Error decrypting ID:", error);
    //             }
    //         };
    //         decryptData();
    //     }
    // }, [encryptedId, iv, encryptionKey]);
    
    useEffect(() => {
        console.log('Inside useEffect, ID:', id); 

        const getOnePermission = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById?id=${id}`,);
                console.log(response.data);
            } catch (error) {
                console.error("Error fetching Customer data:", error);
                setError("Error fetching Customer data");
            }
        };

        if (id) {
            getOnePermission();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    const handleSubmit = () => {
        if (!termsConsent) {
          setError("Please accept the terms and conditions.");
          return;
        }
        // Add submission logic here (e.g., API call)
      };

      
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <div className="loginborder mt-5">
                            <div className="row">
                                <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                <div className='backarrow mt-2 ml-2'>
                                <NavLink to={`/Otp?id=${id}`}><FaArrowLeft/></NavLink>
                                </div>
                                </div>                             
                                    <div className="col-lg-10 col-md-10 col-sm-10 col-10">
                                        <div className="permission headingweb mt-2 text-justify">
                                            <span><b>Permission's</b></span>
                                        </div>
                                    </div>
                                    <div className="col-md-10"> 
                                    <div className="col-md-12">
                                        <div className="hiborrower mt-2">
                                            <h5><strong>Hi Borrower</strong></h5>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="jumsfl text-justify mt-2">
                                            <p>JUMSF and their partners are requesting permission to collect some information from your device to ensure transparency and prevent fraud. Providing permission for such data collection is common in many digital interactions, especially in financial services where security is paramount. Granting permission can help enhance security measures and ensure a smoother experience in transactions. If you trust JUMSF and their partners and understand the purpose of the data collection, granting permission can be beneficial. We request your acceptance and consent to the Terms of Use and Privacy Policy.</p>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-2 col-sm-2 col-2">
                                            <div className='permissionicon text-right'>
                                                <FaSms />
                                            </div>
                                        </div>
                                        <div className="col-md-10 col-sm-10 col-10">
                                            <div className="sms text-left">
                                                <span><b>SMS</b></span>
                                            </div>
                                            <div className="permissionpara text-justify">
                                                <p>We will collect and transmit your SMS log data to determine your Cash Flow, Credit, Income, OTP verification, Spending Pattern. Please grant this permission to facilitate the loan process smoothly.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-2 col-sm-2 col-2">
                                            <div className='locationicon text-right'>
                                                <FaMapMarkerAlt />
                                            </div>
                                        </div>
                                        <div className="col-md-10 col-sm-10 col-10">
                                            <div className="location text-justify">
                                                <span><b>Location</b></span>
                                            </div>
                                            <div className="permissionpara text-justify">
                                                <p>To provide Location information and application capabilities for fraud prevention, address verification, and document acceptance, please accept our Terms of Use, E-sign, and Privacy Policy.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-2 col-sm-2 col-2">
                                            <div className='permissioniconn text-right'>
                                                <FaBell />
                                            </div>
                                        </div>
                                        <div className="col-md-10 col-sm-10 col-10">
                                            <div className="pushnotification text-justify">
                                                <span><b>Push Notification</b></span>
                                            </div>
                                            <div className="permissionpara text-justify">
                                                <p>To provide customer updates on the app, offers Details, repayment due dates, financial news, and assistance on how to use the application</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-2 col-sm-2 col-2">
                                            <div className='permissionicon text-right'>
                                                <FaFolder />
                                            </div>
                                        </div>
                                        <div className="col-md-10 col-sm-10 col-10">
                                            <div className="storage text-justify">
                                                <span><b>Storage</b></span>
                                            </div>
                                            <div className="permissionpara text-justify">
                                                <p>To ensure smooth onboarding and access to our products and services, we require your permission to collect and utilize this information</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-2 col-sm-2 col-2">
                                            <div className='permissionicon text-right'>
                                                <FaCamera />
                                            </div>
                                        </div>
                                        <div className="col-md-10 col-sm-10 col-10">
                                            <div className="camera text-justify">
                                                <span><b>Camera</b></span>
                                            </div>
                                            <div className="permissionpara text-justify">
                                                <p>To ensure accurate borrower verification, we require your permission to capture your selfie and check liveness</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-2 col-sm-2 col-2">
                                            <div className='permissionicon text-right'>
                                                <FaShieldAlt />
                                            </div>
                                        </div>
                                        <div className="col-md-10 col-sm-10 col-10">
                                            <div className="metadata text-justify">
                                                <span><b>Meta Data</b></span>
                                            </div>
                                            <div className="permissionpara text-justify">
                                                <p>To ensure the trustworthiness of your device and mitigate risks, we require your permission</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="termscheckbox mt-3">
                                            <input className="check-inputtt" type="checkbox" checked={termsConsent}
                                                onChange={(e) => setTermsConsent(e.target.checked)} required />
                                            <span> I agree and Accept the consent on above mentioned permissions</span>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="loginbutton  mt-3 mb-3">
                                            {/* Pass the ID as a query parameter in the NavLink */}
                                            <NavLink to={`/SelectCompany?id=${id}`}><button onClick={handleSubmit} disabled={!termsConsent}>Submit</button></NavLink>
                                        </div>
                                    </div>
                                    {error && (
                                        <div className="col-md-12">
                                            <div className="alert alex`rt-danger">{error}</div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Permission;
