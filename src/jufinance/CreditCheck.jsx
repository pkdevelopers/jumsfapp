// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import base_url from './api/Config';

// function PnbCreditReportViewer() {
//     const [html, setHtml] = useState('');

//     useEffect(() => {
//         axios.get(`${base_url}/api/proxy/pnb-report`)
//             .then(res => {
//                 setHtml(res.data);
//             })
//             .catch(err => {
//                 setHtml("<h4>Error loading credit report page.</h4>");
//             });
//     }, []);

//     return (
//         <div className="container mt-4" style={{ backgroundColor: 'white' }}>
//             <div dangerouslySetInnerHTML={{ __html: html }} />
//         </div>
//     );
// }

// export default PnbCreditReportViewer;


// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import base_url from './api/Config';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { FaArrowLeft } from 'react-icons/fa';

// function PnbCreditReportViewer() {
//     const [html, setHtml] = useState('');
//     const navigate = useNavigate();
//     const location = useLocation();
//     const queryParams = new URLSearchParams(location.search);
//     const applicationId = queryParams.get('applicationId'); // 👈 get applicationId from URL

//     useEffect(() => {
//         axios.get(`${base_url}/api/proxy/pnb-report`)
//             .then(res => {
//                 setHtml(res.data);
//             })
//             .catch(() => {
//                 setHtml("<h4>Error loading credit report page.</h4>");
//             });
//     }, []);

//     const handleBack = () => {
//         if (applicationId) {
//             navigate(`/Bankdetail?applicationId=${applicationId}`);
//         } else {
//             navigate(-1); // Fallback: go to previous page
//         }
//     };

//     return (
//         <div className="container mt-4" style={{ backgroundColor: 'white' }}>
//             {/* 🔙 Back Button */}
//             <div className="mb-3">
//                 <button className="btn btn-outline-primary" onClick={handleBack}>
//                     <FaArrowLeft className="me-2" /> Back to Bank Details
//                 </button>
//             </div>

//             {/* Render PNB Page */}
//             <div dangerouslySetInnerHTML={{ __html: html }} />
//         </div>
//     );
// }

// export default PnbCreditReportViewer;


// import React from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { FaArrowLeft } from 'react-icons/fa';

// function PnbCreditReportViewer() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const queryParams = new URLSearchParams(location.search);
//   const applicationId = queryParams.get('applicationId');

//   const openPnbPage = () => {
//     window.open(`https://www.pnbindia.in/Free-Credit-Report.html?applicationId=${applicationId}`, "_blank");
//   };

//   return (
//     <div className="container mt-4">
//       <button className="btn btn-outline-primary mb-3" onClick={() => navigate(-1)}>
//         <FaArrowLeft className="me-2" /> Back
//       </button>
//       <h4>PNB Credit Report Access</h4>
//       <p>
//         Click the button below to open the PNB Credit Report portal. After filling the form, the system will auto-capture the Experian page and close.
//       </p>
//       <button onClick={openPnbPage} className="btn btn-success">
//         Start Credit Report
//       </button>
//     </div>
//   );
// }

// export default PnbCreditReportViewer;

// import React, { useState } from 'react';
// import axios from 'axios';
// import base_url from './api/Config';
// import { useNavigate, useLocation } from 'react-router-dom';

// function CreditCheck() {
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const navigate = useNavigate(); // ✅ This was missing
//       const location = useLocation();
//         const queryParams = new URLSearchParams(location.search);
//         const applicationId = queryParams.get('applicationId');

//     const openCreditReport = async () => {
//         setLoading(true);
//         setError('');

//         try {
//             const response = await axios.get(`${base_url}/api/proxy/pnb-report`);
//             const newTab = window.open('', '_blank');

//             if (newTab) {
//                 newTab.document.open();
//                 newTab.document.write(response.data);
//                 newTab.document.close();

//                 // ✅ Navigate to CibilUpload after opening the report
//               navigate(`/CibilUpload?applicationId=${applicationId}`);
//             //   navigate('/CibilUpload'); 

//             } else {
//                 setError("Pop-up blocked! Please allow pop-ups for this site.");
//             }
//         } catch (err) {
//             setError("Failed to load credit report.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="container mt-5 text-center">
//             <h3 className="mb-4">JU Finance Credit Report</h3>
//             <button
//                 className="btn btn-primary btn-lg"
//                 onClick={openCreditReport}
//                 disabled={loading}
//             >
//                 {loading ? 'Loading...' : 'View Credit Report'}
//             </button>
//             {error && <div className="mt-3 alert alert-danger">{error}</div>}
//         </div>
//     );
// }

// export default CreditCheck;


import React, { useState } from 'react';
import axios from 'axios';
import base_url from './api/Config';
import { useNavigate, useLocation } from 'react-router-dom';

function CreditCheck() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const applicationId = queryParams.get('applicationId');

    const openCreditReport = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await axios.get(`${base_url}/api/proxy/pnb-report`);
            const newTab = window.open('', '_blank');

            if (newTab) {
                newTab.document.open();
                newTab.document.write(response.data);
                newTab.document.close();

                navigate(`/CibilUpload?applicationId=${applicationId}`);
            } else {
                setError("Pop-up blocked! Please allow pop-ups for this site.");
            }
        } catch (err) {
            setError("Failed to load credit report.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <div className="card shadow-lg p-4" style={{ maxWidth: '400px', width: '100%' }}>
                <div className="card-body text-center">
                    <h3 className="card-title mb-3 text-primary font-weight-bold">
                        JU Finance Credit Report
                    </h3>
                    <p className="card-text text-muted mb-4">
                        Click the button below to view your credit report securely.
                    </p>
                    <div className='loginbutton'>
                    <button
                        className="btn btn-primary btn-block btn-lg"
                        onClick={openCreditReport}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                                Loading...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-file-alt mr-2"></i> View Credit Report
                            </>
                        )}
                    </button>
                    </div>
                    {error && (
                        <div className="alert alert-danger mt-3 mb-0" role="alert">
                            {error}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CreditCheck;



