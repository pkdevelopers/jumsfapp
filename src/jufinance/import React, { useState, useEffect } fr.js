import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import base_url from './api/Config';
import Header from './component/Header';

const Address = () => {
    const [custAddress, setCustAddress] = useState({});
    const [panno, setPanno] = useState('');
    const [fullname, setFullname] = useState('');
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('');
    const [mobileNo, setMobileNo] = useState('');
    const [address, setAddress] = useState('');
    const [pincode, setPincode] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    const useQuery = () => new URLSearchParams(location.search);
    const queryParams = useQuery();
    const id = queryParams.get('id');

    useEffect(() => {
        const getOneCustAddress = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                console.log("API Response Data:", response.data); // Log the response to check its structure
                if (typeof response.data === 'object' && response.data !== null) {
                    setCustAddress(response.data);
                } else {
                    console.error("Unexpected response format:", response.data);
                }
            } catch (error) {
                console.error("Error fetching Customer data:", error);
            }
        };

        if (id) {
            getOneCustAddress();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);


    useEffect(() => {
        const getOneCustAddress = async () => {
            try {
                const response = await axios.get(`${base_url}/api/pinCode/addressListByApplicationId`, { params: { id } });
                console.log("API Response Data:", response.data); // Log the response to check its structure
                if (typeof response.data === 'object' && response.data !== null) {
                    setCustAddress(response.data);
                } else {
                    console.error("Unexpected response format:", response.data);
                }
            } catch (error) {
                console.error("Error fetching Customer data:", error);
            }
        };

        if (id) {
            getOneCustAddress();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);


    const handleFetch = async () => {
        try {
            const response = await axios.get(`${base_url}/api/pinCode/getPinCode?pinCode=${pincode}&applicationId=${id}`);
            if (response.status === 200) {
                window.alert(`Pin Code fetched successfully${pincode}`);
                setCity(response.data.city);
                setState(response.data.state);
            } else {
                window.alert("Invalid Pincode or Data not found");
            }
        } catch (error) {
            if (error.response && error.response.status === 404) {
                window.alert("Pin Code not found. Please enter a valid Pin Code.");
            } else {
                console.error("Error fetching city and state:", error);
                window.alert("Unexpected error fetching data. Please try again later.");
            }
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault(); // Prevent form from submitting the traditional way
        try {
            const response = await axios.post(`${base_url}/api/address/verify?userId=${id}`, {
                panno,
                fullname,
                dob,
                gender,
                mobileNo,
                address,
                pincode,
                city,
                state
            });
            if (response.status === 201) {
                window.alert('Address verified successfully');
                navigate(`/TransUnion?id=${id}`);
            }
        } catch (error) {
            console.error("Error verifying address:", error);
        }
    };

    const handleCibilCHeck = async (event) => {
        event.preventDefault(); // Prevent form from submitting the traditional way
        try {
            console.log("Submitting data:", {
                applicantFirstName: fullname,
                applicantMiddleName: "", 
                applicantLastName: "", 
                dateOfBirth: dob.replace(/\//g, ""), 
                gender: gender,
                idNumber: panno,
                telephoneNumber: mobileNo, 
                addressLine1: address,
                addressLine2: `${city}, ${state}`,
                pinCode: pincode,
                stateCode: "05" 
            });
    
            const response = await axios.post(`${base_url}/api/cibil/create?id=${id}`, {
                applicantFirstName: fullname,
                applicantMiddleName: "", 
                applicantLastName: "", 
                dateOfBirth: dob.replace(/\//g, ""), 
                gender: gender,
                idNumber: panno,
                telephoneNumber: mobileNo, 
                addressLine1: address,
                addressLine2: `${city}, ${state}`,
                pinCode: pincode,
                stateCode: "08" 
            });
    
            if (response.status === 201) {
                window.alert('Address verified and CIBIL data submitted successfully');
                navigate(`/TransUnion?id=${id}`);
            }
        } catch (error) {
            console.error("Error verifying address or submitting CIBIL data:", error.response ? error.response.data : error.message);
            window.alert("Error submitting CIBIL data. Please check your inputs and try again.");
        }
    };
    
    return (
        <>
            <div className="container bgimagee">
                {Object.keys(custAddress).length > 0 ? (
                    <div className="row">
                        <div className="col-md-4"></div>
                        <form onSubmit={handleSubmit}>
                            <div className="col-md-4">
                                <div className="loginborder mb-2">
                                    <div className='row'>
                                        <div className="col-md-9 col-sm-9 col-9">
                                            <div className="addressheading mb-4 ml-3">
                                                <span>Pan Details</span>
                                            </div>
                                        </div>
                                        <div className="col-md-3 col-sm-3 col-3">
                                            <div className='headernavnbar mb-4 mr-3'>
                                                <Header />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="address mb-2">
                                            <label>Pan No</label>
                                            <input type="text" id="panno" name="panno" value={panno || custAddress.panNo} onChange={(e) => setPanno(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="address mb-2">
                                            <label>Full Name</label>
                                            <input type="text" id="fullnameee" name="fullnameee" value={fullname || custAddress.name} onChange={(e) => setFullname(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="address mb-2">
                                            <label>D.O.B</label>
                                            <input type="text" id="dobb" name="dobb"  value={dob || new Date(custAddress.dob).toLocaleDateString('en-GB')} onChange={(e) => setDob(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="address mb-2">
                                            <label>Gender</label>
                                            <input type="text" id="gender" name="gender" value={gender || custAddress.gender} onChange={(e) => setGender(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="address mb-2">
                                            <label>Phone Number</label>
                                            <input type="text" id="mobileno" name="mobileNo" value={mobileNo || custAddress.mobileNo} onChange={(e) => setMobileNo(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className='row'>
                                            <div className='col-md-8 sm-8 col-8'>
                                                <div className="address mb-2">
                                                    <label>Pin Code</label>
                                                    <input type="text" id="pincode" name="pincodee" value={pincode || custAddress.pinCode}  onChange={(e) => setPincode(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className='col-md-4 sm-4 col-4'>
                                                <div className="address mb-2">
                                                    <button type="button" className='fetchhhh' onClick={handleFetch}>Fetch</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="address mb-2">
                                            <label>City</label>
                                            <input type="text" id="block" name="block" value={city || custAddress.city} onChange={(e) => setCity(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="address mb-3">
                                            <label>State</label>
                                            <input type="text" id="statee" name="statee" value={state || custAddress.state} onChange={(e) => setState(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="address mb-2">
                                            <label>Address as Per Aadhar Card</label>
                                            <input type="text" id="addressss" name="addressss" value={address} onChange={(e) => setAddress(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="allinfo text-justify mt-2">
                                            <input className="allinfo" type="checkbox" value="" id="allinfo" />
                                            <span>All information provided by my side is correct and valid</span>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="consent text-justify mb-3">
                                            <input className="consent" type="checkbox" value="" id="consent1" />
                                            <span>I consent to JUMFS or its Agents or Partners for obtaining a report of my credit record and using the information from that report for Credit Assessment for Loan</span>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="loginbutton mb-5 mt-5">
                                            <button type="submit" onClick={handleCibilCHeck}>Submit</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                        <div className="col-md-4"></div>
                    </div>
                ) : (
                    <p>No Customer data</p>
                )}
            </div>
        </>
    );
};

export default Address;
