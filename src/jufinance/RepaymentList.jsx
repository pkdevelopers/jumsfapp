// // import React, { useState, useEffect } from 'react';
// // import base_url from './api/Config';
// // import { Circles } from 'react-loader-spinner';
// // import { FaArrowLeft } from "react-icons/fa";
// // import 'bootstrap/dist/css/bootstrap.min.css';
// // import { useNavigate, useLocation } from 'react-router-dom';
// // import Cookies from 'js-cookie';

// // const RepaymentList = () => {
// //     const [repayments, setRepayments] = useState([]);
// //     const [isLoading, setIsLoading] = useState(false);
// //     const [error, setError] = useState(null);

// //     const token = Cookies.get('authToken');
// //     const navigate = useNavigate();
// //     const location = useLocation();

// //     const queryParams = new URLSearchParams(location.search);
// //     const loanId = queryParams.get('loanId');

// //     useEffect(() => {
// //         const fetchRepayments = async () => {
// //             try {
// //                 setIsLoading(true);
// //                 const response = await fetch(`${base_url}/api/repayment/listByLoanId?loanId=${loanId}`, {
// //                     headers: {
// //                         'Content-Type': 'application/json',
// //                         'Authorization': `Bearer ${token}`,
// //                     },
// //                 });

// //                 if (!response.ok) throw new Error('Failed to fetch repayment list');
// //                 const data = await response.json();
// //                 setRepayments(data);
// //             } catch (err) {
// //                 setError(err.message || 'Something went wrong');
// //             } finally {
// //                 setIsLoading(false);
// //             }
// //         };

// //         if (token && loanId) fetchRepayments();
// //     }, [loanId, token]);

// //     return (
// //         <div className="container my-5">
// //             <div className="d-flex align-items-center customerlonlist mb-4">
// //                 <FaArrowLeft style={{ cursor: 'pointer' }} onClick={() => navigate(-1)} />
// //                 <h4 className="ms-3 mb-0">Repayment Schedule #{loanId}</h4>
// //             </div>

// //             {isLoading ? (
// //                 <div className="text-center my-5">
// //                     <Circles height="100" width="100" color="green" />
// //                 </div>
// //             ) : error ? (
// //                 <div className="alert alert-danger">{error}</div>
// //             ) : (
// //                 <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
// //                     {repayments.map((item) => (
// //                         <div className="col repaymentlist" key={item.id}>
// //                             <div className="card h-100 shadow-lg border border-1 border-secondary-subtle rounded-4 p-3">
// //                                 <div className="d-flex justify-content-between align-items-center mb-3">
// //                                     <h5 className="mb-0 text-primary">EMI #{item.emiNumber}</h5>
// //                                     <span className={`badge fs-6 ${item.emiStatus === 0 ? 'bg-warning text-dark' : 'bg-success'}`}>
// //                                         {item.emiStatus === 0 ? 'Pending' : 'Paid'}
// //                                     </span>
// //                                 </div>
// //                                 <div className="card-body bg-light rounded-3 p-3">
// //                                     <div className="d-flex justify-content-between mb-2">
// //                                         <span><strong>EMI Amount:</strong> ₹{item.emiAmount}</span>
// //                                         <span><strong>Principal:</strong> ₹{item.principal}</span>
// //                                     </div>
// //                                     <div className="d-flex justify-content-between">
// //                                         <span><strong>Interest:</strong> ₹{item.interest}</span>
// //                                         <span><strong>Due Date:</strong> {item.dueDate}</span>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     ))}

// //                 </div>
// //             )}
// //         </div>
// //     );
// // };

// // export default RepaymentList;




// import React, { useState, useEffect, useCallback } from 'react';
// import base_url from './api/Config';
// import { Circles } from 'react-loader-spinner';
// import { FaArrowLeft } from "react-icons/fa";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useNavigate, useLocation } from 'react-router-dom';
// import Cookies from 'js-cookie';

// const RepaymentList = () => {
//     const [repayments, setRepayments] = useState([]);
//     const [isLoading, setIsLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const [selectedEmi, setSelectedEmi] = useState(null);
//     const [paymentAmount, setPaymentAmount] = useState('');
//     const [showModal, setShowModal] = useState(false);

