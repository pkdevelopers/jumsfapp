import React, { useEffect, useState } from 'react';
import "../App.css"
import { NavLink, useLocation } from 'react-router-dom';
import axios from 'axios';
import base_url from './api/Config';
import { FaArrowLeft } from "react-icons/fa";
import Header from './component/Header';

const FandQ = () => {
        const location = useLocation();
        const useQuery = () => {
                return new URLSearchParams(location.search);
        };
        const [collapsedSections, setCollapsedSections] = useState({
                section1: false,
                section2: false,
                section3: false,
                section4: false,
                section5: false,
                section6: false,
                section7: false,
                section8: false,
                section9: false,
                section10: false,
            });

        const queryParams = useQuery();
        const id = queryParams.get('id');
     

        const toggleCollapse = (section) => {
                setCollapsedSections(prevState => ({
                    ...prevState,
                    [section]: !prevState[section],
                }));
            };

        useEffect(() => {
                const getFandQ = async () => {
                        try {
                                // Fetching customer data
                                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                                if (response.status === 200) {
                                } else {
                                        console.error("Unexpected status code:", response.status);

                                }
                        } catch (error) {
                                console.error("Error fetching customer data:", error);

                        }
                };

                if (id) {
                        getFandQ();
                } else {
                        console.error("ID is null or undefined");

                }
        }, [id]);
        return (
                <>
                        <div className='container'>
                                <div className='row'>
                                        <div className='col-md-4 '></div>
                                        <div className='col-md-4 '>
                                                <div className="loginborder mt-3 mb-3">
                                                        <div className='row'>
                                                                <div className='col-md-2 col-sm-2 col-2'>
                                                                        <div className='backarrow text-center mt-2'>
                                                                                <NavLink to={`/CustomerEmiPage?id=${id}`}><FaArrowLeft /></NavLink>
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-8 col-sm-8 col-8'>
                                                                        <div className='fandqboxheading text-center mt-2'>
                                                                                <span>F & <span className='veryy'>Q</span></span>
                                                                        </div>
                                                                </div>
                                                                <div className="col-md-2 col-sm-2 col-2">
                                                                        <div className='headernavbar text-left mt-2'>
                                                                                <Header />
                                                                        </div>
                                                                </div>
                                                        </div>

                                                        <div className='row'>
                                                                <div className='col-md-12 '>
                                                                        <div className='fandqbox mt-3'  onClick={() => toggleCollapse('section1')}>
                                                                                <span
                                                                                       
                                                                                >
                                                                                        Why we use your <b>Mobile Number?</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                {collapsedSections.section1 && (
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>Your mobile number is 498298461294619846</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-12 '>
                                                                <div className='fandqbox mt-3' onClick={() => toggleCollapse('section2')}>
                                                                                <span
                                                                                       
                                                                                >
                                                                                       Why we use <b>Ask for permissions ?</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                { collapsedSections.section2 &&(
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>Your mobile number is 498298461294619846</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-12 '>
                                                                <div className='fandqbox mt-3'  onClick={() => toggleCollapse('section3')}>
                                                                                <span
                                                                                      
                                                                                >
                                                                                       Why we use <b> KYC ?</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                { collapsedSections.section3 &&(
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>Your mobile number is 498298461294619846</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-12 '>
                                                                <div className='fandqbox mt-3'   onClick={() => toggleCollapse('section4')}>
                                                                                <span
                                                                                     
                                                                                >
                                                                                        Why we use your <b>Credit History?</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                {collapsedSections.section4 && (
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>Your mobile number is 498298461294619846</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-12 '>
                                                                <div className='fandqbox mt-3' onClick={() => toggleCollapse('section5')}>
                                                                                <span
                                                                                       
                                                                                >
                                                                                       Why we capture your <b>Personal and Employment History ?</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                { collapsedSections.section5 && (
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>Your mobile number is 498298461294619846</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-12 '>
                                                                <div className='fandqbox mt-3' onClick={() => toggleCollapse('section6')}>
                                                                                <span
                                                                                       
                                                                                >
                                                                                        Why we use your <b>Banking Detail and Analytics Report ?</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                {collapsedSections.section6 &&(
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>Your mobile number is 498298461294619846</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-12 '>
                                                                <div className='fandqbox mt-3' onClick={() => toggleCollapse('section7')}>
                                                                                <span
                                                                                        
                                                                                >
                                                                                        Why we do <b>E-sign ?</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                {collapsedSections.section7 &&(
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>Your mobile number is 498298461294619846</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-12 '>
                                                                <div className='fandqbox mt-3' onClick={() => toggleCollapse('section8')}>
                                                                                <span
                                                                                       
                                                                                >
                                                                                        Why we do <b>E-Mandate ?</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                {collapsedSections.section8 &&(
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>Your mobile number is 498298461294619846</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-12 '>
                                                                <div className='fandqbox mt-3'  onClick={() => toggleCollapse('section9')}>
                                                                                <span
                                                                                       
                                                                                >
                                                                                       What is Benefit of on time <b>Pay Repayment</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                {collapsedSections.section9 && (
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>A paragraph is defined as “a group of sentences or a single sentence that forms a unit” (Lunsford and Connors 116). Length and appearance do not determine whether a section in a paper is a paragraph. For instance, in some styles of writing, particularly journalistic styles, a paragraph can be just one sentence long.</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                                <div className='col-md-12 '>
                                                                <div className='fandqbox mt-3 mb-3'  onClick={() => toggleCollapse('section10')}>
                                                                                <span
                                                                                       
                                                                                >
                                                                                        <b>Contact Us</b>
                                                                                </span>

                                                                                {/* Collapsible Content */}
                                                                                {collapsedSections.section10 &&(
                                                                                        <div className='col-md-12'>
                                                                                        <div className='fandqcollapse'>
                                                                                                <p>Your mobile number is 498298461294619846</p>
                                                                                        </div>
                                                                                        </div>
                                                                                )}
                                                                        </div>
                                                                </div>                
                                                        </div>
                                                </div>
                                        </div>
                                        <div className='col-md-4 '></div>
                                </div>
                        </div>
                </>
        );
}
export default FandQ;