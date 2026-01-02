// import React, { useState, useEffect } from 'react';
// import base_url from './api/Config';
// import { Circles } from 'react-loader-spinner';
// import { FaArrowLeft } from "react-icons/fa";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useNavigate } from 'react-router-dom';
// import Cookies from 'js-cookie';

// const CustomerList = () => {
//     const [customers, setCustomers] = useState([]);
//     const [isLoading, setIsLoading] = useState(false);
//     const [error, setError] = useState(null);

//     const token = Cookies.get('authToken');
//     const navigate = useNavigate();

//     useEffect(() => {
//         const fetchCustomers = async () => {
//             try {
//                 setIsLoading(true);

//                 const fintechResponse = await fetch(`${base_url}/api/customer/fintechId`, {
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${token}`,
//                     },
//                 });

//                 if (!fintechResponse.ok) throw new Error('Failed to fetch fintechId');
//                 const fintechData = await fintechResponse.json();

//                 const customerResponse = await fetch(`${base_url}/api/customer/fintechIdByCustomerList?fintechId=${fintechData.fintechId}`, {
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${token}`,
//                     },
//                 });

//                 if (!customerResponse.ok) throw new Error('Failed to fetch customer list');
//                 const customerData = await customerResponse.json();
//                 setCustomers(customerData);
//             } catch (err) {
//                 setError(err.message || 'Something went wrong');
//             } finally {
//                 setIsLoading(false);
//             }
//         };

//         if (token) fetchCustomers();
//     }, [token]);

//     return (
//         <div className="container my-5">
//             <div className="d-flex justify-content-between align-items-center mb-4">
//                 <div className="d-flex align-items-center customerlist">
//                     <FaArrowLeft style={{ cursor: 'pointer' }} onClick={() => navigate('/')} />
//                     <h4 className="ms-3 mb-0">Customer List</h4>
//                 </div>
//                 <button className="btn btn-success" onClick={() => navigate('/register')}>
//                     + Add Customer
//                 </button>
//             </div>

//             {isLoading ? (
//                 <div className="text-center my-5">
//                     <Circles height="100" width="100" color="green" />
//                 </div>
//             ) : error ? (
//                 <div className="alert alert-danger">{error}</div>
//             ) : (
//                 <div className="row" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
//                     {customers.map((customer, index) => (
//                         <div className="col-xl-3 col-md-4 col-sm-6 col-12 mb-4" key={index}>
//                             <div className="card shadow-sm border-0 h-100" onClick={() => navigate(`/CustomerLoanList?customerId=${customer.id}`)}>
//                                 <div className="card-body">
//                                     <h6 className="text-primary fw-bold mb-2">{customer.borrowerName}</h6>
//                                     <p className="mb-1"><strong>Mobile:</strong> {customer.mobileNumber}</p>
//                                     <p className="mb-1"><strong>Email:</strong> {customer.email}</p>
//                                     <hr />
//                                     <div className="d-flex justify-content-between">
//                                         <small><strong>Customer Id:</strong> {customer.id}</small>
//                                         <small><strong>Status:</strong> {customer.status || 'N/A'}</small>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default CustomerList;


// import React, { useState, useEffect } from 'react';
// import base_url from './api/Config';
// import { Circles } from 'react-loader-spinner';
// import { FaArrowLeft } from "react-icons/fa";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useNavigate } from 'react-router-dom';
// import Cookies from 'js-cookie';

// const CustomerList = () => {
//     const [customers, setCustomers] = useState([]);
//     const [isLoading, setIsLoading] = useState(false);
//     const [error, setError] = useState(null);

//     const token = Cookies.get('authToken');
//     const navigate = useNavigate();

//     useEffect(() => {
//         const fetchCustomers = async () => {
//             try {
//                 setIsLoading(true);

//                 const fintechResponse = await fetch(`${base_url}/api/customer/fintechId`, {
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${token}`,
//                     },
//                 });

//                 if (!fintechResponse.ok) throw new Error('Failed to fetch fintechId');
//                 const fintechData = await fintechResponse.json();

//                 const customerResponse = await fetch(`${base_url}/api/customer/fintechIdByCustomerList?fintechId=${fintechData.fintechId}`, {
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${token}`,
//                     },
//                 });

//                 if (!customerResponse.ok) throw new Error('Failed to fetch customer list');
//                 const customerData = await customerResponse.json();
//                 setCustomers(customerData);
//             } catch (err) {
//                 setError(err.message || 'Something went wrong');
//             } finally {
//                 setIsLoading(false);
//             }
//         };

//         if (token) fetchCustomers();
//     }, [token]);

//     const getNextStepPath = (status) => {
//         switch (status) {
//             case 1: return "/Address";             // next step after Register
//             case 2: return "/BankDetail";
//             case 3: return "/Employmentdetails";
//             case 4: return "/Nominee";
//             case 5: return "/Reference";
//             case 6: return "/BureauDetail";
//             case 7: return "/DocumentUpload";
//             case 8: return "/ProductTypes";
//             case 9: return "/RepaymentList";       // or another path if needed
//             default: return "/Register";          // fallback if status is unknown
//         }
//     };


