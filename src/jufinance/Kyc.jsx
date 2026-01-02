
import React, { useEffect, useState } from 'react';
import "../App.css";
import { NavLink, useLocation } from 'react-router-dom';
import Header from './component/Header';
import axios from 'axios';
import base_url from './api/Config';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { FaArrowLeft } from "react-icons/fa";


function Kyc() {
    
    const location = useLocation();
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [modalMessage, setModalMessage] = useState('');
    const [showWhydo, setShowWhydo] = useState(false);

    const useQuery = () => {
        return new URLSearchParams(location.search);
    };
    
    const queryParams = useQuery();
    const id = queryParams.get('id');


    useEffect(() => {
        console.log('Inside useEffect, ID:', id);

        const getOneKyc = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                console.log(response.data);
            } catch (error) {
                console.error("Error fetching Customer data:", error);
              
            }
        };

        if (id) {
            getOneKyc();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    const handleClose = () => {
        setShowSuccessModal(false);
        setShowErrorModal(false);
    };
    const handleDigilockerClick = async () => {
        try {
            const requestBody = {
                trans_id: "548790",
                doc_type: "426",
                action: "LINK",
                callback_vdkyc: `http://localhost:3000/DigiSuccess?id=${id}`
            };
    
            console.log('Request Body:', requestBody);
    
            const response = await axios.post(
                `${base_url}/api/digilocker/enc?applicationId=${id}`,
                requestBody,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'username': 'prod.microcare@authbridge.com',
                    },
                }
            );
    
            console.log('Response:', response.data);
    
            if (response.status === 200 && response.data.data && response.data.data.url) {
                setModalMessage("Digilocker URL generated successfully");
                window.location.href = response.data.data.url;
            } else {
                setModalMessage("Failed to generate Digilocker URL. Please try again.");
                setShowErrorModal(true);
            }
        } catch (error) {
            if (error.response) {
                console.error('Error response:', error.response.data);
            } else {
                console.error('Error:', error.message);
            }
            setModalMessage('An error occurred while generating the Digilocker URL. Please try again later.');
            setShowErrorModal(true);
        }
    };
    

    const handleCloseWhydo = () => {
        setShowWhydo(false);
    };

    // const handleShowWhydo = () =>{
    //     setShowWhydo(true);
    // }

    return (
        <>
            <div className="container kyc">
                <div className="row">
                    <div className="col-md-4"></div>
                    <div className="col-md-4">
                        <div className="loginborder mt-5 mb-5">
                        <div className='row'>
                            <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                    <div className='backarrow text-center mt-2'>
                                        <NavLink to={`/Digilocker?id=${id}`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>
                                <div className="col-md-8 col-sm-8 col-8">
                                    <div className="kycheading text-center mt-2">
                                        <span>KYC <span className='veryy'>Verification</span></span>
                                    </div>
                                </div>
                                <div className="col-md-2 col-sm-2 col-2 ">
                                    <div className='headernavbar mt-2 pr-2'>
                                        <Header />
                                    </div>
                                </div>
                            </div>
                            <div className='aadharlogos pt-3  mt-5 text-center'>
                            <img src="../assets/images/addhaar.png"  alt="" />
                        </div>
                            <div className="digilocker">
                                <div className="row">
                                    <div className="col-md-12 col-sm-12 col-12">
                                    <div className="digibutton text-center mt-5">
                                            <button onClick={handleDigilockerClick}>Proceed</button> {/* Changed to button */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="col-md-12">
                                <div className="dokyc text-center ">
                                    <span>Why we do KYC - <span onClick={handleShowWhydo} id='clickherecolor'>Click Here</span></span> 
                                </div>
                            </div> */}
                        </div>
                    </div>
                    <div className="col-md-4"></div>
                </div>
            </div>

            <Modal show={showWhydo} onHide={handleCloseWhydo} backdrop="static" keyboard={false}>
                <Modal.Body>
                    <div className='text-justify'>
                        <strong>KYC is done to verify customer identity, comply with regulations, manage risks, prevent fraud, and combat financial crimes like money laundering.</strong>
                    </div>
                    <div className='text-center mt-5'>
                    <button name='okaybutton'id='okaybutton' onClick={handleCloseWhydo}>Okay</button>
                    </div>
                </Modal.Body>             
            </Modal>
        {/* Success Modal */}
        <SuccessModal show={showSuccessModal} handleClose={handleClose} message={modalMessage} />

{/* Error Modal */}
<ErrorModal show={showErrorModal} handleClose={handleClose} message={modalMessage} />
</>
);
};

const SuccessModal = ({ show, handleClose, message }) => (
<Modal show={show} onHide={handleClose}>
<Modal.Header closeButton>
<Modal.Title>Success</Modal.Title>
</Modal.Header>
<Modal.Body className='text-justify'>{message}</Modal.Body>
<Modal.Footer>
<Button variant="primary" onClick={handleClose}>
    Close
</Button>
</Modal.Footer>
</Modal>
);

const ErrorModal = ({ show, handleClose, message }) => (
<Modal show={show} onHide={handleClose}>
<Modal.Header closeButton>
<Modal.Title>Error</Modal.Title>
</Modal.Header>
<Modal.Body className='text-justify'>{message}</Modal.Body>
<Modal.Footer>
<Button variant="danger" onClick={handleClose}>
    Close
</Button>
</Modal.Footer>
</Modal>
);
export default Kyc;
