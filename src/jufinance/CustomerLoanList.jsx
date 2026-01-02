import React, { useState, useEffect } from 'react';
import base_url from './api/Config';
import { Circles } from 'react-loader-spinner';
import { FaArrowLeft } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';

const CustomerLoanList = () => {
    const [loans, setLoans] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const location = useLocation();
    const token = Cookies.get('authToken');
    const navigate = useNavigate();

    // Extract the customerId from the query string using URLSearchParams
    const queryParams = new URLSearchParams(location.search);
    const customerId = queryParams.get('customerId');  // Get the customerId from query parameters

    useEffect(() => {
        const fetchLoans = async () => {
            try {
                setIsLoading(true);

                const loanResponse = await fetch(`${base_url}/api/loan/loansByCustomerId?customerId=${customerId}`, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (!loanResponse.ok) throw new Error('Failed to fetch loan list');
                const loanData = await loanResponse.json();
                setLoans(loanData);
            } catch (err) {
                setError(err.message || 'Something went wrong');
            } finally {
                setIsLoading(false);
            }
        };

        if (customerId && token) fetchLoans();
    }, [customerId, token]);  // Re-run the fetch if customerId or token changes

    return (
        <div className="container my-5">
            <div className="d-flex align-items-center customerlonlist mb-4">
                <FaArrowLeft style={{ cursor: 'pointer' }} onClick={() => navigate('/CustomerList')} />
                <h4 className="ms-3 mb-0">Loan List for Customer</h4>
            </div>

            {isLoading ? (
                <div className="text-center my-5">
                    <Circles height="100" width="100" color="green" />
                </div>
            ) : error ? (
                <div className="alert alert-danger">{error}</div>
            ) : (
                <div className="row" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                    {loans.map((loan, index) => (
                        <div className="col-md-3 col-sm-6 col-12 mb-4" key={index}>
                            <div className="card h-100 shadow-sm p-3 customer-card" onClick={() => navigate(`/RepaymentList?loanId=${loan.id}`)} style={{ cursor: 'pointer' }}>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h3 className="mb-2 text-muted">{loan.loanAmount}</h3>
                                        <p className="mb-1"><strong>Tenure:</strong> {loan.tenure} Days</p>
                                        <p className="mb-1"><strong>Disbursed Amount:</strong> {loan.disbursedAmount}</p>
                                        <p className="mb-1"><strong>Processing Fee:</strong> {loan.processingFee}</p>
                                    </div>
                                    <div className="text-end">
                                        <p className="mb-1"><strong>Id:</strong> {loan.id}</p>
                                        <p className="mb-0"><strong>Status:</strong> {loan.status || 'N/A'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CustomerLoanList;
