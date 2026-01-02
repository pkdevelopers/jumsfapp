import React, { useState } from 'react';
import { useNavigate, NavLink, useLocation } from 'react-router-dom';
import "../App.css";
import Header from './component/Header';
import axios from 'axios';
import base_url from './api/Config';
import { FaArrowLeft } from "react-icons/fa";
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import Cookies from 'js-cookie';

const Employmentdetails = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [designation, setDesignation] = useState('');
  const [professionalEmail, setProfessionalEmail] = useState('');
  const [salary, setSalary] = useState('');
  const [salaryDate, setSalaryDate] = useState('');
  const [employmentType, setEmploymentType] = useState('');
  const [ownership, setOwnership] = useState('');
  const [gst, setGst] = useState('');
  const [ownerName, setOwnerName] = useState('');

  const token = Cookies.get('authToken');
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const applicationId = queryParams.get('applicationId');

  const ProfessionalDetails = async () => {
    if (!companyName || !designation || !professionalEmail || !salary || !salaryDate || !employmentType || !ownership || !ownerName) {
      setShowErrorModal(true);
      return;
    }

    if (!token) {
      alert('Session expired! Please login again.');
      return;
    }

    try {
      const response = await axios.post(
        `${base_url}/api/professional/updateProfessional?applicationId=${applicationId}`,
        {
          companyName,
          designation,
          professionalEmail,
          salary,
          salaryDate: parseInt(salaryDate),
          employmentType: parseInt(employmentType),
          ownership: parseInt(ownership),
          gst,
          ownerName
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }
      );
      setShowSuccessModal(true);
      console.log('Response:', response.data);
      alert('Bank details updated successfully!');
      navigate(`/Nominee?applicationId=${applicationId}`);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-4"></div>
        <div className="col-md-4">
          <div className="loginborder mt-5 mb-5">
            <div className="row">
              <div className="col-2 text-center mt-2">
                {/* <NavLink to={`/BankDetail?applicationId=${applicationId}`} className="backarrow">
                  <FaArrowLeft />
                </NavLink> */}
                  <NavLink to={`/CustomerList`}><FaArrowLeft /></NavLink>
              </div>
              <div className="col-8 text-center mt-2">
                <div className="professionalheading">
                  <span>Professional <span className='veryy'>Details</span></span>
                </div>
              </div>
              <div className="col-2 text-end mt-2">
                <Header />
              </div>
            </div>

            <div className="col-md-12">
              <div className="employmentdetail mt-4">
                <label>Company Name<span className='stardesign'>*</span></label>
                <input type="text" className="movevalue" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
              </div>

              <div className="employmentdetail mt-1">
                <label>Designation<span className='stardesign'>*</span></label>
                <input type="text" className="movevalue" value={designation} onChange={(e) => setDesignation(e.target.value)} required />
              </div>

              <div className="employmentdetail mt-1">
                <label>Professional Email<span className='stardesign'>*</span></label>
                <input type="email" className="movevalue" value={professionalEmail} onChange={(e) => setProfessionalEmail(e.target.value)} required />
              </div>

              <div className="employmentdetail mt-1">
                <label>Salary<span className='stardesign'>*</span></label>
                <input type="text" className="movevalue" value={salary} onChange={(e) => setSalary(e.target.value)} required />
              </div>

              <div className="employmentdetail mt-1">
                <label>Salary Date (1-31)<span className='stardesign'>*</span></label>
                <input type="number" className="movevalue" value={salaryDate} onChange={(e) => setSalaryDate(e.target.value)} required />
              </div>
              <div className="form-group mt-3">
              <label>Employment Type<span className='stardesign'>*</span></label>
              <select
                className="form-control movevalue"
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value)}
              >
                <option value="" hidden>Select Employment Type</option>
                <option value="1">Salaried</option>
                <option value="2">Business/Self</option>
                <option value="3">Unemployed</option>
              </select>
            </div>

            
              <div className="form-group mt-3">
              <label>Ownership Type<span className='stardesign'>*</span></label>
              <select
                className="form-control movevalue"
                value={ownership}
                onChange={(e) => setOwnership(e.target.value)}
              >
                <option value="" hidden>Select Ownership Type</option>
                <option value="1">Permanent</option>
                <option value="2">Present</option>
                <option value="3">Other</option>
              </select>
            </div>


              <div className="employmentdetail mt-1">
                <label>GST Number</label>
                <input type="text" className="movevalue" value={gst} onChange={(e) => setGst(e.target.value)} />
              </div>

              <div className="employmentdetail mt-1">
                <label>Owner Name<span className='stardesign'>*</span></label>
                <input type="text" className="movevalue" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} required />
              </div>

              <div className="loginbutton mt-3 mb-3">
                <button type="button" onClick={ProfessionalDetails}>Proceed</button>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4"></div>
      </div>

      {/* Success Modal */}
      <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)} backdrop="static" keyboard={false}>
        <Modal.Body className="text-center">
          <strong>Professional details sent successfully!</strong>
        </Modal.Body>
        <Modal.Footer>
          <button className='proceedbtn' onClick={() => navigate(`/Bankdetail?applicationId=${applicationId}`)}>Proceed</button>
        </Modal.Footer>
      </Modal>

      {/* Error Modal */}
      <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)} backdrop="static" keyboard={false}>
        <Modal.Body className="text-center">
          <strong>Please fill in all required fields.</strong>
        </Modal.Body>
        <Modal.Footer>
          <button className='proceedbtn' onClick={() => setShowErrorModal(false)}>Close</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Employmentdetails;
