import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import "../App.css";
import Header from './component/Header';
import axios from 'axios';
import base_url from './api/Config';
import { FaArrowLeft } from "react-icons/fa";
import { Modal } from 'react-bootstrap';
import APIPreLoader from './component/APIPreLoader';


function TransUnion() {
    const [transUnion, setTransUnion] = useState(false);
    const [error, setError] = useState('');
    const location = useLocation();
    const [score, setScore] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [showWhydo, setShowWhydo] = useState(false);
    const [apiCallInProgress, setApiCallInProgress] = useState(false);


    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');

    useEffect(() => {
        console.log('Inside useEffect, ID:', id); // Check if ID is logged correctly

        const getCreditScore = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                console.log(response.data);
            } catch (error) {
                console.error("Error fetching Customer data:", error);
                setError("Error fetching Customer data");
            }
        };

        if (id) {
            getCreditScore();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    useEffect(() => {
        const getTransUnion = async () => {
            setApiCallInProgress(true);
            try {
                const response = await axios.get(`${base_url}/api/cibil/getCreditScoreByApplicationId`, { params: { id } });
                if (response.status === 200) {
                    const data = response.data;
                    setTransUnion(data);
                    setScore(data.score || 'NA');
                    setCustomerName(data.customerName || 'Invalid Name');
                } else {
                    console.error("Unexpected status code:", response.status);
                }
            } catch (error) {
                console.error("Error fetching Customer Address data:", error);
                setApiCallInProgress(false);
            }
        };

        if (id) {
            getTransUnion();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    const handleCloseWhydo = () => {
        setShowWhydo(false);
    };

    const handleShowWhydo = () => {
        setShowWhydo(true);
    }

    return (
        <>
            <div className="container transunion">
                <div className="row ">
                    <div className="col-md-4"></div>
                    <div className="col-md-4">
                        <div className="loginborder mt-5 mb-5">
                            <div className='row'>
                                <div className="col-md-9 col-sm-9 col-9">
                                    <div className='backarrow mt-2 ml-2'>
                                        <NavLink to={`/Address?id=${id}`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>
                                <div className="col-md-3 col-sm-3 col-3">
                                    <div className='headernavnbar text-left mt-2 '>
                                        <Header />
                                    </div>
                                </div>
                                <div className="col-md-12 col-sm-12 col-12">
                                    <div className="poweredby text-center mt-2">
                                        <span>Powered By</span>
                                    </div>
                                </div>

                                <div className="col-md-12">
                                    <div className="TransUnion text-center mt-2 ">
                                        <img src="/assets/images/TransUnion.jpg" alt="" width={100} height={100} />
                                    </div>
                                </div>

                                <div className="equifaxcolorborder">
                                    <div className='row'>
                                        <div className="col-md-12 col-sm-12 col-12">
                                            <div className='yourscore text-center'>
                                                <span>Your Score</span>
                                            </div>
                                        </div>
                                        <div className="col-md-12  col-sm-12 col-12">
                                            <div className='score text-center mt-3 mb-3'>
                                                <h1><strong>{score || transUnion.score || ''} </strong></h1>
                                                <p><strong>{customerName || transUnion.customerName || ''}</strong></p>
                                            </div>
                                        </div>
                                        <div className="col-md-12  col-sm-12 col-12">
                                            <table className="equifaxtable mt-3">
                                                <tr>
                                                    <td>Total Outstanding </td>
                                                    <td>10000/-</td>
                                                </tr>
                                                <tr>
                                                    <td>Number of Active Loans</td>
                                                    <td>3</td>
                                                </tr>
                                                <tr>
                                                    <td>Recent Loan </td>
                                                    <td>10000/-</td>
                                                </tr>
                                            </table>
                                        </div>



                                        <div className="col-md-12 col-sm-12 col-12">
                                            {/* Ensure the score is available before showing the eligibility section */}
                                            {score === '' ? (
                                                <div className="text-center mt-3">
                                                    {/* Optional: Add a loader or empty space while the score is being fetched */}
                                                    <APIPreLoader apiCallInProgress={apiCallInProgress} />
                                                </div>
                                            ) : (
                                                score >= 650 ? (
                                                    <div className="continuebtn text-center mt-3">
                                                        <NavLink to={`/Selfie?id=${id}`}>
                                                            <input type="button" name="continuebtn" id="continuebtn" value="Eligible for Loan" />
                                                        </NavLink>
                                                    </div>
                                                ) : score >= -1 ? (
                                                    <div className="continuebtn text-center mt-3">
                                                    <NavLink to={`/Selfie?id=${id}`}>
                                                        <input type="button" name="continuebtn" id="continuebtn" value="Eligible for Loan" />
                                                    </NavLink>
                                                </div>
                                                ) : (
                                                    <>
                                                        <div className="text-center mt-3">
                                                            <p>Not Eligible</p>
                                                        </div>
                                                        <div className="col-md-12 col-sm-12 col-12">
                                                            <div className="loaneligibility mt-3">
                                                                <p style={{ color: 'red' }}>Your score is below 650. Not eligible for Loan.</p>
                                                            </div>
                                                        </div>
                                                    </>
                                                )
                                            )}
                                        </div>



                                        <div className="col-md-12   col-sm-12 col-12 mb-5">
                                            <div className="whydo text-center mt-3">
                                                <span>Why we do check Credit history- <span onClick={handleShowWhydo} id='clickherecolor'>Click Here</span></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {error && (
                                <div className="col-md-12">
                                    <div className="alert alert-danger">{error}</div>
                                </div>
                            )}
                            <div className="col-md-4"></div>
                        </div>
                    </div>
                </div>
            </div>

            <Modal show={showWhydo} onHide={handleCloseWhydo} backdrop="static" keyboard={false}>
                <Modal.Body>
                    <div className='text-justify'>
                        <strong>We check credit history to assess a borrower’s creditworthiness, reduce the risk of default, determine appropriate interest rates, comply with regulatory requirements, and tailor loan terms based on financial reliability</strong>
                    </div>
                    <div className='text-center mt-5'>
                        <button name='okaybutton' id='okaybutton' onClick={handleCloseWhydo}>Okay</button>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default TransUnion;


