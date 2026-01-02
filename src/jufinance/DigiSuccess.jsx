import React, { useState, useEffect } from "react";
import "../App.css";
import axios from "axios";
import base_url from "./api/Config";
import { useLocation, useNavigate } from "react-router-dom";
// import PreLoader from "./component/PreLoader";
import APIPreLoader from './component/APIPreLoader';
import { Modal } from "react-bootstrap";

const DigiSuccess = () => {
    const location = useLocation();
    const [digiSuccess, setDigiSuccess] = useState({});
    const [transId, setTransId] = useState("");
    const [firstName, setFirstName] = useState("");
    const [secondName, setSecondName] = useState("");
    const [firstDob, setFirstDob] = useState("");
    const [secondDob, setSecondDob] = useState("");
    const [aadharNum1, setAadharNum1] = useState("");
    const [aadharNum2, setAadharNum2] = useState("");
    const [panNum1, setPanNum1] = useState("");
    const [panNum2, setPanNum2] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);
    const [apiCallInProgress, setApiCallInProgress] = useState(false);
    const navigate = useNavigate();
    const [apiErrors, setApiErrors] = useState([]);


    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get("id");

    useEffect(() => {
        const getOnePermission = async () => {
            try {
                const response = await axios.get(
                    `${base_url}/api/user/getApplicationDetailsById`,
                    { params: { id } }
                );
                setFirstName(response.data.firstName || "");
                setSecondName(response.data.secondName || "");
                setFirstDob(response.data.firstDob || "");
                setSecondDob(response.data.secondDob || "");
                setAadharNum1(response.data.aadharNum1 || "");
                setAadharNum2(response.data.aadharNum2 || "");
                setPanNum1(response.data.panNum1 || "");
                setPanNum2(response.data.panNum2 || "");
            } catch (error) {
                console.error("Error fetching customer data:", error);
            }
        };

        if (id) {
            getOnePermission();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    useEffect(() => {
        const fetchDigiLockerData = async () => {
            try {
                const response = await axios.get(
                    `${base_url}/api/digilocker/transId?applicationId=${id}`
                );
                if (response.status === 200 && response.data.success) {
                    const data = response.data.data;

                    if (data) {
                        setDigiSuccess(data);
                        setTransId(data.ts_trans_id || ""); // Use `ts_trans_id` as per the API response
                    } else {
                        console.error("No data in response:", response.data);
                    }
                } else {
                    console.error("Unexpected status code or failure response:", response.status);
                }
            } catch (error) {
                console.error("Error fetching DigiLocker data:", error.message);
            }
        };

        fetchDigiLockerData();
    }, [id]); // Runs when `id` changes

    const handleCloseSuccess = () => {
        setShowSuccess(false);
    };

    const handleDigiResponse = async () => {
        setApiCallInProgress(true); // Indicates that the API call is in progress

        try {
            // First API call to DigiLocker
            const response = await axios.post(
                `${base_url}/api/digilocker/res?applicationId=${id}`,
                {
                    ts_trans_id: transId,
                    doc_type: "426",
                    action: "STATUS",
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        username: "prod.microcare@authbridge.com",
                    },
                }
            );
            if (response.status === 200) {
                // Check the API response success structure and handle it
                console.log("DigiLocker API response:", response.data);
                // Set success state and show the modal if the response is successful
                setShowSuccess(true);
            } else {
                console.error("Unexpected status code:", response.status);
            }
        } catch (error) {
            console.error("Error in DigiLocker API call:", error);
            return { success: false, error: error.message };
        }
    };

    const handleProceed = async () => {
        setApiCallInProgress(true);
        setApiErrors([]); // Reset previous errors
    
        const errors = [];
    
        try {
            const nameMatchResponse = await axios.post(
                `${base_url}/api/detailsMatch/nameMatch?applicationId=${id}`,
                {
                    str_first: firstName,
                    str_second: secondName,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        username: "prod.microcare@authbridge.com",
                    },
                }
            );
    
            if (
                nameMatchResponse.data.status === 1 &&
                parseFloat(nameMatchResponse.data.percent_value) >= 60.0
            ) {
                console.log("Name matched successfully.");
            } else {
                errors.push("Name match failed or percentage is below 60%");
            }
    
            // API 2 - DOB Match
            const dobMatchResponse = await axios.post(
                `${base_url}/api/detailsMatch/dobMatch?applicationId=${id}`,
                {
                    str_first: firstDob,
                    str_second: secondDob,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        username: "prod.microcare@authbridge.com",
                    },
                }
            );
    
            if (dobMatchResponse.data.success) {
                const parsedData = JSON.parse(dobMatchResponse.data.data);
                const matchScore = parseFloat(parsedData.msg.original.match_score);
    
                if (matchScore !== 100.0) {
                    errors.push("DOB match failed or match score is below 100%");
                } else {
                    console.log("DOB matched successfully.");
                }
            } else {
                errors.push("DOB match API failed or returned invalid status.");
            }
    
            // API 3 - Aadhaar Match
            const aadharNumMatchResponse = await axios.post(
                `${base_url}/api/detailsMatch/aadhaarNumMatch?applicationId=${id}`,
                {
                    str_first: aadharNum1,
                    str_second: aadharNum2,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        username: "prod.microcare@authbridge.com",
                    },
                }
            );
    
            const parsedAadharData = JSON.parse(aadharNumMatchResponse.data.data);
            const aadharMatchScore = parseFloat(parsedAadharData.msg.original.match_score);
            const lastFourDigitsMatch = aadharNum1.slice(-4) === aadharNum2.slice(-4);
    
            if (
                !aadharNumMatchResponse.data.success ||
                !lastFourDigitsMatch ||
                aadharMatchScore !== 100.0
            ) {
                errors.push("Aadhar number match failed or last 4 digits do not match.");
            } else {
                console.log("Aadhaar last 4-digit matched 100% successfully.");
            }
    
            // API 4 - PAN Match
            const panNumMatchResponse = await axios.post(
                `${base_url}/api/detailsMatch/panNumMatch?applicationId=${id}`,
                {
                    str_first: panNum1,
                    str_second: panNum2,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        username: "prod.microcare@authbridge.com",
                    },
                }
            );
    
            if (
                !panNumMatchResponse.data.success ||
                parseFloat(JSON.parse(panNumMatchResponse.data.data).msg.original.match_score) !== 100.0
            ) {
                errors.push("PAN match failed or match score is below 100%");
            } else {
                console.log("PAN number matched successfully.");
            }
    
            if (errors.length > 0) {
                setApiErrors(errors);
            } else {
                navigate(`/IncomeVerification?id=${id}`);
            }
        } catch (error) {
            console.error("Error occurred during API calls:", error);
            errors.push("An unexpected error occurred while processing.");
            setApiErrors(errors);
        } finally {
            setApiCallInProgress(false);
        }
        
    };
   
        

    return (
        <>
            {/* <PreLoader /> */}
            <APIPreLoader apiCallInProgress={apiCallInProgress} />
            <div className="container digisuccess">
                <div className="row">
                    <div className="col-md-12 col-sm-12 col-12">
                        <div className="digisucessmessagebox mt-5">
                            <div className="col-md-12 col-sm-12 col-12">
                                <div className="thankyou text-center mt-3">
                                    <span>Thank You</span>
                                </div>
                            </div>
                            <div className="col-md-12 col-sm-12 col-12">
                                <div className="youraadhar text-center mt-3">
                                    <p>Your Aadhar has been successfully submitted.</p>
                                </div>
                            </div>
                            <div className='col-md-12 col-lg-12'>
                                <div className='transid text-center' style={{display:'none'}}>
                                    <input
                                        type="text"
                                        className="movevalue"
                                        id="transId"
                                        name="transId"
                                        value={transId || (digiSuccess && digiSuccess.ts_trans_id) || ""} // Correctly access `ts_trans_id`
                                        onChange={(e) => setTransId(e.target.value)} // Allows manual changes to the input
                                    />

                                </div>
                            </div>
                            <div className="col-md-12 col-sm-12 col-12">
                                <div className="okbutton text-center mt-3 mb-3">
                                    <button
                                        className="okbutton"
                                        onClick={handleDigiResponse}
                                        id="okbutton"
                                    >
                                        Proceed
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* <Modal show={showSuccess} onHide={handleCloseSuccess} backdrop="static" keyboard={false}>
                <Modal.Header closeButton></Modal.Header>
                <Modal.Body>
                    <div className='text-center'>
                        <strong>Aadhar Verify Successful</strong>
                    </div>
                    <div className='text-center mt-5'>
                        <button name='okaybutton' id='okaybutton' onClick={handleProceed}>Proceed</button>
                        <button className="btn btn-secondary" onClick={handleCloseSuccess}>
                        Close
                    </button>
                    </div>
                </Modal.Body>
            </Modal> */}
            <Modal show={showSuccess} onHide={handleCloseSuccess} centered>
    <Modal.Header closeButton>
        {/* <Modal.Title>Success</Modal.Title> */}
    </Modal.Header>

    <Modal.Body>
        {/* API errors ko body ke upar dikhane ke liye */}
        {apiErrors.length > 0 && (
            <div className="alert alert-danger">
                <h5>Mismatch Record</h5>
                <ul>
                    {apiErrors.map((error, index) => (
                        <li key={index}>{error}</li>
                    ))}
                </ul>
            </div>
        )}

        <p>DigiLocker data has been successfully processed. You may proceed.</p>
    </Modal.Body>

    <Modal.Footer>
        <button
            name="okaybutton"
            id="okaybutton"
            onClick={handleProceed}
            className="btn btn-primary"
        >
            Proceed to Next Step
        </button>
        <button className="btn btn-secondary" onClick={handleCloseSuccess}>
            Close
        </button>
    </Modal.Footer>
</Modal>

        </>
    );
};

export default DigiSuccess;
