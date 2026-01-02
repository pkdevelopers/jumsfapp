import React, { useState, useEffect } from 'react';
import base_url from './api/Config';
import { Circles } from 'react-loader-spinner';
import { FaArrowLeft } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';

const LoanList = () => {
    const [loans, setLoans] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const token = Cookies.get('authToken');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchLoans = async () => {
            try {
                setIsLoading(true);

                const employeeResponse = await fetch(`${base_url}/api/customer/employeeId`, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (!employeeResponse.ok) throw new Error('Failed to fetch employeeId');
                const employeeData = await employeeResponse.json();

                const loanResponse = await fetch(`${base_url}/api/loan/employee?employeeId=${employeeData.employeeId}`, {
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

        if (token) fetchLoans();
    }, [token]);

    return (
        <div className="container my-5">
            <div className="d-flex align-items-center mb-4">
                <FaArrowLeft style={{ cursor: 'pointer' }} onClick={() => navigate('/')} />
                <h4 className="ms-3 mb-0">Loan List</h4>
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
                            <div className="card h-100 shadow-sm p-3 customer-card" >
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

export default LoanList;