//     const token = Cookies.get('authToken');
//     const navigate = useNavigate();
//     const location = useLocation();
//     const queryParams = new URLSearchParams(location.search);
//     const loanId = queryParams.get('loanId');

//     // useCallback hook to memoize the fetchRepayments function
//     const fetchRepayments = useCallback(async () => {
//         try {
//             setIsLoading(true);
//             const response = await fetch(`${base_url}/api/repayment/listByLoanId?loanId=${loanId}`, {
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${token}`,
//                 },
//             });
//             if (!response.ok) throw new Error('Failed to fetch repayment list');
//             const data = await response.json();
//             setRepayments(data);
//         } catch (err) {
//             setError(err.message || 'Something went wrong');
//         } finally {
//             setIsLoading(false);
//         }
//     }, [loanId, token]);

//     // useEffect hook to call fetchRepayments when loanId changes
//     useEffect(() => {
//         fetchRepayments();
//     }, [loanId, fetchRepayments]);
    

//     const handlePendingClick = (emi) => {
//         setSelectedEmi(emi);
//         setPaymentAmount(emi.emiAmount);
//         setShowModal(true);
//     };

//     const handleSubmitPayment = async () => {
//         if (!paymentAmount || isNaN(paymentAmount) || paymentAmount <= 0) {
//             alert('Please enter a valid payment amount.');
//             return;
//         }
//         try {
//             const response = await fetch(`${base_url}/api/repayment/pay`, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${token}`,
//                 },
//                 body: JSON.stringify({
//                     repaymentId: selectedEmi.id,
//                     amount: paymentAmount,
//                 }),
//             });

//             if (!response.ok) throw new Error('Payment failed');

//             setShowModal(false);
//             setSelectedEmi(null);
//             setPaymentAmount('');
//             fetchRepayments(); // Refresh list after payment
//         } catch (error) {
//             alert(error.message);
//         }
//     };

//     return (
//         <div className="container my-5">
//             <div className="d-flex align-items-center customerlonlist mb-4">
//                 <FaArrowLeft style={{ cursor: 'pointer' }} onClick={() => navigate(-1)} />
//                 <h4 className="ms-3 mb-0">Repayment Schedule #{loanId}</h4>
//             </div>

//             {isLoading ? (
//                 <div className="text-center my-5">
//                     <Circles height="100" width="100" color="green" />
//                 </div>
//             ) : error ? (
//                 <div className="alert alert-danger">{error}</div>
//             ) : repayments.length === 0 ? (
//                 <div className="alert alert-info">No repayment generated</div>
//             ) : (
//                 <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-5">
//                     {repayments.map((item) => (
//                         <div className="col repaymentlist" key={item.id}>
//                             <div className="card h-100 shadow-lg border border-1 border-secondary-subtle rounded-4 p-3">
//                                 <div className="d-flex justify-content-between align-items-center mb-3">
//                                     <h5 className="mb-0 text-primary">EMI #{item.emiNumber}</h5>
//                                     {item.emiStatus === 0 ? (
//                                         <span
//                                             className="badge fs-6 bg-warning text-dark"
//                                             style={{ cursor: 'pointer' }}
//                                             onClick={() => handlePendingClick(item)}
//                                         >
//                                             Pending
//                                         </span>
//                                     ) : (
//                                         <span className="badge fs-6 bg-success">Paid</span>
//                                     )}
//                                 </div>
//                                 <div className="card-body bg-light rounded-3 p-3">
//                                     <div className="d-flex justify-content-between mb-2">
//                                         <span><strong>EMI Amount:</strong> ₹{item.emiAmount}</span>
//                                         <span><strong>Principal:</strong> ₹{item.principal}</span>
//                                     </div>
//                                     <div className="d-flex justify-content-between">
//                                         <span><strong>Interest:</strong> ₹{item.interest}</span>
//                                         <span><strong>Due Date:</strong> {item.dueDate}</span>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             )}

