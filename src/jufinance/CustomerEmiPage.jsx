import React, { useState, useEffect } from 'react';
import "../App.css"
import { NavLink, useLocation } from 'react-router-dom';
import Header from './component/Header';
import axios from 'axios';
import base_url from './api/Config';

const CustomerEmiPage = () => {
        const [CustomerEmiPage, setCustomerEmiPage] = useState(null);
        const [RepaymentData, setRepaymentData] = useState(null);
        const [loanDetails, setLoanDetails] = useState(null);
        const location = useLocation();
        const [error, setError] = useState('');
        const useQuery = () => {
                return new URLSearchParams(location.search);
        };

        const queryParams = useQuery();
        const id = queryParams.get('id');

        useEffect(() => {
                console.log('Inside useEffect, ID:', id); // Check if ID is logged correctly

                const getCustomerEmiPage = async () => {
                        try {
                                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                                console.log(response.data);
                                setCustomerEmiPage(response.data);
                                const data = response.data;
                                setCustomerEmiPage(data);
                        } catch (error) {
                                console.error("Error fetching Customer data:", error);
                                setError("Error fetching Customer data");
                        }
                };

                if (id) {
                        getCustomerEmiPage();
                } else {
                        console.error("ID is null or undefined");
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
                                setError("Error fetching Customer data");
                        }
                };

                if (id) {
                        RepaymentData();
                }
        }, [id]);

        useEffect(() => {
                
        const LoanDetails = async () => {
                        try {
                                const response = await axios.get(`${base_url}/api/userProduct/application`, { params: { id } });
                                console.log(response.data);
                                setLoanDetails(response.data);
                                const data = response.data;
                                setLoanDetails(data);
                        } catch (error) {
                                console.error("Error fetching Customer data:", error);
                                setError("Error fetching Customer data");
                        }
                };

                if (id) {
                        LoanDetails();
                } 
        }, [id]);


        return (
                <>
                        <div className="container ">
                                <div className="row ">
                                        <div className="col-md-4">
                                        </div>
                                        <div className="col-md-4  bgimagee">
                                                <div className="loginborder mt-4 mb-4">
                                                        <div className="row">
                                                                <div className="col-md-9 col-sm-9 col-9">
                                                                        <div className="welcomebackkk mt-4 ml-2">
                                                                                <h5>Welcome Back</h5>
                                                                        </div>
                                                                        <div className="nameee ml-4">
                                                                                <h4>{CustomerEmiPage?.name || ''}</h4>
                                                                        </div>
                                                                </div>
                                                                <div className="col-md-3 col-sm-3 col-3">
                                                                        <div className='headernavnbar ml-3 mt-4'>
                                                                                <Header />
                                                                        </div>
                                                                </div>
                                                        </div>
                                                        <div className="row">
                                                                <div className="col-md-12">
                                                                        <div className="emiborder mt-5">
                                                                                <div className="row">
                                                                                        <div className="col-md-12">
                                                                                                <div className="payemi mt-2 text-center">
                                                                                                        <h5 className='text-left ml-2'>Pay your EMI by: {RepaymentData?.dueDate ?
                                                                                                                                                new Date(RepaymentData.dueDate).toLocaleDateString('en-GB', {
                                                                                                                                                        day: '2-digit',
                                                                                                                                                        month: '2-digit',
                                                                                                                                                        year: '2-digit'
                                                                                                                                                }) : ''}</h5>
                                                                                                        <p>Your Loan id - <b>{RepaymentData?.loanId}</b> of loan amount <b>{loanDetails?.loanAmount} /-</b></p>
                                                                                                </div>
                                                                                        </div>
                                                                                        <div className='col-md-12 col-sm-12 col-12'>
                                                                                                <div className='emitablee'>
                                                                                                        <table className='emitablee table-responsive'>
                                                                                                                <tbody>
                                                                                                                        <tr>
                                                                                                                                <td>Total Due Amount</td>
                                                                                                                                <td>{RepaymentData?.outstandingPrincipal}</td>
                                                                                                                        </tr>
                                                                                                                        <tr>
                                                                                                                                <td>Due Date</td>
                                                                                                                                <td>
                                                                                                                                        {RepaymentData?.dueDate ?
                                                                                                                                                new Date(RepaymentData.dueDate).toLocaleDateString('en-GB', {
                                                                                                                                                        day: '2-digit',
                                                                                                                                                        month: '2-digit',
                                                                                                                                                        year: '2-digit'
                                                                                                                                                }) : ''}
                                                                                                                                </td>
                                                                                                                        </tr>
                                                                                                                </tbody>
                                                                                                        </table>
                                                                                                </div>
                                                                                        </div>
                                                                                </div>
                                                                        </div>
                                                                </div>
                                                        </div>
                                                        <div className="row customerEmi">
                                                                <div className='col-md-12'>
                                                                        <div className='row'>
                                                                <div className="col-md-3 col-sm-3 col-3 ">
                                                                        <div className="profilebtnn profile text-center mt-3">
                                                                                <NavLink to={`/Profile?id=${id}`}><input type="button" value="Profile" /></NavLink>
                                                                        </div>
                                                                </div>
                                                                <div className="col-md-3 col-sm-3 col-3">
                                                                        <div className="profilebtnn text-center mt-3">
                                                                                <NavLink to={`/LoanDetails?id=${id}`}><input type="button" value="Loan's" /></NavLink>
                                                                        </div>
                                                                </div>
                                                                <div className="col-md-3 col-sm-3 col-3">
                                                                        <div className="profilebtnn text-center mt-3">
                                                                                <NavLink to={`/CustomerTransUnion?id=${id}`}><input type="button" value="Bureau" /></NavLink>
                                                                        </div>
                                                                </div>
                                                                <div className="col-md-3 col-sm-3 col-3 ">
                                                                        <div className="profilebtnn allemi text-center mt-3">
                                                                                <NavLink to={`/EmiDetails?id=${id}`}><input type="button" value="All EMI" /></NavLink>
                                                                        </div>
                                                                </div>
                                                        </div>
                                                        </div>
                                                        </div>
                                                        <div className="row">
                                                                <div className="col-md-12">
                                                                        <div className="bulletborder mt-5">
                                                                                <div className="col-md-12 ">
                                                                                        <div className="bullets text-justify  ">
                                                                                                <ul>
                                                                                                        <li>Central Bank Announces Interest Rate Cut: Home and Auto Loans Expected to Become More Affordable</li>
                                                                                                        <li>RBI Imposes Mandate: Banks Required to Disclose Comprehensive Loan Details</li>
                                                                                                        <li>RBI Mandates Interest Calculation from Actual Disbursement Date: Changes Impacting Loan Repayment Terms</li>
                                                                                                </ul>
                                                                                        </div>
                                                                                </div>
                                                                        </div>
                                                                        <div className="col-md-12">
                                                                                <div className="fandq text-center mt-3 mb-3">
                                                                                       <NavLink to = {`/FandQ?id=${id}`}><span><b>FAQ - </b><span style={{ color: '#ff9737' }}>Click Here</span></span></NavLink> 
                                                                                </div>
                                                                        </div>
                                                                </div>
                                                        </div>
                                                </div>
                                        </div>
                                        {error && (
                                                <div className="col-md-12">
                                                        <div className="alert alex`rt-danger">{error}</div>
                                                </div>
                                        )}
                                        <div className="col-md-4">
                                        </div>
                                </div>
                        </div>
                </>
        );
}
export default CustomerEmiPage;