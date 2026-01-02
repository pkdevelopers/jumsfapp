import React, { useState, useEffect } from 'react';
import "../App.css";
import { NavLink, useLocation } from "react-router-dom";
import axios from 'axios';
import base_url from './api/Config';
import Header from './component/Header';
import { FaArrowLeft } from "react-icons/fa";
import { Modal } from 'react-bootstrap';
import PreLoader from './component/PreLoader';

function Approvedloan() {
    const [loanDetails, setLoanDetails] = useState(null); // Initialize with null for proper checking
    const location = useLocation();
    const [loanAmount, setLoanAmount] = useState('');
    const [emiAmount, setEmiAmount] = useState('');
    const [totalDeductions, setTotalDeductions] = useState('');
    const [apr, setApr] = useState('');
    const [intRate, setIntRate] = useState('');
    const [tenure, setTenure] = useState('');
    const [showEsign, setShowEsign] = useState(false);
    const [showAutodebit, setshowAutodebit] = useState(false);
    const [showKFSModal, setShowKFSModal] = useState(false);
    const [processFee, setprocessFee] = useState('');
    const [disbursementAmount, setdisbursementAmount] = useState('');
    const [interestAmount, setinterestAmount] = useState('');
    const [noOfInstalment, setnoOfInstalment] = useState('');

    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');
   

    useEffect(() => {
        const getLoanDetails = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                console.log(response.data);
                setLoanDetails(response.data);
                const data = response.data;
                setLoanDetails(data);
            } catch (error) {
                console.error("Error fetching loan data:", error);
            }
        };
        if (id) {
            getLoanDetails();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    const handleKFSClick = () => {
        setShowKFSModal(true);
    };
    const closeModal = () => {
        setShowKFSModal(false);
    };

    useEffect(() => {
        const getLoanDetails = async () => {
            try {
                const response = await axios.get(`${base_url}/api/userProduct/application`, { params: { id } });
                console.log(response.data);
                const data = response.data;
                setLoanDetails(response.data); // Set the loan details
                setLoanAmount(data.loanAmount || '');
                setEmiAmount(data.emiAmount || '');
                setTotalDeductions(data.totalDeductions || '');
                setApr(data.apr || '');
                setTenure(data.tenure || '');
                setIntRate(data.intRate || '');
                setnoOfInstalment(data.noOfInstalment || '');
                setprocessFee(data.processFee || '');
                setdisbursementAmount(data.disbursementAmount || '');
                setinterestAmount(data.interestAmount || '');
            } catch (error) {
                console.error("Error fetching loan data:", error);
            }
        };

        if (id) {
            getLoanDetails();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    const handleCloseEsign = () => {
        setShowEsign(false);
    };

    const handleEsign = () =>{
        setShowEsign(true);
    }

    const handleCloseAutodebit = () => {
        setshowAutodebit(false);
    };

    const handleAutodebit = () =>{
        setshowAutodebit(true);
    }

    return (
        <>
        <PreLoader/>
            <div className="container approvedloan">
                <div className="row">
                    <div className="col-md-4"></div>

                    <div className="col-md-4">
                        <div className="loginborder mt-5 mb-5">
                            <div className='row'>
                                <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                    <div className='backarrow text-center mt-2'>
                                        <NavLink to={`/IncomeSuccess`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>
                                <div className="col-md-8 col-sm-8 col-8">
                                    <div className="approvedloan mt-2  text-center">
                                        <span>Your Approved Loan</span>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                    <div className='headernavbar mt-2 mr-2'>
                                        <Header />
                                    </div>
                                </div>
                            </div>

                            <div className="innerborder">
                                <div className="col-md-12">
                                    {loanDetails ? (
                                        <table className="approvedloantable mt-2">
                                            <tr>
                                                <th>Loan Amount</th>
                                                <th className="">Tenure</th>
                                            </tr>
                                            <tr>
                                                <td className=''>{loanAmount || loanDetails.loanAmount} /-</td>
                                                <td className="">{tenure || loanDetails.tenure} Days</td>
                                            </tr>
                                            <tr>
                                                <th>ROI</th>
                                                <th className="">Processing Fee</th>
                                            </tr>
                                            <tr>
                                                <td className=''>{intRate || loanDetails.intRate} %</td>
                                                <td className=" ">{totalDeductions || loanDetails.totalDeductions} /-</td>
                                            </tr>
                                            <tr>
                                                <th>APR</th>
                                                <th className="">Repayment</th>
                                            </tr>
                                            <tr>
                                                <td className=''>{apr || loanDetails.apr} %</td>
                                                <td className=" ">{emiAmount || loanDetails.emiAmount} /-</td>
                                            </tr>
                                        </table>

                                    ) : (
                                        <p>Loading loan details...</p>
                                    )}

                                    <div className="col-md-12">
                                        <div className="moreinfo mt-3 text-center">
                                            <span> For more info - <span onClick={handleKFSClick} className='moreinfoo'>Click Here</span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-12">
                                <div className="submitbutton mt-4 mb-3">
                                <NavLink to={`/Employmentdetails?id=${id}`}><input type="button" value="Proceed" /></NavLink>

                                </div>
                            </div>

                            <div className="col-md-12">
                                <div className="esign text-center">
                                    <p className="mb-1">Why we do E-Sign - <span onClick={handleEsign} id='clickherecolor'>Click Here</span></p>
                                    <p>Why we do Auto Debit - <span onClick={handleAutodebit} id='clickherecolor'>Click Here</span> </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                    <Modal show={showEsign} onHide={handleCloseEsign} backdrop="static" keyboard={false}>
                    <Modal.Body>
                    <div className='text-justify'>
                        <strong>E-signing is done to streamline the signing process, enhance security, ensure authenticity, provide a legal record of consent, and facilitate quicker transactions without the need for physical paperwork.</strong>
                    </div>
                    <div className='text-center mt-5'>
                    <button name='okaybutton'id='okaybutton' onClick={handleCloseEsign}>Okay</button>
                    </div>
                    </Modal.Body>             
                    </Modal>
                    
                    <Modal show={showAutodebit} onHide={handleCloseAutodebit} backdrop="static" keyboard={false}>
                    <Modal.Body>
                    <div className='text-justify'>
                        <strong>Auto debit is used to ensure timely payments, reduce the risk of missed or late payments, simplify the billing process for customers, enhance cash flow management for businesses, and provide convenience for both parties by automating recurring transactions</strong>
                    </div>
                    <div className='text-center mt-5'>
                    <button name='okaybutton'id='okaybutton' onClick={handleCloseAutodebit}>Okay</button>
                    </div>
                    </Modal.Body>             
                    </Modal>
                     {/* KFS Modal */}
                     <Modal show={showKFSModal} onHide={closeModal} backdrop="static" keyboard={false}>
                                <Modal.Header closeButton></Modal.Header>
                                <Modal.Body>
                                    <div className='col-md-12 col-sm-12 col-12'>
                                        <div id='modalBody'>
                                            <div className='col-md-12 col-sm-12 col-12'>
                                                <div className='keyfactheading text-center'>
                                                    <h5><u><b>Key Fact Statement </b></u></h5>
                                                </div>
                                            </div>
                                            <div className='col-md-12 col-sm-12 col-12 prabhat'>
                                                <div className='keyfactpara text-justify mt-3'>
                                                    <h5 className='text-left'>  Dear  {loanDetails?.name || ''} </h5>
                                                    <p>Please refer to your application related to the credit facility from Lender made through the
                                                        digital lending application by Fintech Name (“Brand  Name App/Web”).
                                                    </p>
                                                    <p>
                                                        We are happy to provide the credit facility on the following broad Terms & Conditions
                                                    </p>
                                                </div>
                                            </div>

                                            <div className='col-md-12 col-sm-12 col-12'>
                                                <div className='keyfactpara mt-3'>
                                                    <ol type='A'>
                                                        <li><b><u>Payment Related Terms</u></b></li>


                                                        <div className="table-container">
                                                            <table className="payment-table table-responsive">
                                                                <thead>
                                                                    <tr>
                                                                        <th colSpan={1}></th>
                                                                        <th>Details</th>
                                                                        <th></th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {/* Principal, Fees & Charges Section */}
                                                                    <tr>
                                                                        <td colSpan={1}></td>
                                                                        <td>1) Loan Term (in months)</td>
                                                                        <td>{tenure || loanDetails?.tenure} Days</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td colSpan={1} rowSpan={5}>Principal,Fees & Charges </td>
                                                                        <td>2) Loan Amount (in INR)</td>
                                                                        <td>{loanAmount || loanDetails?.loanAmount} /-</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td>3) Up-front charges</td>
                                                                        <td colSpan={1}></td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>a) Processing fees (in INR)</td>
                                                                        <td>Rs {processFee || loanDetails?.processFee}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>b) Others (if any)</td>
                                                                        <td>NA</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>4) Net Disbursed Amount (in INR)</td>
                                                                        <td>{disbursementAmount || loanDetails?.disbursementAmount} /-</td>
                                                                    </tr>

                                                                    {/* Interest Section */}
                                                                    <tr>
                                                                        <td colSpan={1} rowSpan={3} className="section-header">Interest</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>5) Total interest payable during the tenure of the loan (in INR)</td>
                                                                        <td>{interestAmount || loanDetails?.interestAmount}/-</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td col>6) Annual Percentage Rate ("APR")</td>
                                                                        <td>{apr || loanDetails?.apr}%</td>
                                                                    </tr>

                                                                    {/* Repayment Section */}
                                                                    <tr>
                                                                        <td colSpan={1} rowSpan={5} className="section-header">Repayment</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>7) Repayment frequency</td>
                                                                        <td></td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>8) Number of instalments of repayment</td>
                                                                        <td>{noOfInstalment || loanDetails?.noOfInstalment}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>9) Amount of each repayment instalment ("Instalment Amount")</td>
                                                                        <td></td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>10) Total amount to be repaid by the Customer (in INR)</td>
                                                                        <td>Rs 24500.00</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td colSpan={3} className='text-center'>CONTINGENT CHARGES</td>
                                                                    </tr>
                                                                    <tr>

                                                                        <td colSpan={2}>11) Lock-in Period</td>
                                                                        <td >3 days</td>
                                                                    </tr>
                                                                    <tr>

                                                                        <td colSpan={2}>12)Prepayment Charges (in INR)</td>
                                                                        <td>1% of the principal paid or INR 250 whichever is higher unless prepaid after the Lock-in Period (GST Applicable)</td>
                                                                    </tr>
                                                                    <tr>

                                                                        <td colSpan={2}>13) Late Payment Charges</td>
                                                                        <td>One time fee of INR 300 for failure in making payment on the Due Dates and
                                                                            36 % per annum on the Overdue Amount, along with applicable GST.
                                                                        </td>
                                                                    </tr>
                                                                    <tr>

                                                                        <td colSpan={2}>14) Other charges (if any)</td>
                                                                        <td>NA</td>
                                                                    </tr>
                                                                    <tr>

                                                                        <td colSpan={2}>15) Recovery Agency</td>
                                                                        <td>Fintech Name</td>
                                                                    </tr>
                                                                    <tr>

                                                                        <td colSpan={2}>16) Lender</td>
                                                                        <td>JUMSF</td>
                                                                    </tr>

                                                                </tbody>
                                                            </table>
                                                        </div>
                                                        <li><b><u>Cooling-off Period</u></b></li>
                                                        <p className='text-justify'>You may, within 3 days from availing the Loan, prepay the Loan by paying the principal amount and the proportionate APR without any prepayment penalty or Prepayment Charges.

                                                        </p>

                                                        <li><b><u>Customer Support</u></b></li>
                                                        <div className="table-container">
                                                            <table className="payment-table table-responsive">
                                                                <tbody className='paddingtable'>
                                                                    <tr>
                                                                        <td colSpan={2}>It is our constant endeavour to provide you with the best possible service and care. In case of any grievances (including concerns about staff behaviour) you may reach out to the Grievance Redressal Officer (“GRO”) of either the Lender or Fintech Name (“Brand  Name App/Web”).and Branch as per the details provided below:</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <ul className='removetabledots'>
                                                                                <li className='text-center'><b><u>Lender</u></b></li>
                                                                                <li>Name – Virendra Gehot</li>
                                                                                <li>Email id: - admin@jumsf.com</li>
                                                                                <li>Address: Unit no 403, 4th Floor, MGF Metropolis Mall, MG Road, Gurgaon, Haryana-122001</li>
                                                                            </ul>
                                                                        </td>
                                                                        <td>
                                                                            <ul className='removetabledots text-left'>
                                                                                <li className='text-center'><b><u>Fintech Name</u></b></li>
                                                                                <li>Name:{loanDetails?.name || ''}</li>
                                                                                <li>Email id:{loanDetails?.emailId || ''}</li>
                                                                                <li>Contact No:{loanDetails?.mobileNo || ''}</li>
                                                                                <li>Address:</li>
                                                                            </ul>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>

                                                        <p><u>Recovery Mechanism</u></p>
                                                        <ol type='1' className='text-justify'>
                                                            <li>shall act as a recovery agent on behalf of the Lender; any change in the recovery agency shall be notified to the Borrower through email/sms/ physical notice or updated on the Brand  Name App/website</li>
                                                            <li>Us or Brand  Name or Our or our representatives may reach out to You to remind You to repay your overdue amounts. These communications will be undertaken either in person, emails,physical notice, SMS, IVR or tele-calling.</li>
                                                            <li>3.	You have the right to review the credentials of our agent visiting you. All calls and visits will be made between 8.00 AM to 7.00 PM and be recorded as per the requirement of the code of conduct stipulated by the Reserve Bank of India.</li>
                                                        </ol>

                                                    </ol>
                                                </div>
                                            </div>

                                            <div className='col-md-12 col-sm-12 col-12'>
                                                <div className='sanctionletter text-justify'>
                                                    <h5>Dear{loanDetails?.name || ''},</h5>
                                                    <p>Please refer to your application related to the credit facility from JUMSF made through the digital lending application owned by FIntech Name (“Brand name App/Web”).</p>
                                                    <p>We are happy to provide the credit facility on the following broad Terms & Conditions.</p>

                                                    <div className='col-md-12 col-sm-12 col-12'>
                                                        <div className='sanctiontable'>
                                                            <table className='sanction table-responsive'>
                                                                <thead>
                                                                    <tr>
                                                                        <th>#</th>
                                                                        <th>Description</th>
                                                                        <th>Particulars</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    <tr>
                                                                        <td>1</td>
                                                                        <td>Lender Name</td>
                                                                        <td>JUMSF</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>2</td>
                                                                        <td>Loan Amount</td>
                                                                        <td>Rs 24500.00</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>3</td>
                                                                        <td>Sanction Date</td>
                                                                        <td>24-Jul-2024</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>4</td>
                                                                        <td>Sanction Amount</td>
                                                                        <td>Rs 24500.00</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>5</td>
                                                                        <td>Purpose</td>
                                                                        <td>Purpose Loan</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>6</td>
                                                                        <td>Tenor (months)</td>
                                                                        <td>1</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>7</td>
                                                                        <td>Availability Period</td>
                                                                        <td>30 days from the date of sanction</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>8</td>
                                                                        <td>Repayment Start Date</td>
                                                                        <td>05-Sep-2024</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>9</td>
                                                                        <td>Repayment Details</td>
                                                                        <td>Please refer to the Annexure for the detailed repayment schedule under the Loan Terms and Conditions</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>10</td>
                                                                        <td>Interest*</td>
                                                                        <td>Rs 0.00</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>11</td>
                                                                        <td>Lock-in Period</td>
                                                                        <td>3 Days</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>12</td>
                                                                        <td>Processing Fees	Rs 867.30</td>
                                                                        <td>Rs 867.30</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>13</td>
                                                                        <td>Late Payment Charges</td>
                                                                        <td>One time fee of INR 300 for failure in making payment on the Due Dates and 36% per annum on the overdue amount, along with applicable GST.</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>14</td>
                                                                        <td>Prepayment Charges</td>
                                                                        <td>1% of the principal paid or INR 250 whichever is higher unless prepaid after the Lock-in Period (GST Applicable)</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>15</td>
                                                                        <td>Recovery Agency</td>
                                                                        <td>Fintech Name; any change in the recovery agency shall be notified to the Borrower through email/sms/ physical notice or updated on the Brand Name</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>16</td>
                                                                        <td>Other Conditions</td>
                                                                        <td>
                                                                            <ol type='i'>
                                                                                <li>You can make an early repayment of the amounts due under this loan, in part or in full, at any time.</li>
                                                                                <li>We may collect amounts payable by You on our behalf using the National Automated Clearing House mandate or similar payment mandates provided by You.</li>
                                                                                <li>Non-payment of amounts due on the relevant due dates may have adverse consequences including: (i) having your details reported to the credit bureaus; and (ii) suitable legal action as may be necessary to recover the outstanding amounts.</li>
                                                                            </ol>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>

                                                    <p className='mt-3'>This offer is valid up to 30 working days from the date of issue of this letter.</p>
                                                    <p>This Sanction Letter may not be construed as a binding commitment on us to disburse the above mentioned credit facility, unless you have accepted the standard loan terms in a form and manner acceptable to us and the conditions for disbursal set out therein are fulfilled to our satisfaction.</p>

                                                </div>
                                            </div>
                                           
                                                <div className='col-md-12 col-sm-12 col-12'>
                                                    <div className='text-right mt-5 '>
                                                        <button id='okaybutton' name='okaybutton' onClick={closeModal}>
                                                            Okay
                                                        </button>
                                                    </div>
                                                </div>
                                             
                                       
                                        </div>
                                    </div>
                                </Modal.Body>
                            </Modal>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Approvedloan;
