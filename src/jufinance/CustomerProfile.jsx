import React, { useState, useEffect } from 'react';
import "../App.css";
import { useLocation, NavLink } from 'react-router-dom';
import axios from 'axios';
import base_url from './api/Config';
import Header from './component/Header';
import { FaArrowLeft } from "react-icons/fa";

const CustomerProfile = () => {
    // State to store user details fetched from the API
    const [userDetails, setUserDetails] = useState({
        name: '',
        mobileNo: '',
        emailId: '',
        dob: '',
        fatherName: '',
        aadharNumber: '',
        panNo: '',
        purposeOfLoan: '',
    });
    
    // State to handle errors and form validation
    const [error, setError] = useState('');
    
    // Router location to get query params
    const location = useLocation();
   

    // Function to extract query params from the URL
    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');


    // Fetch user details by ID when the component mounts
    useEffect(() => {
        const getOneProfile = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                const data = response.data;
                console.log("API Response Data:", data);

                // Set the fetched data into userDetails state
                setUserDetails({
                    name: data.name || '',
                    mobileNo: data.mobileNo || '',
                    emailId: data.emailId || '',
                    dob: data.dob || '',
                    fatherName: data.fatherName || '',
                    aadharNumber: data.aadharNumber || '',
                    panNo: data.panNo || '',
                    purposeOfLoan: data.purposeOfLoan || '',
                });
            } catch (error) {
                console.error("Error fetching Customer data:", error);
                setError("Error fetching Customer data");
            }
        };

        if (id) {
            getOneProfile();
        } else {
            console.error("ID is null or undefined");
            setError("No user ID provided");
        }
    }, [id]);

    // Function to handle input changes dynamically
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserDetails({ ...userDetails, [name]: value });
    };

 

    return (
        <>
            <div className="container bgimagee">
                <div className="row">
                    <div className="col-md-4"> </div>                   
                    <div className="col-md-4">
                        <div className="loginborder mt-2 mb-2">
                            <div className="row">    
                                <div className="col-md-2 col-sm-2 col-2">
                                    <div className='backarrow text-center mt-2'>
                                        <NavLink to={`/CustomerEmiPage?id=${id}`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>
                                <div className="col-md-8 col-sm-8 col-8">
                                    <div className="professionalheading text-center mt-2">
                                        <span><b>Profile</b></span>
                                    </div>
                                </div>
                                <div className="col-md-2 col-sm-2 col-2">
                                    <div className='headernavbar text-left mt-2 mr-2'>
                                        <Header />
                                    </div>
                                </div>    
                            </div>

                            {/* User Details Form */}
                            <div className="col-md-12">
                                <div className="Profiledetailss mt-4 ">
                                    <label>Name<span className='stardesign'>*</span></label>
                                    <input 
                                        type="text" 
                                        className='movevalue' 
                                        name="name"
                                        value={userDetails.name}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="Profiledetailss  mt-1 ">
                                    <label>Mobile Number<span className='stardesign'>*</span></label>
                                    <input 
                                        type="text" 
                                        className='movevalue' 
                                        name="mobileNumber"
                                        value={userDetails.mobileNo}
                                        onChange={handleInputChange}
                                        minLength="10" 
                                        maxLength="10"
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="Profiledetailss  mt-1 ">
                                    <label>Email<span className='stardesign'>*</span></label>
                                    <input 
                                        type="text" 
                                        className='movevalue' 
                                        name="email"
                                        value={userDetails.emailId}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="Profiledetailss mt-1  ">
                                    <label>Date of Birth<span className='stardesign'>*</span></label>
                                    <input 
                                        type="text" 
                                        className='movevalue' 
                                        name="dob"
                                        value={userDetails.dob}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="Profiledetailss mt-1 ">
                                    <label>Father Name<span className='stardesign'>*</span></label>
                                    <input 
                                        type="text" 
                                        className='movevalue' 
                                        name="fatherName"
                                        value={userDetails.fatherName}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="Profiledetailss  mt-1 ">
                                    <label>Aadhar Number<span className='stardesign'>*</span></label>
                                    <input 
                                        type="text" 
                                        className='movevalue' 
                                        name="aadharNumber"
                                        value={userDetails.aadharNumber}
                                        onChange={handleInputChange}
                                        minLength="12" 
                                        maxLength="12" 
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="Profiledetailss  mt-1 ">
                                    <label>Pan No<span className='stardesign'>*</span></label>
                                    <input 
                                        type="text" 
                                        className='movevalue' 
                                        name="panNo"
                                        value={userDetails.panNo}
                                        onChange={handleInputChange}
                                        minLength="12" 
                                        maxLength="12" 
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="Profiledetailss mt-1 mb-4 ">
                                    <label>Purpose of Loan<span className='stardesign'>*</span></label>
                                    <input 
                                        type="text" 
                                        className='movevalue' 
                                        name="purposeOfLoan"
                                        value={userDetails.purposeOfLoan}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                                                      
                        </div>
                    </div>
                    {/* Error message display */}
                    {error && (
                        <div className="col-md-12">
                            <div className="alert alert-danger">{error}</div>
                        </div>
                    )}
                    <div className="col-md-4"></div>
                </div>
            </div>
        </>
    );
};

export default CustomerProfile;
