import React, { useEffect, useState } from 'react';
import "../App.css"
import { NavLink, useLocation } from 'react-router-dom';
import axios from 'axios';
import base_url from './api/Config';
import Header from './component/Header';
import { FaArrowLeft } from "react-icons/fa";
import { Modal } from 'react-bootstrap';
function Income() {

    const location = useLocation();
    const [showWhydo, setShowWhydo] = useState(false);
    // const [selectedImage, setSelectedImage] = useState(null); 
    const [selectedFile, setSelectedFile] = useState(null);
    const [isFileSelected, setIsFileSelected] = useState(false);

    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');

    useEffect(() => {
        const getIncome = async () => {
            try {
                // Fetching customer data
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                if (response.status === 200) {
                    // const data = response.data;
                    // window.alert("erro fetch data")
                } else {
                    console.error("Unexpected status code:", response.status);

                }
            } catch (error) {
                console.error("Error fetching customer data:", error);

            }
        };

        if (id) {
            getIncome();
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
    // const handleFileChange = (event) => {
    //     const file = event.target.files[0];
    //     if (file) {
    //         setSelectedImage(URL.createObjectURL(file)); 
    //         setIsFileSelected(true); 
    //     }
    // };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file && file.type === 'application/pdf') { // Check if the file is a PDF
            setSelectedFile(file);
            setIsFileSelected(true); // Show the upload button
        } else {
            alert('Please select a PDF file'); // Alert if the selected file is not a PDF
            setIsFileSelected(false); // Hide the upload button if the file is not valid
        }
    };

    return (
        <>

            <div className="container bgimagee">
                <div className="row">
                    <div className="col-md-12">
                        <div className="loginborder mt-5 mb-3">
                            <div className='row'>
                                <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                    <div className='backarrow text-center mt-2'>
                                        <NavLink to={`/Selfie?id=${id}`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>
                                <div className="col-md-8 col-sm-8 col-8">
                                    <div className="incomeheading text-center mt-2">
                                        <span>Income Verification &<span className='veryy'> Banking</span> </span>
                                    </div>
                                </div>
                                <div className="col-md-2 col-sm-2 col-2">
                                    <div className='headernavbar text-right mt-2 mr-2'>
                                        <Header />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="salarydetailss mt-3 text-center">
                                        <span>Please choose your salaried account detail here for instant loan approval</span>
                                    </div>
                                </div>
                            </div>

                            <div className="aggregatorbox">
                                <div className="row">
                                    <div className="col-md-8 col-sm-8 col-xs-8 col-8">
                                        <div className="accountaggregator">
                                            <span className="spansize pl-2">Verify Using Account </span>
                                            <span className="spansize pl-2">Aggregator</span><br />
                                            <ul className="ultextsize mt-2 pl-2">
                                                <li>No Physical Statement Required</li>
                                                <li>100% Safe & Secure</li>
                                                <li>Quick Approval</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-sm-4 col-xs-4 col-4">
                                        <div className="proceed mr-2 mt-5">
                                            <div className='submitbtn'>
                                                <NavLink to={`/IncomeVerification?id=${id}`}>Click Here</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="manualuploadbox">
                                <div className="row">
                                    <div className="col-md-8 col-sm-8 col-xs-8 col-8">
                                        <div className="verifyusing">
                                            <span className="spansize ml-2">Verify Using Manual Upload</span>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="sixmonths mt-2">
                                                <p>6 Months Bank Statement of Salary Account or Income Account</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-sm-4 col-xs-4 col-4">
                                        <div className="upload mr-2">
                                            {/* File Input */}
                                            <label htmlFor="image_name" className="btn btn-large photogal mt-4">
                                                Choose File
                                            </label>
                                            <input
                                                type="file"
                                                name="image_name"
                                                id="image_name"
                                                className="hide"
                                                // accept="image/*"
                                                accept="application/pdf"
                                                onChange={handleFileChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    {/* <div className="col-md-12 text-center">
                                        <div className='selectedimage'>
                                        {selectedImage && (
                                            <div className="mt-3">
                                                <img
                                                    src={selectedImage}
                                                    alt="Selected"
                                                    width="300px"
                                                    height="150px"
                                                    style={{border: '2px solid #ffbd59' }}
                                                />
                                            </div>                              
                                        )}
                                        </div>
                                    </div> */}
                                    <div className="col-md-12 col-sm-12 col-12">
                                        <div className="uploadbutton text-center">
                                            {/* Upload button, only visible if a file is selected */}
                                            {selectedFile && (
                                                <div className='file-name mt-3 text-center'>
                                                    <p><b>Selected File:</b> {selectedFile.name}</p> {/* Display the file name */}
                                                </div>
                                            )}
                                            {selectedFile && (
                                                <div className="pdf-preview mt-4 text-center">
                                                    <iframe
                                                        src={URL.createObjectURL(selectedFile)}
                                                        width="auto"
                                                        height="500px"
                                                        style={{ border: '2px solid #ffbd59', padding:'20px'}}
                                                        title="PDF Preview"
                                                    >
                                                    </iframe>
                                                </div>
                                            )}
                                            {isFileSelected && (
                                                 <button name="uploadbankstatement" id="uploadbankstatement" className='mt-2'>
                                                 <NavLink to={`/Approvedloan?id=${id}`}>Upload</NavLink>  
                                               </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-12">
                                <div className="bankdetails mt-5 mb-3 text-center">
                                    <span>Why we fetch Bank and ask for Bank Statement - <span onClick={handleShowWhydo} id='clickherecolor'>Click Here</span></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Modal show={showWhydo} onHide={handleCloseWhydo} backdrop="static" keyboard={false}>
                <Modal.Body>
                    <div className='text-justify'>
                        <strong>Fetching bank statements is done to verify a customer’s financial status, assess their income and spending habits, ensure they can meet loan repayments, and prevent fraudulent activities</strong>
                    </div>
                    <div className='text-center mt-5'>
                        <button name='okaybutton' id='okaybutton' onClick={handleCloseWhydo}>Okay</button>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}
export default Income;
