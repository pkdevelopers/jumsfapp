import React, { useState, useEffect } from 'react';
import "../App.css"
import { NavLink, useLocation } from 'react-router-dom';
import Header from './component/Header';
import axios from 'axios';
import base_url from './api/Config';
import { FaArrowLeft } from "react-icons/fa";


const EmiDetails = () => {
    const [RepaymentData, setRepaymentData] = useState(null);
    const location = useLocation();
    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');
  

    useEffect(() => {
        console.log('Inside useEffect, ID:', id); // Check if ID is logged correctly

        const EmiDetails = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                console.log(response.data);
            } catch (error) {
                console.error("Error fetching Customer data:", error);
               
            }
        };

        if (id) {
            EmiDetails();
        } 
    }, [id]);

    useEffect(() => {
        const RepaymentData = async () => {
            try {
                const response = await axios.get(`${base_url}/api/approveRejectLoan/getRepaymentsById`, { params: { id } });
                console.log(response.data);
                setRepaymentData(response.data);
                const data = response.data;
                setRepaymentData(data);
            } catch (error) {
                console.error("Error fetching Customer data:", error);
            }
        };

        if (id) {
            RepaymentData();
        }
    }, [id]);
    return (
        <>
        
            <div className="container ">
                <div className="row ">
                    <div className="col-md-4"> </div>
                    <div className="col-md-4 bgimagee">
                        <div className="loginborder mt-3">
                            <div className='row'>
                                <div className="col-md-2 col-sm-2 col-2">
                                    <div className='backarrow text-center mt-2'>
                                        <NavLink to={`/CustomerEmiPage?id=${id}`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>
                                <div className='col-md-8 col-sm-8 col-8'>
                                    <div className="panverify text-center mt-2">
                                        <span><b>Emi Details</b></span>
                                    </div>
                                </div>
                                <div className="col-md-2 col-sm-2 col-2">
                                    <div className='headernavbar text-left mt-2 mr-2'>
                                        <Header />
                                    </div>
                                </div>
                            </div>

                            <div className='col-md-12'>
                                <div className="emiidbox text-center mt-3 mb-4">
                                    <div class="col-md-12">
                                        <div className="emiidd mt-1 text-left">
                                            <span>EMI No: {RepaymentData?.id}</span>
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className='col-md-9'>
                                            <table className="emiamount mt-2">
                                                <tr>
                                                    <td className='text-left'>Due Date</td>
                                                    <td className='text-right'> {RepaymentData?.dueDate ?
                                                        new Date(RepaymentData.dueDate).toLocaleDateString('en-GB', {
                                                            day: '2-digit',
                                                            month: '2-digit',
                                                            year: '2-digit'
                                                        }) : ''}</td>
                                                </tr>
                                                <tr>
                                                    <td className='text-left'>Paid Date</td>
                                                    <td className='text-right'> 5/4/2024</td>
                                                </tr>
                                                <tr>
                                                    <td className='text-left'>EMI</td>
                                                    <td className='text-right'>{RepaymentData?.emiAmount}</td>
                                                </tr>
                                                <tr>
                                                    <td className='text-left'>Penalty</td>
                                                    <td className='text-right'>2000</td>
                                                </tr>
                                            </table>
                                        </div>

                                        <div className='col-md-3'>

                                            {/* <div className="col-md-12">
                                                <div className="totalamouttt">
                                                    <input type="text" name="totalamount" value={RepaymentData?.totalAmount} />
                                                </div>
                                            </div> */}

                                            <div className='col-md-12'>
                                                <div className='paybtn'>
                                                    <input type="button" name="Pay" id="Pay" value="Pay" />
                                                </div>
                                            </div>

                                        </div>

                                    </div>

                                </div>
                            </div>                 
                        </div>
                    </div>
                    <div className="col-md-4">
                    </div>
                </div>
            </div>
        </>
    );
}

export default EmiDetails;