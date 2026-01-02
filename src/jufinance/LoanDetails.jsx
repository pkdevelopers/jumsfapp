import React, { useState, useEffect, useRef } from 'react';
import "../App.css";
import { useLocation, NavLink } from 'react-router-dom';
import Header from './component/Header';
import base_url from './api/Config';
import axios from 'axios';
import { FaArrowLeft, FaEyeSlash, FaDownload } from "react-icons/fa";
import Modal from 'react-bootstrap/Modal';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const LoanDetails = () => {
    const [loanDetails, setLoanDetails] = useState(null);
    const [userDetails, setUserDetails] = useState(null);
    // const [emiDetails, setEmiDetails] = useState(null);
    const [repaymentDetails, setRepaymentDetails] = useState(null);
    const [loanStatement, setLoanStatement] = useState(null);
    const [showLoanAgreementModal, setShowLoanAgreementModal] = useState(false);
    const [showKFSModal, setShowKFSModal] = useState(false);
    const [showLoanStatementModal, setShowLoanStatementModal] = useState(false);
    const location = useLocation();
    // const [loanAmount, setLoanAmount] = useState('');
    // const [status, setstatus] = useState('');
    // const [tenure, setTenure] = useState('');
    // const [processFee, setprocessFee] = useState('');
    // const [disbursementAmount, setdisbursementAmount] = useState('');
    // const [interestAmount, setinterestAmount] = useState('');
    // const [apr, setApr] = useState('');
    // const [noOfInstalment, setnoOfInstalment] = useState('');
    ;

    const useQuery = () => {
        return new URLSearchParams(location.search);
    };

    const queryParams = useQuery();
    const id = queryParams.get('id');
 
    // const applicationId = queryParams.get('applicationId');

    useEffect(() => {
        const getUserDetails = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, { params: { id } });
                console.log(response.data);
                setUserDetails(response.data);
                const data = response.data;
                setUserDetails(data);
            } catch (error) {
                console.error("Error fetching loan data:", error);
            }
        };
        if (id) {
            getUserDetails();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    useEffect(() => {
        const LoanStatement = async () => {
            try {
                const response = await axios.get(`${base_url}/api/keyFact/keyFactByAppId?id=${id}`);
                console.log(response.data);
                setLoanStatement(response.data);
                const data = response.data;
                setLoanStatement(data);
            } catch (error) {
                console.error("Error fetching loan data:", error);
            }
        };
        if (id) {
            LoanStatement();
        }
    }, [id]);

    useEffect(() => {
        const getLoanDetails = async () => {
            try {
                const response = await axios.get(`${base_url}/api/userProduct/application?id=${id}`,);
                console.log(response.data);
                const data = response.data;
                setLoanDetails(data);
                // setLoanAmount(data.loanAmount || '');
                // setstatus(data.status || '');
                // setApr(data.apr || '');
                // setnoOfInstalment(data.noOfInstalment || '');
                // setTenure(data.tenure || '');
                // setprocessFee(data.processFee || '');
                // setdisbursementAmount(data.disbursementAmount || '');
                // setinterestAmount(data.interestAmount || '');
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

    const handleLoanAgreementClick = () => {
        setShowLoanAgreementModal(true);
    };
    const handleLoanStatementClick = () => {
        setShowLoanStatementModal(true);
    };

    const closeModal = () => {
        setShowLoanAgreementModal(false);
        setShowKFSModal(false);
        setShowLoanStatementModal(false);
    };

    const nocContentRef = useRef(null);
    // const LoanStatementPdf = async () => {
    //     const input = nocContentRef.current;

    //     if (input) {
    //         const originalBackgroundColor = input.style.backgroundColor;
    //         input.style.backgroundColor = 'transparent';

    //         // Adjust font size for better visibility
    //         input.style.fontSize = '16px';

    //         // Capture the content as an image with a lower scale for smaller size
    //         const canvas = await html2canvas(input, { scale: 1.5 });  // Adjust the scale as needed
    //         const imgData = canvas.toDataURL('image/jpeg', 1);  // Use JPEG with a quality of 0.7

    //         const pdf = new jsPDF('p', 'mm', 'a4');
    //         const imgWidth = 250; // A4 width in mm
    //         const pageHeight = 400; // A4 height in mm
    //         const imgHeight = (canvas.height * imgWidth) / canvas.width;

    //         const margin = 0;


    //         let heightLeft = imgHeight;
    //         let position = margin;

    //         pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight - margin * 2);
    //         heightLeft -= pageHeight;

    //         while (heightLeft >= 0) {
    //             position = heightLeft - imgHeight + margin;
    //             pdf.addPage();
    //             pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight - margin * 2);
    //             heightLeft -= pageHeight;
    //         }


    //         pdf.save('Loan_agreement.pdf', { returnPromise: true }).then(() => {

    //             input.style.backgroundColor = originalBackgroundColor;

    //             input.style.fontSize = '';
    //         });
    //     }
    // };
    // const KFSPdf = async () => {
    //     const input = nocContentRef.current;

    //     if (input) {
    //         const originalBackgroundColor = input.style.backgroundColor;
    //         input.style.backgroundColor = 'transparent';

    //         // Adjust font size for better visibility
    //         input.style.fontSize = '10px';

    //         // Capture the content as an image with a lower scale for smaller size
    //         const canvas = await html2canvas(input, { scale: 2 });  // Adjust the scale as needed
    //         const imgData = canvas.toDataURL('image/jpeg', 1);  // Use JPEG with a quality of 0.7

    //         const pdf = new jsPDF('p', 'mm', 'a4');
    //         const imgWidth = 210; // A4 width in mm
    //         const pageHeight = 297; // A4 height in mm
    //         const imgHeight = (canvas.height * imgWidth) / canvas.width;

    //         const margin = 10;


    //         let heightLeft = imgHeight;
    //         let position = margin;

    //         pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight - margin * 2);
    //         heightLeft -= pageHeight;

    //         while (heightLeft >= 0) {
    //             position = heightLeft - imgHeight + margin;
    //             pdf.addPage();
    //             pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight - margin * 2);
    //             heightLeft -= pageHeight;
    //         }


    //         pdf.save('KFS.pdf', { returnPromise: true }).then(() => {

    //             input.style.backgroundColor = originalBackgroundColor;

    //             input.style.fontSize = '';
    //         });
    //     }
    // };
    const LoanStatementPdf = async () => {
        const input = nocContentRef.current;
    
        if (input) {
            const originalBackgroundColor = input.style.backgroundColor;
            input.style.backgroundColor = 'transparent';
    
            // Adjust font size for better visibility
            input.style.fontSize = '8px';
    
            // Capture the content as an image with a specified scale
            const canvas = await html2canvas(input, { scale: 2 });
            const imgData = canvas.toDataURL('image/jpeg', 1);
    
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pageWidth = pdf.internal.pageSize.getWidth(); // A4 width in mm (210mm)
            const pageHeight = pdf.internal.pageSize.getHeight(); // A4 height in mm (297mm)
    
            const margin = 10; // Set margin value
            const imgWidth = pageWidth - margin * 2; // Adjust width to account for margins
            const imgHeight = (canvas.height * imgWidth) / canvas.width; // Calculate height while maintaining aspect ratio
    
            let heightLeft = imgHeight;
            let position = margin;
    
            // Add the first page with the image and specified margins
            pdf.addImage(imgData, 'JPEG', margin, position, imgWidth, imgHeight);
            heightLeft -= pageHeight - margin;
    
            // Add additional pages if content overflows
            while (heightLeft > 0) {
                position = margin - heightLeft;
                pdf.addPage();
                pdf.addImage(imgData, 'JPEG', margin, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }
    
            // Save the PDF and restore the original styles
            pdf.save('Loan_agreement.pdf', { returnPromise: true }).then(() => {
                input.style.backgroundColor = originalBackgroundColor;
                input.style.fontSize = '';
            });
        }
    };
    const KFSPdf = async () => {
        const input = nocContentRef.current;
    
        if (input) {
            const originalBackgroundColor = input.style.backgroundColor;
            input.style.backgroundColor = 'transparent';
    
            // Adjust font size for better visibility
            input.style.fontSize = '8px';
    
            // Capture the content as an image with a specified scale
            const canvas = await html2canvas(input, { scale: 2 });
            const imgData = canvas.toDataURL('image/jpeg', 1);
    
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pageWidth = pdf.internal.pageSize.getWidth(); // A4 width in mm (210mm)
            const pageHeight = pdf.internal.pageSize.getHeight(); // A4 height in mm (297mm)
    
            const margin = 10; // Set margin value
            const imgWidth = pageWidth - margin * 2; // Adjust width to account for margins
            const imgHeight = (canvas.height * imgWidth) / canvas.width; // Calculate height while maintaining aspect ratio
    
            let heightLeft = imgHeight;
            let position = margin;
    
            // Add the first page with the image and specified margins
            pdf.addImage(imgData, 'JPEG', margin, position, imgWidth, imgHeight);
            heightLeft -= pageHeight - margin;
    
            // Add additional pages if content overflows
            while (heightLeft > 0) {
                position = margin - heightLeft;
                pdf.addPage();
                pdf.addImage(imgData, 'JPEG', margin, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }
    
            // Save the PDF and restore the original styles
            pdf.save('Loan_agreement.pdf', { returnPromise: true }).then(() => {
                input.style.backgroundColor = originalBackgroundColor;
                input.style.fontSize = '';
            });
        }
    };
    const LoanAgreementPdf = async () => {
        const input = nocContentRef.current;
    
        if (input) {
            const originalBackgroundColor = input.style.backgroundColor;
            input.style.backgroundColor = 'transparent';
    
            // Adjust font size for better visibility
            input.style.fontSize = '8px';
    
            // Capture the content as an image with a specified scale
            const canvas = await html2canvas(input, { scale: 2 });
            const imgData = canvas.toDataURL('image/jpeg', 1);
    
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pageWidth = pdf.internal.pageSize.getWidth(); // A4 width in mm (210mm)
            const pageHeight = pdf.internal.pageSize.getHeight(); // A4 height in mm (297mm)
    
            const margin = 10; // Set margin value
            const imgWidth = pageWidth - margin * 2; // Adjust width to account for margins
            const imgHeight = (canvas.height * imgWidth) / canvas.width; // Calculate height while maintaining aspect ratio
    
            let heightLeft = imgHeight;
            let position = margin;
    
            // Add the first page with the image and specified margins
            pdf.addImage(imgData, 'JPEG', margin, position, imgWidth, imgHeight);
            heightLeft -= pageHeight - margin;
    
            // Add additional pages if content overflows
            while (heightLeft > 0) {
                position = margin - heightLeft;
                pdf.addPage();
                pdf.addImage(imgData, 'JPEG', margin, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }
    
            // Save the PDF and restore the original styles
            pdf.save('Loan_agreement.pdf', { returnPromise: true }).then(() => {
                input.style.backgroundColor = originalBackgroundColor;
                input.style.fontSize = '';
            });
        }
    };
    

    useEffect(() => {
        const getRepaymentDetails = async () => {
            try {
                const response = await axios.get(`${base_url}/api/approveRejectLoan/getRepaymentByAppList?applicationId=${id}`);
                console.log(response.data);
                setRepaymentDetails(response.data);
                const data = response.data;
                setRepaymentDetails(data);
            } catch (error) {
                console.error("Error fetching Repayment data:", error);
            }
        };
        if (id) {
            getRepaymentDetails();
        } else {
            console.error("ID is null or undefined");
        }
    }, [id]);

    // useEffect(() => {
    //     const getEmiDetails = async () => {
    //         try {
    //             const response = await axios.get(`${base_url}/api/approveRejectLoan/getRepaymentByApplication?applicationId=${applicationId}&id=${id}`);
    //             console.log(response.data);
    //             setEmiDetails(response.data);
    //             const data = response.data;
    //             setEmiDetails(data);
    //         } catch (error) {
    //             console.error("Error fetching Emi data:", error);
    //         }
    //     };
    //     if (id) {
    //         getEmiDetails();
    //     } 
    // }, [id]);


    return (
        <>
            <div className="container bgimagee">
                <div className="row ">
                    <div className="col-md-4"></div>
                    <div className="col-md-4 ">
                        <div className="loginborder mt-3">
                            <div className='row'>
                                <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                    <div className='backarrow text-center mt-2'>
                                        <NavLink to={`/CustomerEmiPage?id=${id}`}><FaArrowLeft /></NavLink>
                                    </div>
                                </div>
                                <div className='col-md-8 col-sm-8 col-8'>
                                    <div className="panverify text-center mt-2">
                                        <span><b>Loan Details</b></span>
                                    </div>
                                </div>
                                <div className="col-md-2 col-sm-2 col-2">
                                    <div className='headernavbar text-left mt-2 mr-2'>
                                        <Header />
                                    </div>
                                </div>
                            </div>

                            <div className='row'>
                                <div className='col-md-12'>
                                    <div className="loanidbox text-center mt-3 mb-4">
                                        <div className="col-md-12">
                                            <div className="loanidd mt-1 text-left">
                                                <span>Loan id {id || loanDetails?.id}</span>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className='col-md-7 col-sm-7 col-7'>
                                                <table className="loanamountttt table-responsive mb-3">
                                                    <th className="" colSpan="2"><b>Loan Amount - {loanDetails?.loanAmount || ''} /-</b></th>
                                                    <tr>
                                                        <td className='text-left'>KFS</td>
                                                        <td className='eyeslashcolor' onClick={handleKFSClick}><FaEyeSlash /></td>
                                                    </tr>
                                                    <tr>
                                                        <td className='text-left'>Loan Agreement</td>
                                                        <td className='eyeslashcolor' onClick={handleLoanAgreementClick}><FaEyeSlash /></td>
                                                    </tr>
                                                    <tr>
                                                        <td className='text-left'>Loan Statement</td>
                                                        <td className='eyeslashcolor' onClick={handleLoanStatementClick}><FaEyeSlash /></td>
                                                    </tr>
                                                </table>
                                            </div>
                                            <div className='col-md-5 col-sm-5 col-5'>
                                                <div className='sidebuttons mt-5'>
                                                    <input type="button" name="active" id="active" value={loanDetails?.status || ''} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Loan Agreement Modal */}
                            <Modal show={showLoanAgreementModal} onHide={closeModal} backdrop="static" keyboard={false}>
                                <Modal.Header closeButton></Modal.Header>
                                <Modal.Body>
                                    <div className='col-md-12 col-sm-12 col-12'>
                                        <div id="modalBody">
                                            <div className='col-md-12 col-sm-12 col-12' >
                                                <div className='loanagreement text-justify' ref={nocContentRef}>
                                                    <h5 className='text-center'><u><b>Loan Agreement</b></u></h5>
                                                    <p>This Loan Agreement is made on this Saturday of 27 Jul, 2024 , at Haryana, India. (the “Effective Date”)</p>
                                                    <p>By and Between</p>
                                                    <p>JUMSF, is a non-banking finance company registered with the Reserve Bank of India (“RBI”), having corporate identity number U72900MH1999PLC122849 and its registered office at 1st Floor, Commerz II, CTS NO 95 4 B 3 & 4 590, Oberai Garden CityOff Western ExpressHighway, Goregaon East, Mumbai,, Maharashtra, India, 400063 (hereinafter collectively referred to as the “Lender” or “Us” or “We”)</p>
                                                    <p>Mr/Ms/Mrs. <b>{userDetails?.name || ''}</b>, bearing PAN <b>{userDetails?.panNo || ''}</b> son of/ daughter of <b>{loanDetails?.fatherName || ''}</b>, an adult Indian Citizen and Indian Resident, residing at S / O : Nahim Babu , Landmark : village - khateta , Area / Locality / Sector . post - kalyanpur , Village / Town / City : Khateta , District : Bareilly . P . O . Kalyanpur , State : Uttar Pradesh , Pin Code : 243302 (hereinafter referred to as "Borrower", which expression shall, unless it be repugnant to or inconsistent with the subject or context, mean and include the legal heirs, legal representatives, executors, administrators and permitted assigns) The Borrower, more particularly described in KFS here in below (“You”, “Your”, or “Borrower”)</p>
                                                    <p>This Loan is facilitated through digital lending application and website, “Brand  Name” developed and owned by the Fintech Name, a company registred under Companies Act, 2013 with CIN number U67190HR2022PTC101461and having its registered office at Unit no.404, MGF Metropolis Mall, MG Road Gurugram-12200.1 also acting as a Lending Service Provider for the Lender, to extend the Loan to the eligible users of Brand  Name App and shall be valid and remain in force until all amounts payable, under these Loan Terms, is repaid in full by You to Us.</p>
                                                    <p><b>Key Fact Statement (“KFS”) and Loan Terms</b></p>
                                                    <p>The Key Fact Statement (“KFS”) Cum Saction Letter are issued with reference to this Loan shall be read with and form an integral part of these Loan Terms. A copy of the Key Fact Statement (“KFS”) Cum Saction Letter have been provided herein above. The Loan Terms shall be deemed to include all declarations, communications, confirmations of any form that may have been provided by You for the purpose of availing this Loan through Brand  Name.</p>
                                                    <p><b>Loan:</b> Subject to and upon the terms and conditions contained herein, We have agreed to make available to You and You agree to borrow from Us a term loan (“Loan”) of amounts not exceeding those specified in Key Fact Statement (“KFS”) Cum Saction Letter. </p>
                                                    <p>The term of the Loan shall be the period starting from the date of disbursement, as is stated in Sanction Letter. The proceeds of all disbursements of Loan shall be utilised by the Borrower solely for the Purpose, as stated in Key Fact Statement (“KFS”) Cum Saction Letter.</p>
                                                    <p>Interest: The Interest rate as detailed in the KFS (“APR”) shall be payable along with the principal repayment instalments in accordance with the Repayment Schedule provided under the Annexure herein below. </p>
                                                    <p>Availability Period: The Loan may be availed by You on or before the expiry of the Availability</p>
                                                    <p>Period set out in the Key Fact Statement (“KFS”) And Saction Letter. The Lender may, at its discretion, make available the Loan after the expiry of the Availability Period.</p>
                                                    <p>Processing Fee: Processing Fee as specified in the Key Fact Statement (“KFS”) and Saction Letter will be charged to You and will be payable to Us in addition to the other amounts due under these Loan Terms. This Processing Fee is non-refundable even if the Loan is cancelled by the You after the expiry one day from the disbursement date.</p>
                                                    <p>Total Amount: The total amount of Loan Amount and APR scheduled to be repayable by You to Lender is (“Total Amount”).</p>
                                                    <p>Instalment Amount: The monthly instalment, being the aggregate of the principal and interest amount payable by You. (“Instalment Amount”).</p>
                                                    <p className='mt-2 mb-2'>REPAYMENT</p>
                                                    <p>You are required to pay the total Outstanding Amount as specified in the Annexure herein below Each date on which a repayment instalment is payable as set out in the Repayment Schedule shall be individually and collectively referred to as the “Due Date”.</p>
                                                    <p>You acknowledge that, on each Due Date, We may debit Your bank account which You have registered with Us (“Bank Account”) on Brand  Name App, by obtaining from   You one or more of the following as may be requested by Us:</p>
                                                    <p>National Automated Clearing House (NACH) mandate in a form and manner acceptable to Us; or Other payment modes like net-banking, debit card via payment gateway as may be acceptable to Us.</p>
                                                    <p>You undertake to deliver standing instruction (for auto debit) to the Lender through Brand  Name App or any other instrument acceptable to Lender towards his payment obligations. You agree, acknowledge and confirm that </p>
                                                    <p>We or any person acting on Our behalf, are entitled to and are authorised to debit your Bank Account on each Due Date for the amount due and payable by You on such Due Date, without any further consent, approval or action from You. You understand that none of such instruments is a security and shall not be treated as such in the event of any dispute.</p>
                                                    <p>If the relevant Installment Amount is not available for collection by Us in full on a Due Date, We will charge a Late Payment Charges as set out in the Key Fact Statement (“KFS”) Cum Saction Letter. We may try to debit Your Bank Account at a later stage and on more than one occasion for all or any part of the Total Amount due along with any other amounts that may be due from You. If We are unable to collect payment from the Bank Account, We may seek payment from the second bank account and on multiple occasions, for all or part of the Total Amount and other charges due, until all amounts payable in respect of the Loan are paid in full. Neither Us or Brand  Name shall be liable for any bounce charges levied on Your Bank Account by the bank You are holding the account with.</p>
                                                    <p>You have the right to receive the loan statement, on request, and free of charge, at any time throughout the Tenure, on the Brand  Name App.</p>
                                                    <p>If You do not repay any portion of the amounts payable by you under these Loan Terms on the relevant due date, You are in ‘default’. We reserve the right to charge interest on the Total Amounts remaining unpaid by You. Late Payment Charges after default will be calculated daily and applied to the Total Amount You understand and agree that such Late Payment Charges are genuine pre-estimates of the loss that may occur to us as a result of your non-payment and these are not in the nature of penalties.</p>
                                                    <p className='mt-2 mb-2'></p>
                                                    <p>2.1	You are also liable to bear all costs and expenses (including, but not limited to, enquiry agents, debt collection agents, stamp duty, registration costs and legal costs) reasonably incurred by Us in connection with preserving or enforcing Our rights in respect of this Loan.</p>
                                                    <p className='mb-2'>2.2	Missing payments could have severe consequences, including civil and/or criminal legal proceedings. We report missed payments to credit bureaus, so Your failure to pay could make obtaining credit in the future more difficult for You.</p>
                                                    <ol className='mt-2 mb-2' type='1'>
                                                        <li>Terms & Conditions</li>
                                                        <p>3.1  Loan Approval: If and when We provisionally approve Your loan application, the Lender making the Loan available to you is subject to:</p>
                                                        <ol type='a'>
                                                            <li>Us ensuring that the information You gave Us was not inaccurate or deficient in any respect; if We discover that it was, then the Agreement will be shall become void and You shall be liable to return all monies that may have been disbursed to You immediately;</li>
                                                            <li>the availability of the Loan is subject to Our internal credit approval (and subsequent credit reviews at any time), the limits set out in these Loan Terms, availability of funds and such disbursal being in compliance with the applicable laws and the satisfaction of any conditions precedent;</li>
                                                            <li>the submission of such documents as We may require, including ‘Know Your Customer’ (“KYC Check”) documents; and disbursal occurring before the expiry of the Availability Period.</li>
                                                        </ol>
                                                        <p>3.2	No Withholding: All payments by You in respect of this Loan, whether of principal, interest, fees, costs or other charges must be made in full, without set-off or counterclaim and free and clear of any deduction or withholding on account of tax or otherwise. If You are required by law to make a deduction or withholding from any payment in respect of this Loan, the total sum due from You must be increased to ensure that, after making such deduction or withholding, We receive a net sum equal to the sum which We would have received had no such deduction or withholding been required.</p>
                                                        <p>3.3	Pre-Payment of the Loan:</p>
                                                        <ol type='a'>
                                                            <li>If You wish to prepay or foreclose the Loan through an “Prepayment” you may request a request on the Brand  Name App.</li>
                                                            <li>If You raise the request to prepay the Loan after the Cooling off period specified in the KFS, You acknowledge that any prepayment shall be subject to the Prepayment Charges as specified in the Sanction Letter and the KFS if the prepayment is made prior to the Lock-in Period.</li>
                                                            <li>The Prepayment amount shall be first used to credit the applicable taxes. fees/charges, arrears on interest and principal amount respectively as due as mentioned in these Loan Terms. You hereby agree that the Lender is not obliged to reverse the interest that may accrue on account of advance payment. The amount due under foreclosure should be paid in full by the Borrower to the Lender to qualify the account for foreclosure.</li>
                                                            <li>Any taxes paid by the Customer shall not be refundable</li>
                                                        </ol>
                                                        <li>Default and Consequences:</li>
                                                        <p>2.1	You agree that We will demand immediate repayment of all amounts owed in respect of this Loan, including the Total Amount if You: (i) delay the payment/ repayment of any amounts owed to Us beyond its due date; or (ii) have provided Us with any information in connection with the Loan (including during KYC Check), which when made, repeated or provided is incorrect or misleading in any respect or, and would have otherwise affected Our decision to lend money to You; or  (iii) are in breach of these Loan Terms including the Sanction Letter or the Applicable Law; or; (iv) avail goods and/or services other than for the Purpose mentioned herein; or circumvent or attempt to circumvent the provisions of these Loan Terms or act in a manner that is fraudulent, malicious or otherwise prejudicial to Our or Brand  Name’s interest in relation to this Loan (v) have or likely to become bankrupt/insolvent or make a voluntary arrangement with people You owe money to. In the event of Your death, We will recover any outstanding amounts owned by You to Us from Your legal heirs and successors. To this end, these Loan Terms are deemed to be binding on your representatives, executors, successors and assigns.</p>
                                                        <p>2.2	Representations and Warranties</p>
                                                        <p>4.3.1	You confirm and represent that at the date of applying for and accepting these Loan Terms:</p>
                                                        <ol type='a'>
                                                            <li>You have annual household income i.e., annual income of Your family unit (husband, wife, and unmarried children) is more than INR 300,000/- and therefore, my borrowing under present facility doesn’t qualify to be treated as microfinance loan under the Reserve Bank of India (Regulatory Framework for Microfinance Loans)Direction, 2022.</li>
                                                            <li>You confirm that neither directly nor indirectly, You are related to the Lender’s director/s as contemplated under the provisions of the Companies Act, 2013 and he is not a politically exposed person as per the applicable KYC guidelines of RBI.</li>
                                                            <li>You are not bankrupt/insolvent or considering filing for bankruptcy/ insolvency;</li>
                                                            <li>You have not been included in any list of willful defaulters by any regulatory or statutory authority or bank or financial institution in accordance with the parameters specified by the Reserve Bank of India from time to time;</li>
                                                            <li>You are not entitled to, or will claim immunity from suit, execution, attachment or other legal process in any proceedings arising from the Agreement;</li>
                                                            <li>You are not under notice of termination of employment, redundancy or any other notice which could affect Your employment or financial status;</li>
                                                            <li>You are not in receipt of any benefits instead of Your usual wages, salary or other income declared to Us in Your application; and</li>
                                                            <li>information provided by You in connection with the Loan including the information provided during KYC Check are true and valid.</li>
                                                            <li>You have read, understood and consented to Brand  Name terms and conditions as provided  (“T&C”).</li>
                                                        </ol>
                                                        <p className='mt-2 mb-2'>4.3.2	If You miss a repayment of an Instalment Amount, or find yourself in financial difficulties and You believe You cannot afford to repay the amounts due in respect of this Loan, please contact Us as soon as possible by calling us raising a query on the Customer Support so that We can discuss an alternative repayment plan and/or other appropriate steps (which may include passing Your account to a collections agency).</p>
                                                        <p>4.3.3	You shall tell Us/ Brand  Name or a collections agency, as the case may be, when Your circumstances change in a way that may adversely impact Your ability to repay the amounts due from You in respect of this Loan.</p>
                                                        <p>4.3.4	If Your relationship with Us or the collections agency has broken down, this will be included in information We supply to credit bureaus. You should be aware that this may have serious consequences on Your ability to get credit in the future.</p>
                                                        <p>4.3.5	If We find that You are, or are likely to be, unable to pay the amounts due in respect of this Loan on the relevant due date or to perform or comply with the terms here under or if it is so required in Our reasonable opinion, We shall be entitled to restructure the terms of the Loan provided here under (including without limitation by changing the commercial terms of the Loan), refinance the Loan and/or take such other steps as may be required in Our opinion, by providing You with a prior notice in writing.</p>
                                                        <li>Use of Personal Information</li>
                                                        <p>3.1	You agree and acknowledge that We are the data controller and may use data that identifies You and/or provided by You to Us or Brand  Name (“Your Personal Data”) for: statistical analysis; to develop and improve Our products/services; to update Our records; to identify which of Our, or others’ products/services might interest You; to assess lending and insurance risks; to arrange, underwrite and administer insurance and handle claims; to identify, prevent, detect or tackle fraud, money laundering and other crime; to carry out regulatory checks; keeping You informed about Your Loan, for market research; and in the products and services which We offer to third parties.</p>
                                                        <p>3.2	You hereby specifically grant Your consent to Us and Brand  Name to collect Your Personal Data for the purposes set out in this Agreement. You may at any time revoke the aforementioned consent provided to Brand  Name.</p>
                                                        <p>3.3	We will keep Your Personal Data confidential and only use it or give it to others for the purposes explained above and as set out in Our privacy policy located  and Brand  Name privacy policy located. You consent to Our and Brand  Name privacy policy. Feel free to refer to the aforesaid links for reading the said privacy policies.</p>
                                                        <li>Grievance Redressal Mechanism</li>
                                                        <p>It is Our constant endeavour to provide you with the best possible service and care. In case of any grievances (including concerns about staff behaviour) against Us, you have the option to lodge a complaint on phone, in writing or through electronic means in the manner specified on our website.</p>
                                                        <li>Assignment: You are not entitled to assign or transfer any of the rights in respect of this Loan to any other person. You hereby give your consent to Us to assign to / securitize this loan or its scheduled receivables from You and You are hereby providing You consent to the Lender for exercising such right.</li>
                                                        <li>No Waiver: No delay or omission on Our part in exercising any of Our rights, powers or privileges in respect of this Loan shall be construed as a waiver thereof or acquiescence therewith. Any exercise of any part of any right, power or privilege shall not preclude subsequent enforcement of any such right, power or privilege which has, or has not been fully exercised. No waiver of any breach by You shall prejudice Our rights in respect of any other or subsequent breach. A waiver from Us/ Brand  Name in respect of any of your obligations must only be in writing.</li>
                                                        <li>Independent Advice: You acknowledge that You have carefully read and understood these Loan Terms before accepting them. You also acknowledge that you have read and understood the terms of use of the Brand  Name App and/or applications of Brand  Name and/or Our website as applicable. You agree that You shall be deemed to have read, understood and accepted these Loan Terms including the Sanction Letter upon accepting them in the form and manner acceptable to us. You acknowledge that You have taken independent advice on the Loan Terms so as to fully understand its consequences and implications.</li>
                                                        <li>Notices: You agree that any notices given to You in relation to this Loan will be delivered by being posted on Your online account on the Brand  Name App (“Your Online Account”). In such cases, You will also receive by email to Your email address or physical notice at your residential/communication address (supplied by You during Your application on the JUMSF App) a prompt to refer to Your Online Account. All communications with you will be in English</li>
                                                        <li>General:</li>
                                                        <p>10.1	Brand  Name does not facilitate loans against purchases of gold and for purchase of securities.</p>
                                                        <p>10.2	Any changes to the interest rate or any other charges, if any, will only be effective prospectively.</p>
                                                        <p>10.3	These Loan Terms and any dealings with You are governed by and construed in accordance with Indian law, and You submit to the non-exclusive jurisdiction of the courts in Mumbai.</p>
                                                        <p>10.4	The Loan Terms shall remain binding on You notwithstanding any amalgamation that may be affected by Us with any other company or companies and notwithstanding any reconstruction by Us involving/by the formation of and transfer of, all or any of Our assets to a new company and notwithstanding the sale of all or any part of Our undertaking and assets to another company to the intent that the undertakings and agreement herein contained shall remain valid and effectual in all respects, and the benefit hereof and all rights hereby conferred upon Us may be assigned to and enforced by any such company or companies as if such company or companies had been named herein instead of Us.</p>
                                                        <p>10.5	The records kept by Us shall be conclusive of the facts and matters they purport to record except where there is an obvious mistake.</p>
                                                    </ol>
                                                    <p className='text-center mt-5'>Annexure</p>
                                                    <p className='text-center'>Repayment Schedule</p>
                                                    <table className='repaymentscheduleee table-responsive mt-5' >
                                                        <thead>
                                                            <tr>
                                                                <th>Due Date (dd-MM- yyyy)</th>
                                                                <th>EMI (INR)</th>
                                                                <th>Principal Due (INR)</th>
                                                                <th>Interest Due (INR)</th>
                                                                <th>Loan Remaining Balance (INR)</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td>{new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                                                                <td>24500.0</td>
                                                                <td>24500.0</td>
                                                                <td>0.0</td>
                                                                <td>0.0</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>

                                                    <p className='mt-5 mb-5'>Signature of Borrower</p>
                                                    <p className='mb-5'>By clicking “Review and Proceed” You electronically sign and accept these Loan Terms including the Sanction Letter, T&C, and KFS and agree to be legally bound by its terms. Your acceptance of these Loan Terms shall constitute Your agreement to irrevocably accept and to be unconditionally bound by all the terms and conditions set out in these Loan Terms, and Your acknowledgement and confirmation that this Agreement (along with the Sanction Letter and KFS) have been duly read and fully understood by You.</p>
                                                    <p>Note: It is our endeavor to provide you with best of the services for any queries please do not hesitate to contact Brand  Name at mail Id wwww@wwww.com</p>

                                                </div>
                                            </div>
                                            <div className='row'>
                                                <div className='col-md-6 col-sm-6 col-6'>
                                                    <div className='text-left mt-5'>
                                                        <button id='okaybutton' name='okaybutton' onClick={closeModal}>
                                                            Okay
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className='col-md-6 col-sm-6 col-6'>
                                                    <div className='text-right mt-5'>
                                                        <button id='okaybutton' name='okaybutton' onClick={LoanAgreementPdf}>
                                                            Print <span className='downloadcolor'><FaDownload /></span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Modal.Body>

                            </Modal>

                            {/* KFS Modal */}
                            <Modal show={showKFSModal} onHide={closeModal} backdrop="static" keyboard={false}>
                                <Modal.Header closeButton></Modal.Header>
                                <Modal.Body>
                                    <div className='col-md-12 col-sm-12 col-12'>
                                        <div id='modalBody' ref={nocContentRef}>
                                            <div className='col-md-12 col-sm-12 col-12'>
                                                <div className='keyfactheading text-center'>
                                                    <h5><u><b>Key Fact Statement </b></u></h5>
                                                </div>
                                            </div>
                                            <div className='col-md-12 col-sm-12 col-12 prabhat'>
                                                <div className='keyfactpara text-justify mt-3'>
                                                    <h5 className='text-left'>  Dear  {userDetails?.name || ''} </h5>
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
                                                                        <td>{loanDetails?.tenure || ''} Days</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td colSpan={1} rowSpan={5}>Principal,Fees & Charges </td>
                                                                        <td>2) Loan Amount (in INR)</td>
                                                                        <td>{loanDetails?.loanAmount || ''} /-</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td>3) Up-front charges</td>
                                                                        <td colSpan={1}></td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>a) Processing fees (in INR)</td>
                                                                        <td>Rs {loanDetails?.processFee || ''}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>b) Others (if any)</td>
                                                                        <td>NA</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>4) Net Disbursed Amount (in INR)</td>
                                                                        <td>{loanDetails?.disbursementAmount || ''} /-</td>
                                                                    </tr>

                                                                    {/* Interest Section */}
                                                                    <tr>
                                                                        <td colSpan={1} rowSpan={3} className="section-header">Interest</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>5) Total interest payable during the tenure of the loan (in INR)</td>
                                                                        <td>{loanDetails?.interestAmount || ''}/-</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td col>6) Annual Percentage Rate ("APR")</td>
                                                                        <td>{loanDetails?.apr || ''}%</td>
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
                                                                        <td>{loanDetails?.noOfInstalment || ''}</td>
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
                                            <div className='row'>
                                                <div className='col-md-6 col-sm-6 col-6'>
                                                    <div className='text-left mt-5 '>
                                                        <button id='okaybutton' name='okaybutton' onClick={closeModal}>
                                                            Okay
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className='col-md-6 col-sm-6 col-6'>
                                                    <div className='text-right mt-5'>
                                                        {/* <button id='okaybutton' name='okaybutton' onClick={KFSPdf} >
                                                            Print <span className='downloadcolor'><FaDownload /></span>
                                                        </button> */}
                                                        <button id='okaybutton' name='okaybutton' onClick={KFSPdf}>
                                                            Print <span className='downloadcolor'><FaDownload /></span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Modal.Body>
                            </Modal>
                            {/* Loan Statement Modal */}
                            <Modal show={showLoanStatementModal} onHide={closeModal} backdrop="static" keyboard={false}>
                                <Modal.Header closeButton></Modal.Header>
                                <Modal.Body>
                                    <div className='container'>
                                        <div className='row'>
                                            <div className='col-sm-6 col-6'></div>
                                            <div className='col-sm-6 col-6'>
                                                <div className="jufinancelogo text-right mt-3 mb-3">
                                                    <img src="../assets/images/loginpage.png" alt="" width="100px" height="60px" />
                                                </div>
                                            </div>
                                            <div className='col-sm-12 col-12'>
                                                <div className='jufinanceaddress text-justify'>
                                                    <h5><b>JU MICRO SOLUTION FOUNDATION.</b></h5>
                                                    <h6>Address : Unit no. 403, 4th floor ,Metropolis Mall,</h6>
                                                    <h6>MG Road, Gurugram, Haryana-122001</h6>
                                                </div>
                                            </div>
                                            <div className='col-sm-12 col-12'>
                                                <div className='statementandcustomerid mt-3'>
                                                    <ul>
                                                        <li>Statement Date: </li>
                                                        <li>Customer id-</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='row'>
                                            <div className='col-md-12 col-sm-12 col-12'>
                                                <div className='customerdetail'>
                                                    <table className='customerdetailtable table-responsive mt-5'>
                                                        <thead>
                                                            <tr>
                                                                <th colSpan={6} className='text-center backgroundcolor'>Customer Detail</th>
                                                            </tr>
                                                            <tr>
                                                                <th>Sr No.</th>
                                                                <th>Name</th>
                                                                <th>Type</th>
                                                                <th>Gender</th>
                                                                <th>Phone No</th>
                                                                <th>Present Address</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>

                                                            <tr>
                                                                <td></td>  
                                                                <td>{loanStatement?.name || ''}</td>
                                                                <td>Borrower</td>
                                                                <td>{loanStatement?.gender || ''}</td>
                                                                <td>{loanStatement?.mobileNo || ''}</td>
                                                                <td>{loanStatement?.address_line || ''}</td>
                                                            </tr>

                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            <div className='col-md-12 col-sm-12 col-12'>
                                                <div className='customerdetail'>
                                                    <table className='customerdetailtable table-responsive mt-5'>
                                                        <thead>
                                                            <tr>
                                                                <th colSpan={6} className='text-center backgroundcolor'>Loan Detail:1</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td>Loan Id:</td>
                                                                <td>{loanDetails?.id || ''}</td>
                                                                <td>Apply Date:</td>
                                                                <td>{loanStatement?.applyDate ? new Date(loanStatement.applyDate).toISOString().split('T')[0] : ''}</td>
                                                                <td>Approved Date</td>
                                                                <td>{loanStatement?.approvedDate ? new Date(loanStatement.approvedDate).toISOString().split('T')[0] : ''}</td>
                                                            </tr>
                                                            <tr>
                                                                <td>First Emi Date</td>
                                                                <td></td>
                                                                <td>Branch</td>
                                                                <td>{loanStatement?.bankBranch || ''}</td>
                                                                <td>Product Category</td>
                                                                <td>{loanStatement?.productType || ''}</td>
                                                            </tr>
                                                            <tr>
                                                                <td>Product Name</td>
                                                                <td>{loanStatement?.productName || ''}</td>
                                                                <td>Purpose Of Loan</td>
                                                                <td></td>
                                                                <td>Loan Amount</td>
                                                                <td>{loanStatement?.loanAmount || ''}</td>
                                                            </tr>
                                                            <tr>
                                                                <td>Net Disbursed Amount</td>
                                                                <td>{loanStatement?.disbursementAmount || ''}</td>
                                                                <td>Loan Amount:</td>
                                                                <td>{loanStatement?.loanAmount || ''}</td>
                                                                <td>Interest Amount:</td>
                                                                <td>{loanStatement?.interestAmount || ''}</td>
                                                            </tr>
                                                            <tr>
                                                                <td>Other Charges</td>
                                                                <td>{loanStatement?.charges || ''}</td>
                                                                <td>Insurance:</td>
                                                                <td> %</td>
                                                                <td>Processing Fee</td>
                                                                <td>{loanStatement?.processingFees || ''}</td>
                                                            </tr><tr>
                                                                <td>Tenure (Days):</td>
                                                                <td>{loanStatement?.tenure || ''}</td>
                                                                <td>No of Installment:</td>
                                                                <td>{loanStatement?.noOfInstallments || ''}</td>
                                                                <td>Broken Period Interest:</td>
                                                                <td></td>
                                                            </tr>
                                                            <tr>
                                                                <td>ROI:</td>
                                                                <td>{loanStatement?.roi || ''} %</td>
                                                                <td>APR:</td>
                                                                <td>{loanDetails?.apr || ''} %</td>
                                                                <td>Hospicash</td>
                                                                <td>{loanDetails?.hospiCash || ''}</td>
                                                            </tr>
                                                            <tr>
                                                                <td>Status</td>
                                                                <td>{loanDetails?.status || ''}</td>
                                                                <td>Close Date: {loanStatement?.closeDate ? new Date(loanStatement.closeDate).toISOString().split('T')[0] : ''}</td>
                                                                <td colSpan={3}>Lender Name : </td>
                                                            </tr>
                                                            <tr>
                                                                <th colSpan={6} className='text-center backgroundcolor'>EMI Details:</th>
                                                            </tr>
                                                            <tr>
                                                                <td></td>
                                                                <td>Total EMI</td>
                                                                <td>Mature EMI</td>
                                                                <td>Remaining EMI</td>
                                                                <td>Received EMI</td>
                                                                <td>Overdue EMI</td>
                                                            </tr>
                                                            <tr>
                                                                <td>EMI</td>
                                                                <td>{loanStatement?.numberOfEmi || ''}</td>
                                                                {/* <td>{emiDetails?.loanAmount || ''}</td> */}
                                                                <td>{loanStatement?.numberOfEmi || ''}</td>
                                                                <td></td>
                                                                <td></td>
                                                                <td></td>
                                                            </tr>
                                                            <tr>
                                                                <td>Amount</td>
                                                                <td>₹ {loanStatement?.totalAmount || ''}</td>
                                                                <td>₹ </td>
                                                                <td>₹ </td>
                                                                <td>₹ </td>
                                                                <td>₹ </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                            <div className='col-md-12 col-sm-12 col-12'>
                                                <div className='customerdetail'>
                                                    <table className='customerdetailtable table-responsive mt-5'>
                                                        <thead>
                                                            <tr>
                                                                <th colSpan={9} className='text-center backgroundcolor'>Repayment Details</th>
                                                            </tr>
                                                            <tr className='backgroundcolor' >
                                                                <th>Installment</th>
                                                                <th>EMI Due Date</th>
                                                                <th>Due Amount</th>
                                                                <th>Paid Amount</th>
                                                                <th>Receipt Date</th>
                                                                <th>Collect By</th>
                                                                <th>Penalty Due</th>
                                                                <th>Penalty Paid</th>
                                                                <th>Wavier</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {repaymentDetails?.length > 0 ? (
                                                                repaymentDetails?.map((detail, index) => ( // Changed 'index' to 'detail'
                                                                    <tr key={index}> {/* Use a unique identifier if available */}
                                                                        <td>{index + 1}</td> {/* Installment Number */}
                                                                        <td>{detail?.dueDate || 'N/A'}</td> {/* EMI Due Date */}
                                                                        <td>{detail?.emiAmount || 'N/A'}</td> {/* Due Amount */}
                                                                        <td>{detail?.interestRate || 'N/A'}</td> {/* Paid Amount */}
                                                                        <td>{detail?.principal || 'N/A'}</td> {/* Receipt Date */}
                                                                        <td>{detail?.tenure || 'N/A'}</td> {/* Collected By */}
                                                                        <td>{detail?.charges || 'N/A'}</td> {/* Penalty Due */}
                                                                        <td>{detail?.intRateType || 'N/A'}</td> {/* Penalty Paid */}
                                                                        <td>{detail?.remainingAmount || 'N/A'}</td> {/* Waiver */}
                                                                    </tr>
                                                                ))
                                                            ) : (
                                                                <tr>
                                                                    <td colSpan={9} className="text-center">No repayment data available</td>
                                                                </tr>
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            <div className='col-md-12 col-sm-12 col-12'>
                                                <div className='customerdetail'>
                                                    <table className='customerdetailtable table-responsive mt-5'>
                                                        <thead>
                                                            <tr>
                                                                <th colSpan={7} className='text-center backgroundcolor'>OD Details:</th>
                                                            </tr>
                                                            <tr>
                                                                <th>Voucher Date</th>
                                                                <th>Mode</th>
                                                                <th>OD Balance</th>
                                                                <th>A/c Head</th>
                                                                <th>Penalty</th>
                                                                <th>OD Amount</th>
                                                                <th>Total Recover</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td>11 Aug 2023</td>
                                                                <td>Cash</td>
                                                                <td></td>
                                                                <td>OD Recovery</td>
                                                                <td>0</td>
                                                                <td>0</td>
                                                                <td>0</td>
                                                            </tr>
                                                            <tr>
                                                                <td colSpan={3}></td>
                                                                <td>Total</td>
                                                                <td>0</td>
                                                                <td>0</td>
                                                                <td>0</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            <div className='col-md-12 col-sm-12 col-12'>
                                                <div className='customerdetail'>
                                                    <table className='customerdetailtable table-responsive mt-5'>
                                                        <thead>
                                                            <tr>
                                                                <th colSpan={4} className='text-center backgroundcolor'>Account Summary:</th>
                                                            </tr>
                                                            <tr>
                                                                <th>#</th>
                                                                <th>Voucher Date</th>
                                                                <th>Narration</th>
                                                                <th>Balance</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td>1</td>
                                                                <td></td>
                                                                <td></td>
                                                                <td>{loanStatement?.remainingAmount || ''}</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='row'>
                                        <div className='col-md-6 col-sm-6 col-6'>
                                            <div className='text-left mt-5'>
                                                <button id='okaybutton' name='okaybutton' onClick={closeModal}>
                                                    Okay
                                                </button>
                                            </div>
                                        </div>
                                        <div className='col-md-6 col-sm-6 col-6'>
                                            <div className='text-right mt-5'>
                                                <button id='okaybutton' name='okaybutton' onClick={LoanStatementPdf} >
                                                    Print <span className='downloadcolor'><FaDownload /></span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </Modal.Body>
                            </Modal>
                        </div>
                    </div>
                    <div className="col-md-4"></div>
                </div>
            </div>
        </>
    );
}

export default LoanDetails;