//             {/* Modal */}
//             {showModal && selectedEmi && (
//                 <div className="modal d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
//                     <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: '400px' }}>
//                         <div className="modal-content rounded-4 shadow">
//                             <div className="modal-header text-center" style={{ borderBottom: 'none' }}>
//                                 <h5 className="modal-title" style={{ fontSize: '18px', fontWeight: '600' }}>
//                                     Pay EMI #{selectedEmi.emiNumber}
//                                 </h5>
//                             </div>
//                             <div className="modal-body">
//                                 <div className="mb-3">
//                                     <label className="form-label">EMI Amount</label>
//                                     <input
//                                         type="number"
//                                         className="form-control"
//                                         value={paymentAmount}
//                                         onChange={(e) => setPaymentAmount(e.target.value)}
//                                     />
//                                 </div>
//                             </div>
//                             <div className="modal-footer d-flex justify-content-between" style={{ borderTop: 'none' }}>
//                                 <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
//                                     Cancel
//                                 </button>
//                                 <button className="btn btn-primary" onClick={handleSubmitPayment}>
//                                     Submit Payment
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default RepaymentList;

// Full working updated RepaymentList.jsx with mode-based logic and old layout

import React, { useState, useEffect, useCallback } from 'react';
import base_url from './api/Config';
import { Circles } from 'react-loader-spinner';
import { FaArrowLeft } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';