//     // const handleCustomerClick = async (customer) => {
//     //     try {
//     //         const response = await fetch(`${base_url}/api/status/track?applicationId=${customer.applicationId}`, {
//     //             headers: {
//     //                 'Authorization': `Bearer ${token}`,
//     //             },
//     //         });

//     //         if (!response.ok) throw new Error("Failed to fetch status");

//     //         const data = await response.json();
//     //         const status = parseInt(data.customerStatus);

//     //         if (status === 10) {
//     //             navigate(`/CustomerLoanList?customerId=${customer.id}`);
//     //         } else {
//     //             const nextPath = getNextStepPath(status);
//     //             navigate(`${nextPath}?applicationId=${customer.applicationId}`);
//     //         }
//     //     } catch (err) {
//     //         console.error(err);
//     //         alert("Could not track customer status.");
//     //     }
//     // };

//     const handleCustomerClick = async (customer) => {
//         try {
//             let applicationId = customer.applicationId;

//             // Step 1: If applicationId not available in customer object, fetch using new API
//             if (!applicationId) {
//                 const response = await fetch(`${base_url}/api/lead/applicationId?customerId=${customer.id}`, {
//                     headers: {
//                         'Authorization': `Bearer ${token}`,
//                     },
//                 });

//                 if (!response.ok) throw new Error("Failed to fetch applicationId");

//                 const data = await response.json();
//                 applicationId = data.applicationId;
//             }

//             // Step 2: Fetch status using applicationId
//             const statusResponse = await fetch(`${base_url}/api/status/track?applicationId=${applicationId}`, {
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                 },
//             });

//             if (!statusResponse.ok) throw new Error("Failed to fetch status");

//             const statusData = await statusResponse.json();
//             const status = parseInt(statusData.customerStatus);

//             // Step 3: Navigate accordingly
//             if (status === 10) {
//                 navigate(`/CustomerLoanList?customerId=${customer.id}`);
//             } else {
//                 const nextPath = getNextStepPath(status);
//                 navigate(`${nextPath}?applicationId=${applicationId}`);
//             }

//         } catch (err) {
//             console.error(err);
//             alert("Could not track customer status.");
//         }
//     };


//     return (
//         <div className="container my-5">
//             <div className="d-flex justify-content-between align-items-center mb-4">
//                 <div className="d-flex align-items-center customerlist">
//                     <FaArrowLeft style={{ cursor: 'pointer' }} onClick={() => navigate('/')} />
//                     <h4 className="ms-3 mb-0">Customer List</h4>
//                 </div>
//                 <button className="btn btn-success" onClick={() => navigate('/Register')}>
//                     + Add Customer
//                 </button>
//             </div>

//             {isLoading ? (
//                 <div className="text-center my-5">
//                     <Circles height="100" width="100" color="green" />
//                 </div>
//             ) : error ? (
//                 <div className="alert alert-danger">{error}</div>
//             ) : (
//                 <div className="row" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
//                     {customers.map((customer, index) => (
//                         <div className="col-xl-3 col-md-4 col-sm-6 col-12 mb-4" key={index}>
//                             <div
//                                 className="card shadow-sm border-0 h-100"
//                                 style={{ cursor: 'pointer' }}
//                                 onClick={() => handleCustomerClick(customer)}
//                             >
//                                 <div className="card-body">
//                                     <h6 className="text-primary fw-bold mb-2">{customer.borrowerName}</h6>
//                                     <p className="mb-1"><strong>Mobile:</strong> {customer.mobileNumber}</p>
//                                     <p className="mb-1"><strong>Email:</strong> {customer.email}</p>
//                                     <hr />
//                                     <div className="d-flex justify-content-between">
//                                         <small><strong>Customer Id:</strong> {customer.id}</small>
//                                         <small><strong>Status:</strong> {customer.status || 'N/A'}</small>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default CustomerList;


import React, { useState, useEffect } from 'react';
import base_url from './api/Config';
import { Circles } from 'react-loader-spinner';
import { FaArrowLeft } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';

