import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import base_url from './api/Config';
import Modal from 'react-bootstrap/Modal';
import axios from 'axios';
// import { AES } from 'crypto-js';


const Otp = () => {
    const { state } = useLocation();
    const mobileNo = state?.mobileNo || '';
    const [timer, setTimer] = useState(90);
    const [resendDisabled, setResendDisabled] = useState(true);
    const [otp, setOtp] = useState('');
    const [showError, setShowError] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showResend, setShowResend] = useState(false);
    const [error, setError] = useState('');
    const location = useLocation();
    const navigate = useNavigate();
 

    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer(timer - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            setResendDisabled(false);
        }
    }, [timer]);

    const handleResendOtp = () => {
        setTimer(90);
        setResendDisabled(true);

        const data = {
            mobileNo: mobileNo,
            otp: otp,
        };

        axios.post(`${base_url}/api/login/otp/generate`, data, {
            headers: {
                Authorization: 'Bearer 20986|uX6mOY1dwNONSy4vQnR6IUa0q8l7Mf4PHN9zPtbl',
                'Content-Type': 'application/json',
            },
        })
        .then(response => {
            setShowResend(true);
        })
        .catch(() => {
            setShowError(true);
        });
    };

    useEffect(() => {
        console.log('Inside useEffect, ID:', id); 

        const getOnePermission = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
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

    useEffect(() => {
        axios.get(`${base_url}/api/user/findMobileNum?mobileNum=${mobileNo}`)
          .then(response => {
            const id = response.data[0].id;
            // setUserId(id);
            console.log('User ID:', id);
          })
          .catch(error => {
            console.error('Error:', error);
          });
      }, [mobileNo]);

      const handleLogin = () => {
        const data = {
            mobileNo: mobileNo.toString(),
            otp: otp.toString(),
        };
    
        axios.post(`${base_url}/api/login/otp/verifyLogin`, data, {
            headers: {
                'Content-Type': 'application/json',
            },
        })
        .then(response => {
            setShowSuccess(true);
    
            // Fetch ID immediately after login
            axios.get(`${base_url}/api/user/findMobileNum?mobileNum=${mobileNo}`)
                .then(findMobileResponse => {
                    const id = findMobileResponse.data[0]?.id; // Extract ID
                    
                    if (!id) {
                        console.error('User ID is null or undefined');
                        return;
                    }
    
                    // Encrypt the user ID
                            // Fetch user status and navigate accordingly
                            axios.get(`${base_url}/api/detailsMatch/statusByMobile?mobileNum=${mobileNo}`)
                                .then(statusResponse => {
                                    const status = statusResponse.data.status;
    
                                    switch (status) {
                                        case "User Registered":
                                            navigate(`/Permission?id=${id}`);
                                            break;
                                        case "Pan Verified":
                                            navigate(`/Address?id=${id}`);
                                            break;
                                        case "Credit check":
                                            navigate(`/TransUnion?id=${id}`);
                                            break;
                                        case "CompleteDigiLocker":
                                            navigate(`/Selfie?id=${id}`);
                                            break;
                                        default:
                                            navigate(`/Permission?id=${id}`); // Default case
                                    }
                                })
                                .catch(statusError => {
                                    console.error('Error fetching user status:', statusError);
                                });
                        })
                        .catch(hashError => {
                            console.error('Error encrypting user ID:', hashError);
                        });
                })
                .catch(findMobileError => {
                    console.error('Error fetching user ID:', findMobileError);
                })
        .catch(() => {
            setShowError(true);
        });
    };
    
    
    const handleCloseResend = () => {
        setShowResend(false);
    };
    const handleCloseSuccess = () => {
        setShowSuccess(false);
    };

    const handleCloseError = () => {
        setShowError(false);
    };

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12 col-12">
                    <div className="loginborder mt-5 mb-3">
                        
                        <div className="col-md-12">
                            <div className="login text-justify">
                                <span>OTP</span>
                                <h6>Sign in to continue</h6>
                            </div>
                        </div>
                        <div className="col-md-12" style={{display:'none'}}>
                            <div className="mobilenum mt-3 mb-2">
                                <label>Mobile Number<span className='stardesign'>*</span></label>
                                <input type="text"
                                    id="mobileno"
                                    name="mobileno"
                                    value={mobileNo}
                                    readOnly
                                     />
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="mobilenum mt-3 mb-2">
                                <label>OTP<span className='stardesign'>*</span></label>
                                <input type="password" minLength="6"
                                    maxLength="6"
                                    id="otpp"
                                    name="otpp"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="text-right mt-3 mb-2 resendbutton">
                                <label>{timer > 0 ? `Resend in ${timer}s ` : ' '}</label>
                                <button onClick={handleResendOtp} disabled={resendDisabled}>
                                    <b>Resend OTP</b>
                                </button>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="loginbutton mb-5 mt-5">
                                <button onClick={handleLogin}>
                                    Log in
                                </button>
                            </div>
                        </div>

                        {error && (
                                        <div className="col-md-12" style={{display:'none'}}>
                                            <div className="alert alex`rt-danger">{error}</div>
                                        </div>
                                    )}
                    </div>
                </div>
                <div className="col-md-4">
                </div>
            </div>

            {/* Success Modal */}
            <Modal show={showResend} onHide={handleCloseResend} backdrop="static" keyboard={false}>
                <Modal.Header></Modal.Header>
                <Modal.Body>
                    <div className='text-center'>
                        <strong>OTP sent successfully</strong>
                    </div>
                    <div className='text-center mt-5'>
                    <button name='okaybutton'id='okaybutton' onClick={handleCloseResend}>Okay</button>
                    </div>
                </Modal.Body>             
            </Modal>

            <Modal show={showSuccess} onHide={handleCloseSuccess} backdrop="static" keyboard={false}>
                <Modal.Header></Modal.Header>
                <Modal.Body>
                    <div className='text-center'>
                        <strong>OTP Verified successfully</strong>
                    </div>
                    <div className='text-center mt-5'>
                    {/* <button name='okaybutton'id='okaybutton' onClick={handleCloseSuccess}></button> */}
                    </div>
                </Modal.Body>             
            </Modal>
            {/* Error Modal */}
            <Modal show={showError} onHide={handleCloseError} backdrop="static" keyboard={false}>
                <Modal.Header>
                    <Modal.Title></Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className='text-center'>
                        <strong>Invalid OTP. Please Try Again</strong>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <button name='errorbutton' id='closebutton' onClick={handleCloseError}>Close</button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default Otp;