const RepaymentList = () => {
    const [repayments, setRepayments] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedEmi, setSelectedEmi] = useState(null);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedMode, setSelectedMode] = useState('');
    const [tranId, setTranId] = useState('');
    const [selectedService, setSelectedService] = useState('');

    const token = Cookies.get('authToken');
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const loanId = queryParams.get('loanId');
    const applicationId = queryParams.get('applicationId');

    const fetchRepayments = useCallback(async () => {
        try {
            setIsLoading(true);
            let url = '';
            if (loanId) {
                url = `${base_url}/api/repayment/listByLoanId?loanId=${loanId}`;
            } else if (applicationId) {
                url = `${base_url}/api/repayment/repaymentListByApplicationId?applicationId=${applicationId}`;
            } else {
                throw new Error('No valid loanId or applicationId found');
            }

            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response.ok) throw new Error('Failed to fetch repayment list');
            const data = await response.json();
        // ✅ Sort by emiStatus and emiNumber
        data.sort((a, b) => {
            if (a.emiStatus === b.emiStatus) {
                return a.emiNumber - b.emiNumber;
            }
            return a.emiStatus - b.emiStatus;
        });

        setRepayments(data);
            // setRepayments(data);
        } catch (err) {
            setError(err.message || 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    }, [loanId, applicationId, token]);

    useEffect(() => {
        fetchRepayments();
    }, [fetchRepayments]);

    const handlePendingClick = (emi) => {
        setSelectedEmi(emi);
        setPaymentAmount(emi.emiAmount);
        setShowModal(true);
    };

    const handleSubmitPayment = async () => {
        if (!paymentAmount || isNaN(paymentAmount) || paymentAmount <= 0) {
            alert('Enter valid amount.');
            return;
        }

        let tranType = null;
        if (selectedMode === 'cash') tranType = 1;
        else if (selectedMode === 'upi') tranType = 2;
        else if (selectedMode === 'bank') tranType = 3;
        else {
            alert('Select a valid payment mode.');
            return;
        }

        if (tranType === 2 && !tranId) {
            alert('Transaction ID is required for UPI.');
            return;
        }

        const payload = {
            loanId: selectedEmi.loanId,
            customerId: selectedEmi.customerId,
            emiId: selectedEmi.id,
            tranAmount: parseFloat(paymentAmount),
            tranType,
            tranId: tranType === 2 ? tranId : null,
            service: tranType === 2 ? selectedService : null,
            mode: selectedMode.toUpperCase(),
            isFullPayment: true
        };

        try {
            const response = await fetch(`${base_url}/api/payment/collect`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) throw new Error('Payment failed');

            setShowModal(false);
            setSelectedEmi(null);
            setPaymentAmount('');
            setTranId('');
            setSelectedMode('');
            setSelectedService('');
            fetchRepayments();
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="container my-5">
            <div className="d-flex align-items-center customerlonlist mb-4">
                <FaArrowLeft style={{ cursor: 'pointer' }} onClick={() => navigate(-1)} />
                <h4 className="ms-3 mb-0">Repayment Schedule #{loanId || applicationId}</h4>
            </div>

            {isLoading ? (
                <div className="text-center my-5">
                    <Circles height="100" width="100" color="green" />
                </div>
            ) : error ? (
                <div className="alert alert-danger">{error}</div>
            ) : repayments.length === 0 ? (
                <div className="card shadow-lg p-4 mb-3" style={{ backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                    <div className="d-flex align-items-center text-center">
                        <span className="fw-bold text-info" style={{ fontSize: '30px' }}>
                            Your loan is not yet approved. Please wait. Once it's approved, the repayment details will be displayed here.
                        </span>
                    </div>
                </div>
            ) : (
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-5">
                    {repayments.map((item) => (
                        <div className="col repaymentlist" key={item.id}>
                            <div className="card h-100 shadow-lg border border-1 border-secondary-subtle rounded-4 p-3">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h5 className="mb-0 text-primary">EMI #{item.emiNumber}</h5>
                                    {item.emiStatus === 0 ? (
                                        <span className="badge fs-6 bg-warning text-dark" style={{ cursor: 'pointer' }} onClick={() => handlePendingClick(item)}>
                                            Pending
                                        </span>
                                    ) : (
                                        <span className="badge fs-6 bg-success">Paid</span>
                                    )}
                                </div>
                                <div className="card-body bg-light rounded-3 p-3">
                                    <div className="d-flex justify-content-between mb-2">
                                        <span><strong>EMI Amount:</strong> ₹{item.emiAmount}</span>
                                        <span><strong>Principal:</strong> ₹{item.principal}</span>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <span><strong>Interest:</strong> ₹{item.interest}</span>
                                        <span><strong>Due Date:</strong> {item.dueDate}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {showModal && selectedEmi && (
                <div className="modal d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: '400px' }}>
                        <div className="modal-content rounded-4 shadow">
                            <div className="modal-header text-center" style={{ borderBottom: 'none' }}>
                                <h5 className="modal-title" style={{ fontSize: '18px', fontWeight: '600' }}>
                                    Pay EMI #{selectedEmi.emiNumber}
                                </h5>
                            </div>
                            <div className="modal-body repayments">
                                <div className="mb-3">
                                    <label className="form-label">EMI Amount</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={paymentAmount}
                                        onChange={(e) => setPaymentAmount(e.target.value)}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Mode</label>
                                    <select
                                        className="form-select"
                                        value={selectedMode}
                                        onChange={(e) => setSelectedMode(e.target.value)}
                                    >
                                        <option value="">-- Select Mode --</option>
                                        <option value="cash">Cash</option>
                                        <option value="upi">UPI</option>
                                        <option value="bank">Bank Transfer</option>
                                    </select>
                                </div>

                                {selectedMode === 'upi' && (
                                    <>
                                        <div className="mb-3">
                                            <label className="form-label">Transaction ID</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={tranId}
                                                onChange={(e) => setTranId(e.target.value)}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Service</label>
                                            <select
                                                className="form-select"
                                                value={selectedService}
                                                onChange={(e) => setSelectedService(e.target.value)}
                                            >
                                                <option value="">-- Select Service --</option>
                                                <option value="PhonePe">PhonePe</option>
                                                <option value="Google Pay">Google Pay</option>
                                                <option value="Paytm">Paytm</option>
                                                <option value="BHIM">BHIM</option>
                                                <option value="Amazon Pay">Amazon Pay</option>
                                            </select>
                                        </div>
                                    </>
                                )}
                            </div>
                            <div className="modal-footer d-flex justify-content-between" style={{ borderTop: 'none' }}>
                                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                    Cancel
                                </button>
                                <div className='loginbutton'>
                                <button className="btn btn-primary " onClick={handleSubmitPayment}>
                                    Submit Payment
                                </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RepaymentList;