import React,{ useState, useEffect }from 'react';
import "../App.css"
import { NavLink, useLocation } from 'react-router-dom'
import axios from 'axios';
import base_url from './api/Config';
const LoanInfo = () =>{
  const [loanDetails, setLoanDetails] = useState(null);
  const location = useLocation();
  const [loanAmount, setLoanAmount] = useState('');
  const [emiAmount, setEmiAmount] = useState('');
  const [apr, setApr] = useState('');
  const [noOfInstalment, setnoOfInstalment] = useState('');
  const [intRate, setIntRate] = useState('');
  const [processFee, setprocessFee] = useState('');
  const [disbursementAmount, setdisbursementAmount] = useState('');
  const [interestAmount, setinterestAmount] = useState('');
  const [tob, settob] = useState('');
  const [verificationFee, setverificationFee] = useState('');
  const [assuranceFee, setassuranceFee] = useState('');
  const [hospiCash, sethospiCash] = useState('');
  const [loanType, setloanType] = useState('');
  const [collectionFee, setcollectionFee] = useState('');
  const [platformFee, setplatformFee] = useState('');
  const [convenienceFee, setconvenienceFee] = useState('');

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

useEffect(() => {
    const getLoanDetails = async () => {
        try {
            const response = await axios.get(`${base_url}/api/userProduct/application`, { params: { id } });
            console.log(response.data);
            const data = response.data;
            setLoanDetails(data);
            setLoanAmount(data.loanAmount || '');
            setEmiAmount(data.emiAmount || '');
            setApr(data.apr || '');
            setnoOfInstalment(data.noOfInstalment || '');
            setIntRate(data.intRate || '');
            setprocessFee(data.processFee || '');
            setdisbursementAmount(data.disbursementAmount || '');
            setinterestAmount(data.interestAmount || '');
            settob(data.tob || '');
            setverificationFee(data.verificationFee || '');
            setassuranceFee(data.assuranceFee || '');
            sethospiCash(data.hospiCash || '');
            setloanType(data.loanType || '');
            setcollectionFee(data.collectionFee || '');
            setplatformFee(data.platformFee || '');
            setconvenienceFee(data.convenienceFee || '');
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


let total = (processFee ?? loanDetails?.processFee ?? 0) +
              (verificationFee ?? loanDetails?.verificationFee ?? 0) +
              (assuranceFee ?? loanDetails?.assuranceFee ?? 0);
  return (
    <>
      <div class="container bgimagee">
        <div class="row ">
          <div class="col-md-12 col-sm-12 col-12">
            <div class="loginborder mb-5 mt-4">
                <div className='col-md-12 col-sm-12 col-12 text-left mt-4'>
                  <table class="tableinfo table-responsive">
                    <tr>
                      <th class="text-center " colspan="2">Loan Info</th>
                    </tr>
                    <tr>
                      <td> Loan Amount</td>
                      <td>{loanAmount || loanDetails?.loanAmount} /-</td>
                    </tr>
                    <tr>
                      <td> File Charges
                        <ul>
                        <li>Processing Fee (2%)</li>
                        <li>Verification Charges (2%)</li>
                        <li>Assurance Charges (2%)</li>
                        </ul>
                        </td>
                      <td>
                        {/* null */}
                        <ul>
                        <li>₹<b>{total}</b> /-</li>
                        <li>₹{processFee || loanDetails?.processFee} /-</li>
                        <li>₹{verificationFee || loanDetails?.verificationFee} /-</li>
                        <li>₹{assuranceFee || loanDetails?.assuranceFee} /-</li>
                        </ul >
                        </td>
                    </tr>
                    <tr>
                      <td> 
                        <ul>
                          <li>Third Party Product</li>
                        <li>Hospicash</li>
                        </ul>
                      </td>
                      <td>   
                        <ul>
                        <li>₹ 0/- </li>
                          <li>₹{hospiCash || loanDetails?.hospiCash} /- </li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td> 
                        <ul>
                          <li>Rate of Interest</li>
                          <li>Interest Amount</li>
                        </ul>
                      </td>
                      <td> 
                        <ul>
                          <li>{intRate || loanDetails?.intRate} %</li>
                          <li>₹{(interestAmount || loanDetails?.interestAmount ? loanDetails?.interestAmount.toFixed(2) : "0.00")} /- </li>
                        </ul>
                        </td>
                    </tr>
                    <tr>
                      <td> Loan Type</td>
                      <td>{loanType || loanDetails?.loanType}</td>
                    </tr>
                    <tr>
                      <td> Disbursed Amount</td>
                      <td> ₹{disbursementAmount || loanDetails?.disbursementAmount} </td>
                    </tr>
                    <tr>
                      <td> Annual Percentage Rate(APR)</td>
                      <td> {apr || loanDetails?.apr}%</td>
                    </tr>
                    <tr>
                      <td> Penal Charges</td>
                      <td></td>
                    </tr>
                    <tr>
                      <td> Number of Repayment </td>
                      <td>{noOfInstalment || loanDetails?.noOfInstalment}</td>
                    </tr>
                    <tr>
                      <td> Repayment Amount</td>
                      <td>₹ {emiAmount || loanDetails?.emiAmount} </td>
                    </tr>
                    <tr>
                      <td> Other Charges
                        <ul>
                          <li>Collection</li> 
                          <li>Platform</li> 
                          <li>Convenience</li>
                        </ul>
                        </td>
                      <td>
                        <ul>
                          <li>₹ {collectionFee || loanDetails?.collectionFee}</li>
                          <li>₹ {platformFee || loanDetails?.platformFee}</li>
                          <li>₹ {convenienceFee || loanDetails?.convenienceFee}</li>
                          </ul>
                      </td>
                    </tr>
                    <tr>
                      <td> Total Paid Amount</td>
                      <td> ₹ {tob || loanDetails?.tob}</td>
                    </tr>
                  </table>
            <div className="col-md-12">
              <div className="submitbutton mt-3 mb-4">
                <NavLink to={`/CustomerEmiPage?id=${id}`}> <input type="button" value="Submit" /></NavLink>
              </div>
            </div>
            </div>
            </div>
          </div>
          {/* <div class="col-md-4 col-sm-4 col-4"></div> */}
        </div>
      </div>
    </>
  );
}

export default LoanInfo;