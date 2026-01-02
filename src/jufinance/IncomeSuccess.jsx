import React, { useState, useEffect } from 'react';
import "../App.css";
import axios from 'axios';
import base_url from './api/Config';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
// import front_url from './api/FrontConfig';

const IncomeSuccess = () => {
    const location = useLocation();
    const [tranId, setTranId] = useState(''); // State to store the transaction ID
    const Navigate = useNavigate();

    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');
 

    useEffect(() => {
        console.log('Inside useEffect, ID:', id); // Check if ID is logged correctly

        const Incomesuccess = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                console.log(response.data);

                // Assuming tranId is part of the response data
                if (response.data && response.data.tranId) {
                    setTranId(response.data.tranId);
                }
            } catch (error) {
                console.error("Error fetching Customer data:", error);
            }
        };

        if (id) {
            Incomesuccess();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    const handleIncomeResponse = async () => {
        try {
            await axios.post(`${base_url}/api/onemoney/dataS3?id=${id}`,
            );
            // No need to use response data
            Navigate(`/Approvedloan?id=${id}`)
        } catch (error) {
            console.error('Error making API call:', error);
        }
    };
    
    return (
        <>
            <div className="container incomesuccess">
                <div className="row">
                    <div className="col-md-12 col-sm-12 col-12">
                        <div className='digisucessmessagebox mt-5'>
                            {/* <div className='col-md-12 col-sm-12 col-12'>
                                <div className='thankyou text-center mt-3'>
                                    <span>Thank You !</span>
                                </div>
                            </div> */}
                            <div className='col-md-12 col-sm-12 col-12'>
                                <div className='youraadhar text-center mt-3'>
                                    <p>Your Account Aggregator has been successfully verified.</p>
                                </div>
                            </div>
                            <div className='col-md-12 col-lg-12' style={{display:'none'}}>
                                <div className='transid' >
                                    <input type="text" id="transionid" name="transionid" value={tranId} onChange={(e) => setTranId(e.target.value)} />
                                </div>
                            </div>
                            <div className='col-md-12 col-sm-12 col-12'>
                                <div className='okbutton text-center mt-4 mb-3'>
                                    <NavLink className='okbutton' onClick={handleIncomeResponse}>Proceed</NavLink>
                                    {/* <button   id='okbutton'>Proceed</button> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default IncomeSuccess;