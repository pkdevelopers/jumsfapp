import React, { useState, useEffect } from 'react';
import "../App.css";
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import Header from './component/Header';
import axios from 'axios';
import base_url from './api/Config';
import { FaArrowLeft } from "react-icons/fa";
import { Modal } from 'react-bootstrap';

const Selfie = () => {
    const [error, setError] = useState(''); // State for managing errors
    const [showWhydo, setShowWhydo] = useState(false); // State for the Why Do modal
    const [selfie, setSelfie] = useState(null); // State for storing the selected selfie i  const [showModal, setShowModal] = useState(false); // State for showing error modal
    const [uploadError, setUploadError] = useState(false); // State for tracking upload errors
    const location = useLocation();
    const navigate = useNavigate();
    const [selfiePreview, setSelfiePreview] = useState(null); // Base64 for preview

    const useQuery = () => {
        return new URLSearchParams(location.search);
    };
    const queryParams = useQuery();
    const id = queryParams.get('id');


    // Fetch application details based on ID
    useEffect(() => {
        console.log('Inside useEffect, ID:', id);
        const getSelfie = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                console.log(response.data);
            } catch (error) {
                console.error("Error fetching Customer data:", error);
                setError("Error fetching Customer data");
            }
        };
        if (id) {
            getSelfie();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    // Handle uploading the selfie
    // const handleSelfie = async () => {


    //     if (!selfie) {
    //         setUploadError(true); // Show error modal if no selfie is selected
    //     } else {
    //         try {
    //             navigate(`/Digilocker?id=${id}`);
    //         } catch {
    //             console.error("Error fetching Selfie", error);
    //             setError("Error fetching Selfie");
    //         }
    //     }
    // };

    const handleSelfie = async () => {
        if (!selfie) {
            setUploadError(true);
        } else {
            try {
                const formData = new FormData();
                formData.append('file', selfie); // Correct key name

                const response = await axios.post(
                    `${base_url}/api/user/uploadSelfie`,
                    formData,
                    {
                        params: { id },
                    }
                );

                if (response.status === 200) {
                    console.log('Selfie uploaded successfully');
                    navigate(`/Digilocker?id=${id}`);
                } else {
                    setError('Error uploading selfie. Please try again.');
                }
            } catch (error) {
                console.error('Error uploading selfie:', error);
                setError('Error uploading selfie. Please try again.');
            }
        }
    };




    // const handleSelfie = async () => {
    //     if (!selfie) {
    //         setUploadError(true); // Show error modal if no selfie is selected
    //     } else {
    //         try {
    //             const formData = new FormData();
    //             formData.append('file', selfie); // ✅ Correctly append the file

    //             // Debug FormData to ensure the file is appended correctly
    //             for (let [key, value] of formData.entries()) {
    //                 console.log(`${key}:`, value);
    //             }

    //             // API call to upload the selfie
    //             const response = await axios.post(`${base_url}/api/user/uploadSelfie`, formData, {
    //                 params: { id },
    //                 headers: {
    //                     'Content-Type': 'multipart/form-data',
    //                 },
    //             });

    //             if (response.status === 200) {
    //                 console.log('Selfie uploaded successfully');
    //                 navigate(`/Digilocker?id=${id}`);
    //             } else {
    //                 setError('Error uploading selfie. Please try again.');
    //             }
    //         } catch (error) {
    //             console.error('Error uploading selfie:', error);
    //             setError('Error uploading selfie. Please try again.');
    //         }
    //     }
    // };

    // Handle closing the WhyDo modal
    const handleCloseWhydo = () => {
        setShowWhydo(false);
    };

    // Handle opening the WhyDo modal
    const handleShowWhydo = () => {
        setShowWhydo(true);
    };

    // const handleFileChange = (e) => {
    //     if (e.target.files && e.target.files[0]) {
    //         const selectedFile = e.target.files[0];
    //         const reader = new FileReader();

    //         reader.onload = (e) => {
    //             setSelfie(e.target.result); 
    //         };

    //         reader.readAsDataURL(selectedFile); 
    //     }
    // };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];

            // ✅ Set the file object for upload
            setSelfie(selectedFile);

            // ✅ Read the file and generate a base64 URL for preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setSelfiePreview(e.target.result); // ✅ Set the preview separately
            };

            reader.readAsDataURL(selectedFile); // Convert the file to a data URL
        }
    };


    // const handleFileChange = (e) => {
    //     if (e.target.files && e.target.files[0]) {
    //         setSelfie(e.target.files[0]); // ✅ Store the file, not base64
    //     }
    // };

    // const handleFileChange = (e) => {
    //     if (e.target.files && e.target.files[0]) {
    //         const selectedFile = e.target.files[0];
    //         setSelfie(selectedFile); // ✅ Store the file

    //         // Convert file to data URL for preview
    //         const reader = new FileReader();
    //         reader.onload = (event) => {
    //             setSelfiePreview(event.target.result); // Show image preview
    //         };
    //         reader.readAsDataURL(selectedFile);
    //     }
    // };



    // Close the upload error modal
    const handleCloseUploadError = () => {
        setUploadError(false);
    };

    return (
        <>
            <div className="container ">
                <div className="row ">
                    <div className="col-md-4"></div>
                    <div className="col-md-4 Selfie">
                        <div className="loginborder mt-3 mb-3">
                            <div className='row'>
                                <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                    <div className='backarrow text-center mt-2'>
                                        <NavLink to={`/TransUnion?id=${id}`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>
                                <div className='col-md-8 col-sm-8 col-8'>
                                    <div className="selfie text-center mt-2">
                                        <span>Selfie</span>
                                    </div>
                                </div>
                                <div className="col-md-2 col-sm-2 col-2">
                                    <div className='headernavbar text-left mt-2 mr-2'>
                                        <Header />
                                    </div>
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col-md-12'>
                                    <div className='capturee text-center'>
                                        <label htmlFor="capture" className="btn btn-large photogal mt-4">
                                            {selfiePreview ? (
                                                <img src={selfiePreview} alt="Selfie" width="160px" height="160px" />
                                            ) : (
                                                <img src="/assets/images/selfiebgimage.png" alt="Default Selfie" width="160px" height="160px" />
                                            )}
                                        </label>
                                        <input type="file" name="capture" id="capture" className="hide" onChange={handleFileChange} />
                                    </div>

                                </div>
                                <div className='col-md-12'>
                                    <div className='uploadbutton mt-2 text-center'>
                                        <button name="uploadselfiebutton" id="uploadselfiebutton" onClick={handleSelfie}>Upload</button>
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="whywecapture text-center mt-5 mb-3">
                                        <span>Why we Capture Selfie - <span onClick={handleShowWhydo} id='clickherecolor'>Click Here</span></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {error && (
                        <div className="col-md-12">
                            <div className="alert alert-danger">{error}</div>
                        </div>
                    )}
                    <div className="col-md-4"></div>
                </div>
            </div>

            {/* Why Do We Capture Selfie Modal */}
            <Modal show={showWhydo} onHide={handleCloseWhydo} backdrop="static" keyboard={false}>
                <Modal.Body>
                    <div className='text-justify'>
                        <strong>Capturing a selfie helps verify identity, prevent fraud, enhance security, enable real-time verification, and create a more personalized customer experience.</strong>
                    </div>
                    <div className='text-center mt-5'>
                        <button name='okaybutton' id='okaybutton' onClick={handleCloseWhydo}>Okay</button>
                    </div>
                </Modal.Body>
            </Modal>

            {/* Upload Error Modal */}
            <Modal show={uploadError} onHide={handleCloseUploadError} backdrop="static" keyboard={false}>
                <Modal.Body>
                    <div className="text-center">
                        <strong>Please select a selfie before proceeding!</strong>
                    </div>
                    <div className="text-center mt-3">
                        <button name="closeErrorModal" id='okaybutton' onClick={handleCloseUploadError}>Close</button>
                    </div>
                </Modal.Body>
            </Modal>
            {/* Why Do We Capture Selfie Modal */}
            <Modal show={showWhydo} onHide={handleCloseWhydo}>
                <Modal.Header closeButton>
                    <Modal.Title>Why We Capture Selfie</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>We capture a selfie to verify your identity and ensure security.</p>
                </Modal.Body>
                <Modal.Footer>
                    <button className="btn btn-secondary" onClick={handleCloseWhydo}>
                        Close
                    </button>
                </Modal.Footer>
            </Modal>

        </>
    );
}

export default Selfie;