const CustomerList = () => {
    const [customers, setCustomers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const token = Cookies.get('authToken');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                setIsLoading(true);

                // Step 1: Get employeeId
                const fintechRes = await fetch(`${base_url}/api/customer/employeeId`, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                });
                if (!fintechRes.ok) throw new Error('Failed to fetch employeeId');
                const {employeeId } = await fintechRes.json();

                // Step 2: Get customers by employeeId
                const customerRes = await fetch(`${base_url}/api/customer/employeeIdByCustomerList?employeeId=${employeeId}`, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                });
                if (!customerRes.ok) throw new Error('Failed to fetch customer list');
                const customerData = await customerRes.json();

                // Step 3: Attach status to each customer
                const customersWithStatus = await Promise.all(customerData.map(async (customer) => {
                    let applicationId = customer.applicationId;

                    if (!applicationId) {
                        try {
                            const appIdRes = await fetch(`${base_url}/api/lead/applicationId?customerId=${customer.id}`, {
                                headers: { 'Authorization': `Bearer ${token}` },
                            });
                            const { applicationId: fetchedAppId } = await appIdRes.json();
                            applicationId = fetchedAppId;
                        } catch {
                            return { ...customer, statusLabel: 'Unknown' };
                        }
                    }

                    try {
                        const statusRes = await fetch(`${base_url}/api/status-tracker?applicationId=${applicationId}`, {
                            headers: { 'Authorization': `Bearer ${token}` },
                        });
                        const { customerStatusLabel } = await statusRes.json();
                        return { ...customer, applicationId, statusLabel: customerStatusLabel };
                    } catch {
                        return { ...customer, applicationId, statusLabel: 'Unknown' };
                    }
                }));

                // Step 4: Sort by customer ID descending
                const sortedCustomers = customersWithStatus.sort((a, b) => b.id - a.id);
                setCustomers(sortedCustomers);

            } catch (err) {
                setError(err.message || 'Something went wrong');
            } finally {
                setIsLoading(false);
            }
        };

        if (token) fetchCustomers();
    }, [token]);

    const getNextStepPathByLabel = (label) => {
        const pathMap = {
            "Customer Journey Pending": "/Address",
            "Address Complete": "/BankDetail",
            "Banking Complete": "/Employmentdetails",
            "Employment Complete": "/Nominee",
            "Nominee Complete": "/Reference",
            "Reference Complete": "/BureauDetail",
            "Bureau Complete": "/DocumentUpload",
            "Document Complete": "/ProductTypes",
            "Loan Not Approved": "/RepaymentList",
            "Loan Disbursed": "/CustomerLoanList",
            "Loan Rejected": "/CustomerList", // handled separately

            // "Customer Journey Pending": "/BureauDetail",
            // "Bureau Complete": "/Address",
            // "Address Complete": "/BankDetail",
            // "Banking Complete": "/Employmentdetails",
            // "Employment Complete": "/Nominee",
            // "Nominee Complete": "/Reference",
            // "Reference Complete": "/DocumentUpload",
            // "Document Complete": "/ProductTypes",
            // "Loan Not Approved": "/RepaymentList",
            // "Loan Disbursed": "/CustomerLoanList",
            // "Loan Rejected": "/CustomerList" // handled separately

        };
        return pathMap[label] || "/Register";
    };

    const handleCustomerClick = async (customer) => {
        try {
            let applicationId = customer.applicationId;

            if (!applicationId) {
                const res = await fetch(`${base_url}/api/lead/applicationId?customerId=${customer.id}`, {
                    headers: { 'Authorization': `Bearer ${token}` },
                });
                const { applicationId: fetchedAppId } = await res.json();
                applicationId = fetchedAppId;
            }

            const statusRes = await fetch(`${base_url}/api/status-tracker?applicationId=${applicationId}`, {
                headers: { 'Authorization': `Bearer ${token}` },
            });

            if (!statusRes.ok) throw new Error("Status fetch failed");

            const { customerStatusCode, customerStatusLabel } = await statusRes.json();

            if (parseInt(customerStatusCode) === 15) {
                alert("Loan Rejected");
                navigate('/CustomerList');
                return;
            }

            if (parseInt(customerStatusCode) === 10) {
                // alert("Loan Disbursed");
                navigate(`/CustomerLoanList?customerId=${customer.id}`);
                return;
            }
            const nextPath = getNextStepPathByLabel(customerStatusLabel);
            navigate(`${nextPath}?applicationId=${applicationId}`);
        } catch (err) {
            console.error(err);
            alert("Could not track customer status.");
        }
    };

    return (
        <div className="container my-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center customerlist">
                    <FaArrowLeft style={{ cursor: 'pointer' }} onClick={() => navigate('/')} />
                    <h4 className="ms-3 mb-0">Customer List</h4>
                </div>
                <button className="btn btn-success" onClick={() => navigate('/Register')}>
                    + Add Customer
                </button>
            </div>

            {isLoading ? (
                <div className="text-center my-5">
                    <Circles height="100" width="100" color="green" />
                </div>
            ) : error ? (
                <div className="alert alert-danger">{error}</div>
            ) : (
                <div className="row" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                    {customers.map((customer, index) => (
                        <div className="col-xl-3 col-md-4 col-sm-6 col-12 mb-4" key={index}>
                            <div
                                className="card shadow-sm border-0 h-100"
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleCustomerClick(customer)}
                            >
                                <div className="card-body">
                                    <h6 className="text-primary fw-bold mb-2">{customer.borrowerName}</h6>
                                    <p className="mb-1"><strong>Mobile:</strong> {customer.mobileNumber}</p>
                                    <p className="mb-1"><strong>Email:</strong> {customer.email}</p>
                                    <hr />
                                    <div className="d-flex justify-content-between">
                                        <small><strong>Customer Id:</strong> {customer.id}</small>
                                        <small><strong>Status:</strong> {customer.statusLabel || 'N/A'}</small>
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

export default CustomerList;

