import React, { useState, useEffect } from 'react';
import "../App.css"
import { NavLink,useLocation } from 'react-router-dom';
import axios from 'axios';
import base_url from './api/Config';
import { FaArrowLeft } from "react-icons/fa";


const Digilocker = () =>   {

    const [digilocker, setDigilocker] = useState({});
    const [mobileNo, setMobileNo] = useState('');
    const location = useLocation();


    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');
 

    useEffect(() => {
        const getDigilocker = async () => {
            try {
                // Fetching customer data
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                if (response.status === 200) {
                    const data = response.data;
                    setDigilocker(data);
                    setMobileNo(data.mobileNo || '');
                } else {
                    console.error("Unexpected status code:", response.status);
                   
                }
            } catch (error) {
                console.error("Error fetching customer data:", error);
                
            }
        };

        if (id) {
            getDigilocker();
        } else {
            console.error("ID is null or undefined");
         
        }
    }, [id]);

    return (
        <>
    
            <div className="container ">
                <div className="row ">
                    <div className="col-md-4"></div>
                    <div className="col-md-4 digilocker">
                        <div className="loginborder mt-3 pb-3 mb-3">
                            <div className='row'>
                            <div className="col-lg-12 col-md-12 col-sm-12 col-12">
                                    <div className='backarrow pl-2 mt-1'>
                                        <NavLink to={`/TransUnion?id=${id}`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>

                                <div className='col-md-12'>
                                <div className='logos pt-3 text-center'>
                            <img src="../assets/images/digilockerlogo.png" alt="" style={{height: '120px' }} />
                        </div>
                                    <div className='verifybox mb-5'>
                                        <div className='row'>
                                            <div className='col-md-12'>
                                                <div className="verifyyyy">
                                                    <label className='mb-3'>Is your Aadhar Register mobile number ?</label>
                                                    <input type="text" className='movevalue' id="mobileNo" name="mobileNo" value={mobileNo || digilocker.mobileNo} onChange={(e) => setMobileNo(e.target.value)} />
                                                    </div>
                                            </div>
                                            <div className='col-md-12'>
                                                <div className='submitbuttonnn'>
                                                    <NavLink to={`/Kyc?id=${id}`}> <input type='button' value="Submit" /></NavLink>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4"></div>
                </div>
            </div>
        </>
    );
}
export default Digilocker;
