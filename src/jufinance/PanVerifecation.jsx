
import React, { useState, useEffect } from 'react';
import "../App.css";
import { useNavigate, useLocation, NavLink } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import base_url from './api/Config';
import axios from 'axios';
import Header from './component/Header';
import { FaArrowLeft } from "react-icons/fa";
import APIPreLoader from './component/APIPreLoader';

// import PreLoader from '../../PreLoader';


function PanVerifecation() {
    const [pan, setPan] = useState("");
    const [isChecked, setIsChecked] = useState(false);
    const [showModal, setShowModal] = useState(false); // General message modal
    const [showSuccessModal, setShowSuccessModal] = useState(false); // Success message modal
    const [showMissingDetailsModal, setShowMissingDetailsModal] = useState(false);
    const [showCheckBox, setShowCheckBox] = useState(false);
    const [modalBody, setModalBody] = useState('');
    const [showError, setShowError] = useState(false);
    const [error, setError] = useState(false);
    const handleCloseError = () => setShowError(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [apiCallInProgress, setApiCallInProgress] = useState(false);
    const handleCloseModal = () => setShowModal(false);
    const handleCloseSuccessModal = () => setShowSuccessModal(false); // Close success modal
    const handleCloseMissingDetailsModal = () => setShowMissingDetailsModal(false);
    const handleCheckBox = () => setShowCheckBox(false);


    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');


    useEffect(() => {
        console.log('Inside useEffect, ID:', id); // Check if ID is logged correctly

        const getOnePermission = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                console.log(response.data);
            } catch (error) {
                console.error("Error fetching Customer data:", error);
            }
        };

        if (id) {
            getOnePermission();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);


    const handlePanChange = (e) => {
        let input = e.target.value.toUpperCase(); 
        input = input.replace(/[^A-Z0-9]/g, ''); 
    
       
        let formattedPan = input.slice(0, 5).replace(/[^A-Z]/g, ''); 
        formattedPan += input.slice(5, 9).replace(/[^0-9]/g, ''); 
        formattedPan += input.slice(9, 10).replace(/[^A-Z]/g, ''); 
    
        if (formattedPan.length <= 10) {
            setPan(formattedPan);
        }
    
        // PAN format validation
        if (/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formattedPan)) {
            console.log("Valid PAN");
        } else {
            console.log("Invalid PAN format");
        }
    };
    
    

    const handleSubmit = async () => {

        if (pan.length !== 10) {
            setError('Please enter a valid 10-digit PAN number.');
            setShowError(true);
            return;
        }

        if (!isChecked) {
            setModalBody('Please give your consent by checking the box before proceeding.');
            setShowCheckBox(true);
            return;
        }
        // Check if all required fields are filled
        if (!pan || pan.length !== 10 || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan)) {
            if (!pan || pan.length !== 10 || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan) || !isChecked) {
                setModalBody('Please fill every detail before proceeding.');
                setShowMissingDetailsModal(true);
                return;
            }
            
        }
        setApiCallInProgress(true);
        try {
            const response = await fetch(`${base_url}/api/pan/allPanDetails?applicationId=${id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ pan })
            });
            const data = await response.json();
            
            if (response.ok) {
                // Check if the response body indicates the PAN already exists
                if (data.data?.statusCodeValue === 400 && data.data?.body.includes('PAN number already exists')) {
                    setModalBody('PAN number already exists.');
                    setShowModal(true);
                } else {
                    setModalBody('PAN card verified successfully.');
                    setShowSuccessModal(true);
                    setTimeout(() => {
                        navigate(`/Address?id=${id}`);
                    }, 1000);
                }
            } else {
                console.error(data.message);
                setModalBody('Error verifying PAN: ' + data.message);
                setShowModal(true);
            }
        } catch (error) {
            console.error('Error:', error);
            setModalBody('Error verifying PAN.');
            setShowModal(true);
            setApiCallInProgress(false);
        }
    };

    return (
        <>
            <APIPreLoader apiCallInProgress={apiCallInProgress} />
            <div className="container">
                <div className="row">
                    <div className="col-md-4"></div>
                    <div className="col-md-4">
                        <div className="loginborder mt-5">
                            <div className='row'>
                                <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                    <div className='backarrow text-center mt-2'>
                                        <NavLink to={`/SelectCompany?id=${id}`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>
                                <div className='col-md-8 col-sm-8 col-8'>
                                    <div className="panverify headingweb text-justify mt-2">
                                        <span><b>Pan <span className='veryy'>Verification</span></b></span>
                                    </div>
                                </div>
                                <div className="col-md-2 col-sm-2 col-2">
                                    <div className='headernavnbar text-left mt-2 mr-2'>
                                        <Header/>
                                    </div>
                                </div>
                            </div>
                            <div className='row'>
                                <div className="pagesetup">
                                    <div className='col-md-12'>
                                        <div className='logos pt-3 mb-3 text-center'>
                                            <img src="/assets/images/PanCard.png" alt="" />
                                        </div>
                                        <div className="panno mb-3">
                                            <label>Pan Number<span className='stardesign'>*</span></label>
                                            <input type="text" id="panno" name="panno" className='movevalue' value={pan} onChange={handlePanChange} maxLength={10} onKeyPress={(event) => event.key.match(/[0-9a-zA-Z]/)} placeholder="ABCDE1234F"/>
                                        </div>
                                    </div>
                                    
                                    <div className='col-md-12'>
                                        <div className="pancheckbox mb-3">
                                            <input
                                                name="panverify"
                                                type="checkbox"
                                                id="panverify"
                                                checked={isChecked}
                                                onChange={(e) => setIsChecked(e.target.checked)}
                                            re/>
                                            <span className="panfont">Consent to the JUMFS or its Agents or Partners for verifying my PAN CARD for Loan Assessment.</span>
                                        </div>
                                    </div>
                                    <div className='col-md-12'>
                                        <div className="submittbutton mb-5">
                                            <input type="button" value="Submit" onClick={handleSubmit} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4"></div>
                </div>
            </div>

            {/* Main Modal for Alerts */}
            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header>
                    <Modal.Title></Modal.Title>
                </Modal.Header>
                <Modal.Body className='text-center'>{modalBody}</Modal.Body>
                <Modal.Footer>
                    <button name='closebutton' id='closebutton' onClick={handleCloseModal}>Close</button>
                </Modal.Footer>
            </Modal>

            {/* Modal for Success */}
            <Modal show={showSuccessModal} onHide={handleCloseSuccessModal}>
                <Modal.Header>
                    <Modal.Title></Modal.Title>
                </Modal.Header>
                <Modal.Body className='text-center'><b>{modalBody}</b></Modal.Body>
                {/* <Modal.Footer>
                    <button name='closebutton' id='closebutton' onClick={handleCloseSuccessModal}>Close</button>
                </Modal.Footer> */}
            </Modal>

            {/* Error Modal */}
            <Modal show={showError} onHide={handleCloseError} backdrop="static" keyboard={false}>
                <Modal.Header></Modal.Header>
                <Modal.Body>
                    <div className='text-center'>
                        <strong>{error}</strong>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <button id='closebutton' name='closebutton' onClick={handleCloseError}>
                        Close
                    </button>
                </Modal.Footer>
            </Modal>
            {/* Missing Details Modal */}
            <Modal show={showMissingDetailsModal} onHide={handleCloseMissingDetailsModal}>
                <Modal.Header>
                    <Modal.Title></Modal.Title>
                </Modal.Header>
                <Modal.Body className='text-center'>{modalBody}</Modal.Body>
                <Modal.Footer>
                    <button name='closebutton' id='closebutton' onClick={handleCloseMissingDetailsModal}>Close</button>
                </Modal.Footer>
            </Modal>

             {/* Missing Details Modal */}
             <Modal show={showCheckBox} onHide={handleCheckBox}>
                <Modal.Header>
                    <Modal.Title></Modal.Title>
                </Modal.Header>
                <Modal.Body className='text-left'>{modalBody}</Modal.Body>
                <Modal.Footer>
                    <button name='closebutton' id='closebutton' onClick={handleCheckBox}>Close</button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default PanVerifecation;