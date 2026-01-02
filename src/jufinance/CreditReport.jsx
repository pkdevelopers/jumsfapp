import React from 'react';
import "../App.css";
import { NavLink, useLocation } from 'react-router-dom';
import Header from './component/Header';
import { FaArrowLeft } from "react-icons/fa";

function CreditReport() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const applicationId = queryParams.get('applicationId');

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-4"></div>
                <div className="col-md-4 mt-2 mb-5">
                    <div className="loginborder mt-5 mb-5">
                        <div className="row">
                            <div className="col-2 text-center mt-2">
                                <NavLink to={`/Address?applicationId=${applicationId}`} className="backarrow">
                                    <FaArrowLeft />
                                </NavLink>
                            </div>
                            <div className="col-8 text-center mt-2">
                                <div className="professionalheading">
                                    <span>Cibil <span className='veryy'>Report</span></span>
                                </div>
                            </div>
                            <div className="col-2 text-end mt-2">
                                <Header />
                            </div>
                        </div>

                        {/* ✅ Credit Report Button */}
                        <div className="col-md-12">
                            <div className="text-center mt-5 mb-5">
                                <a
                                    href="https://www.pnbindia.in/Free-Credit-Report.html"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-danger"
                                    style={{
                                        padding: '10px 20px',
                                        fontWeight: 'bold',
                                        borderRadius: '8px',
                                        color: 'white',
                                        textDecoration: 'none',
                                    }}
                                >
                                    Check Credit Report
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="col-md-4"></div>
            </div>
        </div>
    );
}

export default CreditReport;
