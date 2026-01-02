import React, { useState, useEffect } from 'react';
import "../App.css";
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import base_url from './api/Config';
import Modal from 'react-bootstrap/Modal';
import front_url from './api/FrontConfig';

const IncomeVerification = () => {
    const [showModal, setShowModal] = useState(false);
    const [modalMessage, setModalMessage] = useState('');
    const [mobileNo, setMobileNo] = useState('');
    const location = useLocation();

    const useQuery = () => new URLSearchParams(location.search);
    const queryParams = useQuery();
    const id = queryParams.get('id');

    const handleClose = () => {
        setShowModal(false);
    };

    useEffect(() => {
        const getOneIncomeVerification = async () => {
            try {
                if (!id) {
                    setModalMessage('ID is missing or invalid.');
                    setShowModal(true);
                    return;
                }

                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                if (response.data && response.data.mobileNo) {
                    setMobileNo(response.data.mobileNo);
                } else {
                    setModalMessage('Mobile number not found for this ID.');
                    setShowModal(true);
                }
            } catch (error) {
                setModalMessage('Error fetching customer data. Please try again later.');
                setShowModal(true);
            }
        };

        getOneIncomeVerification();
    }, [id]);

    const handleIncomeClick = async () => {
        try {
            if (!mobileNo) {
                setModalMessage('Please enter a valid mobile number.');
                return;
            }
    
            const requestBody = {
                "redirectUrl": `${front_url}/IncomeSuccess?id=${id}`
            };
    
            const consentResponse = await axios.post(`${base_url}/api/onemoney/consentHandle?id=${id}`, requestBody);
    
            if (consentResponse.status === 200 && consentResponse.data && consentResponse.data.data) {
                // Correct parsing to handle object or string
                const data = consentResponse.data.data;
                
                if (data.webRedirectionUrl) {
                    const url = data.webRedirectionUrl;
                    console.log('Redirecting to URL:', url);
                    window.location.href = url;
                } else {
                    setModalMessage("Failed to generate Income Verification URL. Please try again.");
                    setShowModal(true);
                }
            } else {
                setModalMessage("Failed to generate Income Verification URL. Please try again.");
                setShowModal(true);
            }
        } catch (error) {
            console.error('Error:', error);
            setModalMessage(`An error occurred while retrieving consent handle: ${error.response?.data?.message || error.message}`);
            setShowModal(true);
        }
    };
    
    return (
        <>
            <div className="container incomeverification">
                <div className="row">
                    <div className="col-md-12">
                        <div className="loginborder mt-5 pt-3 pb-3 mb-3">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="logos pt-3 text-center">
                                        <img src="../assets/images/onemoney.png" alt="OneMoney Logo" />
                                    </div>
                                    <div className="verifyboxxx mb-5">
                                        <div className="row">
                                            <div className="col-md-12">
                                                <div className="onemoneyconsent">
                                                    <table className="table-responsive">
                                                        <tbody>
                                                            <tr>
                                                                <th>Description</th>
                                                                <th colSpan={2}>Loan_Evaluation</th>
                                                            </tr>
                                                            <tr>
                                                                <td>Purpose</td>
                                                                <td colSpan={2}>Banking info</td>
                                                            </tr>
                                                            <tr>
                                                                <td>Consent Validity Period</td>
                                                                <td colSpan={2}>30 days</td>
                                                            </tr>
                                                            <tr>
                                                                <td>Data fetch</td>
                                                                <td colSpan={2}>Periodic</td>
                                                            </tr>
                                                            <tr>
                                                                <td>FI Data Range</td>
                                                                <td colSpan={2}>6 months</td>
                                                            </tr>
                                                            <tr>
                                                                <td rowSpan={2}>Data range</td>
                                                                <td>From</td>
                                                                <td>To</td>
                                                            </tr>
                                                            <tr>
                                                                <td>{new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                                                                <td>{new Date(new Date().setMonth(new Date().getMonth() + 6)).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                                <div className="verifyyyy text-justify">
                                                    <label className="mb-3">
                                                        I hereby provide my consent to OneMoney and JUMSF (JUMSF) to retrieve my banking and financial details for the purpose of conducting credit assessment and determining loan eligibility.
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="col-md-12">
                                                <div className="clcikhere">
                                                    <button name="proceed" id="proceedd" onClick={handleIncomeClick}>
                                                        Click Here
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <CustomModal show={showModal} handleClose={handleClose} message={modalMessage} />
                    </div>
                </div>
            </div>
        </>
    );
};

// Modal Component
const CustomModal = ({ show, handleClose, message }) => (
    <Modal show={show} onHide={handleClose}>
        <Modal.Body className="text-justify"><b>{message}</b></Modal.Body>
        <div className="text-center mt-2 mb-3">
            <button onClick={handleClose} name="modalButton" id="closebutton">Okay</button>
        </div>
    </Modal>
);

export default IncomeVerification;
