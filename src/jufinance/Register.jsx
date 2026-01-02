import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import Cookies from 'js-cookie';
import axios from 'axios';
import base_url from './api/Config';

const Register = () => {
    // State for form inputs
    const token = Cookies.get('authToken');
    const [name, setName] = useState('');
    const [mobileNo, setMobileNo] = useState('');
    const [email, setEmail] = useState('');
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('');
    const [maritalStatus, setMaritalStatus] = useState('');
    const [panNumber, setPanNumber] = useState('');
    const [aadhaarNumber, setAadhaarNumber] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [matchScoreSelfie, setMatchScoreSelfie] = useState('');
    const [cKycId, setCKycId] = useState('');
    const [spouseName, setSpouseName] = useState('');
    const [pinCode, setPinCode] = useState('');
    const [loanAmount, setLoanAmount] = useState('');
    const [loanType, setLoanType] = useState('');
    const [loanGroup, setLoanGroup] = useState('');
    const [updatesConsent, setUpdatesConsent] = useState(false);
    const [termsConsent, setTermsConsent] = useState(false);
    const [panLoading, setPanLoading] = useState(false);

    // State for API status and errors
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [applicationId, setApplicationId] = useState(''); // Added for applicationId

    const navigate = useNavigate();
    const [disableForm, setDisableForm] = useState(false);
    const [readOnlyFields,] = useState({
        name: false,
        dob: false,
        gender: false,
        aadhaarNumber: false,
    });


    const allowOnlyNumbers = (e) => {
        if (!/[0-9]/.test(e.key)) {
            e.preventDefault();
        }
    };

    const allowAlphaNumeric = (e) => {
        if (!/[a-zA-Z0-9]/.test(e.key)) {
            e.preventDefault();
        }
    };

    const allowOnlyAlphabetsAndSpace = (e) => {
        if (!/^[a-zA-Z\s]*$/.test(e.key)) {
            e.preventDefault();
        }
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        // ===== NAME VALIDATION =====
        if (!name.trim()) {
            setError('Please enter your Name.');
            setShowErrorModal(true);
            return;
        }

        // ===== EMAIL VALIDATION =====
        if (!email.trim()) {
            setError('Please enter your Email.');
            setShowErrorModal(true);
            return;
        }
        if (!validateEmail(email)) {
            setError('Please enter a valid Email address.');
            setShowErrorModal(true);
            return;
        }

        // ===== MOBILE VALIDATION =====
        if (!mobileNo.trim()) {
            setError('Please enter your Mobile Number.');
            setShowErrorModal(true);
            return;
        }
        if (mobileNo.length !== 10) {
            setError('Mobile Number must be 10 digits.');
            setShowErrorModal(true);
            return;
        }

        // ===== DOB & AGE VALIDATION =====
        if (!dob) {
            setError('Please enter your Date of Birth.');
            setShowErrorModal(true);
            return;
        }
        const today = new Date();
        const birthDate = new Date(dob);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        if (age < 18 || age > 55) {
            setError('You are not eligible. Age must be between 18 and 55 years.');
            setShowErrorModal(true);
            return;
        }

        // ===== GENDER VALIDATION =====
        if (!gender) {
            setError('Please select your Gender.');
            setShowErrorModal(true);
            return;
        }

        // ===== MARITAL STATUS VALIDATION =====
        if (!maritalStatus) {
            setError('Please select your Marital Status.');
            setShowErrorModal(true);
            return;
        }

        // ===== SPOUSE NAME VALIDATION (if Married) =====
        if (maritalStatus === '2' && !spouseName.trim()) {
            setError('Please enter your Spouse Name.');
            setShowErrorModal(true);
            return;
        }

        // ===== PAN VALIDATION =====
        if (!panNumber.trim()) {
            setError('Please enter your PAN Number.');
            setShowErrorModal(true);
            return;
        }
        if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber.toUpperCase())) {
            setError('PAN Number format is invalid.');
            setShowErrorModal(true);
            return;
        }

        // ===== AADHAAR VALIDATION =====
        if (!aadhaarNumber.trim()) {
            setError('Please enter your Aadhaar Number.');
            setShowErrorModal(true);
            return;
        }
        // if (aadhaarNumber.length !== 12) {
        //     setError('Aadhaar Number must be 12 digits.');
        //     setShowErrorModal(true);
        //     return;
        // }

        if (aadhaarNumber.length < 4 || aadhaarNumber.length > 12) {
            setError('Aadhaar Number must be between 4 and 12 digits.');
            setShowErrorModal(true);
            return;
        }

        // ===== FATHER NAME VALIDATION =====
        if (!fatherName.trim()) {
            setError('Please enter your Father Name.');
            setShowErrorModal(true);
            return;
        }

        // ===== PIN CODE VALIDATION =====
        if (!pinCode.trim()) {
            setError('Please enter your Pin Code.');
            setShowErrorModal(true);
            return;
        }
        if (pinCode.length !== 6) {
            setError('Pin Code must be 6 digits.');
            setShowErrorModal(true);
            return;
        }

        // ===== LOAN AMOUNT VALIDATION =====
        if (!loanAmount.trim()) {
            setError('Please enter Loan Amount.');
            setShowErrorModal(true);
            return;
        }

        // ===== LOAN TYPE VALIDATION =====
        if (!loanType) {
            setError('Please select Loan Type.');
            setShowErrorModal(true);
            return;
        }

        // ===== LOAN GROUP VALIDATION =====
        if (!loanGroup) {
            setError('Please select Loan Group.');
            setShowErrorModal(true);
            return;
        }

        // ===== CONSENT CHECK =====
        if (!updatesConsent) {
            setError('Please agree to receive updates.');
            setShowErrorModal(true);
            return;
        }
        if (!termsConsent) {
            setError('Please accept the Terms and Conditions & Privacy Policy.');
            setShowErrorModal(true);
            return;
        }

        // ===== SUBMIT DATA =====
        setLoading(true);
        setError('');

        const customerData = {
            partnerId: "444",
            borrowerName: name,
            mobileNumber: mobileNo,
            email: email,
            dob: dob,
            gender: gender,
            maritalStatus: maritalStatus,
            panNumber: panNumber.toUpperCase(),
            aadhaarNumber: aadhaarNumber,
            fatherName: fatherName,
            matchScoreSelfie: matchScoreSelfie ? parseInt(matchScoreSelfie, 10) : null,
            cKycId: cKycId ? parseInt(cKycId, 10) : null,
            spouseName: maritalStatus === '2' ? spouseName : null,
            pinCode: pinCode,
            loanAmount: loanAmount,
            loanType: loanType,
            loanGroup: loanGroup,
            updatesConsent: updatesConsent,
            termsConsent: termsConsent,
        };

        try {
            const response = await axios.post(`${base_url}/api/customer/addCustomerData`, customerData, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            console.log('Registration successful:', response.data);
            setApplicationId(response.data.applicationId);
            setLoading(false);
            setShowSuccessModal(true);
        } catch (error) {
            console.error('Registration failed:', error.response ? error.response.data : error.message);

            let backendMessage = 'Registration failed. Please try again.';

            if (error.response && error.response.data) {
                const data = error.response.data;

                // Agar backend "errors" array bhej raha hai
                if (Array.isArray(data.errors)) {
                    backendMessage = data.errors.join('\n'); // newline ke sath
                }
                // Agar backend string message bhej raha ho
                else if (data.message) {
                    backendMessage = data.message;
                }
            }

            setError(backendMessage);
            setLoading(false);
            setShowErrorModal(true);
        }


    };


    const handleCloseSuccessModal = () => {
        setShowSuccessModal(false);
        navigate(`/CreditCheck?applicationId=${applicationId}`);
        // navigate(`/Address?applicationId=${applicationId}`);
    };

    const handleCloseErrorModal = () => {
        setShowErrorModal(false);
    };

    // const fetchPanDetails = async (pan) => {
    //     if (!pan || pan.length !== 10) return; // Only fetch if PAN is valid length

    //     try {
    //         setPanLoading(true); // start loader
    //         const response = await axios.post(
    //             `${base_url}/api/pan/panDetails?pan=${pan.toUpperCase()}`,
    //             {}, // POST body empty
    //             { headers: { 'Content-Type': 'application/json' } }
    //         );

    //         const data = response.data;

    //         // Set form fields based on response
    //         if (data) {
    //             if (data.fullName) setName(data.fullName);
    //             if (data.aadhaar) setAadhaarNumber(data.aadhaar);
    //             if (data.gender) setGender(data.gender === 'Male' ? '1' : data.gender === 'Female' ? '2' : '3');
    //             if (data.dob) setDob(data.dob); // assuming format YYYY-MM-DD
    //         }
    //     } catch (err) {
    //         console.error('PAN fetch failed:', err.response ? err.response.data : err.message);
    //         setError('Failed to fetch PAN details. Please check PAN Number.');
    //         setShowErrorModal(true);
    //     } finally {
    //         setPanLoading(false); // stop loader
    //     }
    // };


    const validatePAN = (pan) => {
        const re = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        return re.test(pan.toUpperCase());
    };

    const fetchPanDetails = async (pan) => {
        if (!validatePAN(pan)) {
            setError('PAN Number format is invalid.');
            setShowErrorModal(true);
            return; // stop API call
        }

        setPanLoading(true);
        setDisableForm(true); // disable other fields while fetching

        try {
            const response = await axios.post(
                `${base_url}/api/pan/panDetails?pan=${pan.toUpperCase()}`,
                {},
                { headers: { 'Content-Type': 'application/json' } }
            );

            const data = response.data;

            if (!data || !data.fullName) {
                // agar backend valid PAN ke liye data nahi bheje
                setError('PAN Number is invalid or not found.');
                setShowErrorModal(true);
                return;
            }

            // Auto-fill fields
            if (data.fullName) setName(data.fullName);
            if (data.aadhaar) setAadhaarNumber(data.aadhaar);
            if (data.gender) setGender(data.gender === 'Male' ? '1' : data.gender === 'Female' ? '2' : '3');
            if (data.dob) setDob(data.dob);

        } catch (err) {
            console.error('PAN fetch failed:', err.response ? err.response.data : err.message);
            setError('Failed to fetch PAN details. Please check PAN Number.');
            setShowErrorModal(true);
        } finally {
            setPanLoading(false);
            setDisableForm(false);
        }
    };




    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-12">
                        <form onSubmit={handleFormSubmit}>
                            <div className="loginborder mt-5 mb-5">

                                <div className="col-md-12 mt-4">
                                    <div className="register text-center">
                                        <span>Customer <span className='accounttt'>Journey</span></span>
                                    </div>
                                </div>

                                <div className="col-md-12">
                                    <div className="notregistered text-center mt-2">
                                        <span>Already Registered? <b><NavLink to="/CustomerList">Customer List</NavLink></b></span>
                                    </div>
                                </div>

                                <div className="col-md-12 p-3">



                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="panNumber">Pan Number<span className='stardesign'>*</span></label> <br />
                                        <div style={{ position: 'relative' }}>
                                            <input
                                                type="text"
                                                id="panNumber"
                                                name="panNumber"
                                                maxLength={10}
                                                style={{ textTransform: 'uppercase' }}
                                                value={panNumber}
                                                onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                                                onKeyPress={allowAlphaNumeric}
                                                onBlur={() => fetchPanDetails(panNumber)}
                                                disabled={panLoading} // disable while loading
                                                required
                                            />
                                            {panLoading && (
                                                <div style={{
                                                    position: 'absolute',
                                                    right: '10px',
                                                    top: '50%',
                                                    transform: 'translateY(-50%)',
                                                    fontSize: '0.9rem'
                                                }}>
                                                    Loading...
                                                </div>
                                            )}
                                        </div>
                                    </div>


                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="name">Name<span className='stardesign'>*</span></label> <br />
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            onKeyPress={allowOnlyAlphabetsAndSpace}
                                            required
                                            // readOnly={readOnlyFields.name}
                                            readOnly={true}
                                            disabled={readOnlyFields.dob || disableForm}
                                        />
                                    </div>

                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="email">Email<span className='stardesign'>*</span></label> <br />
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="mobileno">Mobile Number<span className='stardesign'>*</span></label> <br />
                                        <input
                                            type="tel"
                                            id="mobileno"
                                            name="mobileno"
                                            maxLength={10}
                                            value={mobileNo}
                                            onChange={(e) => setMobileNo(e.target.value)}
                                            onKeyPress={allowOnlyNumbers}
                                            required
                                        />
                                    </div>

                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="dob">Date Of Birth<span className='stardesign'>*</span></label> <br />
                                        <input
                                            type="date"
                                            id="dob"
                                            name="dob"
                                            value={dob}
                                            onChange={(e) => setDob(e.target.value)}
                                            required
                                            // readOnly={readOnlyFields.name}
                                            readOnly={true}
                                            disabled={readOnlyFields.dob || disableForm}
                                        />
                                    </div>

                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="gender">Gender<span className='stardesign'>*</span></label> <br />
                                        <select
                                            id="gender"
                                            name="gender"
                                            className='mobilenumregisterr selectallfield'
                                            value={gender}
                                            onChange={(e) => setGender(e.target.value)}
                                            required
                                            readOnly={true}
                                            // readOnly={readOnlyFields.name}
                                            disabled={readOnlyFields.dob || disableForm}
                                        >
                                            <option value="" disabled hidden>Select Gender</option>
                                            <option value="1">Male</option>
                                            <option value="2">Female</option>
                                            <option value="3">Other</option>
                                        </select>
                                    </div>

                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="maritalStatus">Marital Status<span className='stardesign'>*</span></label> <br />
                                        <select
                                            id="maritalStatus"
                                            name="maritalStatus"
                                            className='mobilenumregisterr selectallfield'
                                            value={maritalStatus}
                                            onChange={(e) => setMaritalStatus(e.target.value)}
                                            required
                                        >
                                            <option value="" disabled hidden>Select Status</option>
                                            <option value="1">UnMarried</option>
                                            <option value="2">Married</option>
                                            <option value="3">Divorced</option>
                                            <option value="4">Widowed</option>
                                        </select>
                                    </div>
                                    {maritalStatus === '2' && (
                                        <div className="mobilenumregisterr mt-2">
                                            <label htmlFor="spouseName">Spouse Name<span className='stardesign'>*</span></label> <br />
                                            <input
                                                type="text"
                                                id="spouseName"
                                                name="spouseName"
                                                value={spouseName}
                                                onChange={(e) => setSpouseName(e.target.value)}
                                                onKeyPress={allowOnlyAlphabetsAndSpace}
                                                required={maritalStatus === '2'}
                                            />
                                        </div>
                                    )}


                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="aadhaarNumber">Aadhaar Number<span className='stardesign'>*</span></label> <br />
                                        <input
                                            type="text"
                                            id="aadhaarNumber"
                                            name="aadhaarNumber"
                                            maxLength={12}
                                            value={aadhaarNumber}
                                            onChange={(e) => setAadhaarNumber(e.target.value.replace(/\D/g, ''))}
                                            required
                                            readOnly={true}
                                            disabled={readOnlyFields.dob || disableForm}
                                        />
                                    </div>

                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="fatherName">Father Name<span className='stardesign'>*</span></label> <br />
                                        <input
                                            type="text"
                                            id="fatherName"
                                            name="fatherName"
                                            value={fatherName}
                                            onChange={(e) => setFatherName(e.target.value)}
                                            onKeyPress={allowOnlyAlphabetsAndSpace}
                                            required
                                        />
                                    </div>

                                    <div className="mobilenumregisterr mt-2" style={{ display: 'none' }}>
                                        <label htmlFor="matchScoreSelfie">Match Score Selfie</label> <br />
                                        <input
                                            type="text"
                                            id="matchScoreSelfie"
                                            name="matchScoreSelfie"
                                            value={matchScoreSelfie}
                                            onChange={(e) => setMatchScoreSelfie(e.target.value)}
                                            onKeyPress={allowOnlyNumbers}
                                        />
                                    </div>

                                    <div className="mobilenumregisterr mt-2" style={{ display: 'none' }}>
                                        <label htmlFor="cKycId">C Kyc Id</label> <br />
                                        <input
                                            type="text"
                                            id="cKycId"
                                            name="cKycId"
                                            maxLength={14}
                                            value={cKycId}
                                            onChange={(e) => setCKycId(e.target.value)}
                                            onKeyPress={allowOnlyNumbers}
                                        />
                                    </div>



                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="pinCode">Pin Code<span className='stardesign'>*</span></label> <br />
                                        <input
                                            type="text"
                                            id="pinCode"
                                            name="pinCode"
                                            maxLength={6}
                                            value={pinCode}
                                            onChange={(e) => setPinCode(e.target.value)}
                                            onKeyPress={allowOnlyNumbers}
                                            required
                                        />
                                    </div>

                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="loanAmount">Loan Amount<span className='stardesign'>*</span></label> <br />
                                        <input
                                            type="text"
                                            id="loanAmount"
                                            name="loanAmount"
                                            value={loanAmount}
                                            onChange={(e) => setLoanAmount(e.target.value)}
                                            onKeyPress={allowOnlyNumbers}
                                            required
                                        />
                                    </div>

                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="loanType">Loan Type<span className='stardesign'>*</span></label> <br />
                                        <select
                                            id="loanType"
                                            name="loanType"
                                            className='mobilenumregisterr selectallfield'
                                            value={loanType}
                                            onChange={(e) => setLoanType(e.target.value)}
                                            required
                                        >
                                            <option value="" disabled hidden>Select Loan Type</option>
                                            <option value="1">Personal Loan</option>
                                            <option value="2">Home Loan</option>
                                            <option value="3">Business Loan</option>
                                        </select>
                                    </div>

                                    <div className="mobilenumregisterr mt-2">
                                        <label htmlFor="loanGroup">Loan Group<span className='stardesign'>*</span></label> <br />
                                        <select
                                            id="loanGroup"
                                            name="loanGroup"
                                            className='mobilenumregisterr selectallfield'
                                            value={loanGroup}
                                            onChange={(e) => setLoanGroup(e.target.value)}
                                            required
                                        >
                                            <option value="" disabled hidden>Select Loan Group Type</option>
                                            <option value="1">INDIVIDUAL</option>
                                            <option value="2">GROUP</option>
                                        </select>
                                    </div>

                                    <div className="logincheckbox mt-3">
                                        <input
                                            className="check-inputtt"
                                            type="checkbox"
                                            id="updatesConsent"
                                            name="updatesConsent"
                                            checked={updatesConsent}
                                            onChange={(e) => setUpdatesConsent(e.target.checked)}
                                        />
                                        <label htmlFor="updatesConsent" style={{ marginLeft: '5px' }}>
                                            <strong> I agree to receive updates & Notification via WhatsApp, SMS, E-Mail</strong>
                                        </label>
                                    </div>

                                    <div className="logincheckbox mt-2">
                                        <input
                                            className="check-inputtt"
                                            type="checkbox"
                                            id="termsConsent"
                                            name="termsConsent"
                                            checked={termsConsent}
                                            onChange={(e) => setTermsConsent(e.target.checked)}
                                        />
                                        <label htmlFor="termsConsent" style={{ marginLeft: '5px' }}>
                                            <strong> I have read and agree to Terms and Conditions & Privacy Policy</strong>
                                        </label>
                                    </div>

                                    <div className="loginbutton mb-4 mt-4">
                                        <button type="submit" className='btn btn-primary w-100' disabled={loading}>
                                            {loading ? 'Processing...' : 'Register'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Success Modal */}
                <Modal
                    show={showSuccessModal}
                    onHide={handleCloseSuccessModal}
                    backdrop="static"
                    keyboard={false}
                    centered
                >
                    <Modal.Header closeButton>
                        <Modal.Title className="text-success">Registration Successful</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <div className='text-center'>
                            <i className="fas fa-check-circle text-success" style={{ fontSize: '3rem' }}></i>
                            <h4 className="mt-3"><strong>Customer registration completed successfully!</strong></h4>
                        </div>
                    </Modal.Body>
                    <Modal.Footer className="d-flex justify-content-center">
                        <button
                            className="btn btn-success text-center"
                            onClick={handleCloseSuccessModal}
                            style={{ width: '120px', fontSize: '16px' }}
                        >
                            Next
                        </button>
                    </Modal.Footer>
                </Modal>


                {/* Error Modal */}
                <Modal show={showErrorModal} onHide={handleCloseErrorModal} backdrop="static" keyboard={false}>
                    <Modal.Header closeButton>
                        <Modal.Title>Error</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <div className='text-center'>
                            <strong>{error}</strong>
                        </div>
                    </Modal.Body>
                    <Modal.Footer>
                        <button className="btn btn-secondary" onClick={handleCloseErrorModal}>
                            Close
                        </button>
                    </Modal.Footer>
                </Modal>
            </div>
        </>
    );
};

export default Register;