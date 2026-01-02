import React from 'react';
import "../App.css"
import { NavLink } from 'react-router-dom'
import Header from './component/Header';
import ImageSlider from './ImageSlider';

function EmiSchedule() {
    return (
        <>
  
            <div className="container bgimagee">
                <div className="row">
                    <div className="col-md-4"></div>
                    <div className="col-md-4">
                        <div className="loginborder mt-3">
                            <div className="row">
                                <div className="col-md-9 col-sm-9 col-9">
                                    <div className="welcomebackkk mt-2 ml-2">
                                        <h5><strong>Welcome Back</strong></h5>
                                        <h4>Prakash</h4>
                                    </div>
                                </div>
                                <div className="col-md-3 col-sm-3 col-3">
                                            <div className='headernavnbar'>
                                                <Header />
                                            </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="emiborderrr">
                                        <div className="row">
                                            <div className="col-md-12">
                                                <div className="payyouremi mt-3 ml-2">
                                                    <h6>Pay your EMI by 5th ,May 2024</h6>
                                                </div>
                                                <div className="loanid ml-2">
                                                    <span>Your Loan id -12344 of loan amount 10000</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-1"></div>
                                            <div className="col-md-10">
                                                <table className="emitable mt-4">
                                                    <tr>
                                                        <td>Total Due Amount</td>
                                                        <td className="text-right">7000</td>
                                                    </tr>
                                                    <tr>
                                                        <td>Due Date</td>
                                                        <td className="text-right">5th May,2024</td>
                                                    </tr>
                                                </table>
                                                <div className="col-md-12">
                                                    <div className="paynowbtn text-center mt-3">
                                                        <input type="button" value="Pay Now" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-1"></div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="accountsuff text-center mt-2">
                                                <span>Keep Your Account Sufficient Balance to avoid Late Charges</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="profilebtnn text-center mt-3">
                                        <NavLink to="/"><input type="button" value="Profile" /></NavLink>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="loanssbtnn text-center mt-3">
                                        <NavLink to="/LoanDetails"><input type="button" value="Loan's" /></NavLink>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="bureaubtnn text-center mt-3">
                                        <NavLink to="/"><input type="button" value="Bureau" /></NavLink>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="bulletborderrr mt-4">
                                        <div className="col-md-12">
                                            <div className="bullets text-justify mt-2">
                                                {/* <ul>
                                                    <li>Central Bank Announces Interest Rate Cut: Home and Auto Loans Expected to Become More Affordable</li>
                                                    <li>RBI Imposes Mandate: Banks Required to Disclose Comprehensive Loan Details</li>
                                                    <li>RBI Mandates Interest Calculation from Actual Disbursement Date: Changes Impacting Loan Repayment Terms</li>
                                                </ul> */}
                                                 <div className='imageslider'>
                                                <ImageSlider />
                                            </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="fandq text-center mt-3"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4"></div>
                </div>
            </div>
        </>
    );
}

export default EmiSchedule;
