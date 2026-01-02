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

const BureauDetail = () => {

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [bureauType, setBureauType] = useState('');
  const [bureauScore, setBureauScore] = useState('');
  const [otherDetails, setOtherDetails] = useState('');

  const token = Cookies.get('authToken');
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const applicationId = queryParams.get('applicationId');

  const BureauDetailSubmit = async () => {
    if (!bureauType || !bureauScore || !otherDetails) {
      setShowErrorModal(true);
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (!token) {
      alert('Session expired! Please login again.');
      return;
    }

    try {
      const response = await axios.post(
        `${base_url}/api/bureau/updateAddBureau?applicationId=${applicationId}`,
        {
          bureauType,
          bureauScore,
          otherDetails,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      setShowSuccessModal(true);
      console.log('Response:', response.data);
      alert('Bureau details successfully submitted!');
      navigate(`/DocumentUpload?applicationId=${applicationId}`);
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('An error occurred while submitting the bureau details.');
      setShowErrorModal(true);
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-4"></div>
        <div className="col-md-4">
          <div className="loginborder mt-5 mb-5">
            <div className="row">
              <div className="col-md-2 col-sm-2 col-2">
                <div className='backarrow text-center mt-2'>
                  {/* <NavLink to={`/Reference?applicationId=${applicationId}`}><FaArrowLeft /></NavLink> */}
                   <NavLink to={`/CustomerList`}><FaArrowLeft /></NavLink>
                </div>
              </div>
              <div className="col-md-8 col-sm-8 col-8">
                <div className="professionalheading text-left mt-2">
                  <span>Bureau <span className='veryy'>Details</span></span>
                </div>
              </div>
              <div className="col-md-2 col-sm-2 col-2">
                <div className='headernavbar text-left mt-2 mr-2'>
                  <Header />
                </div>
              </div>
            </div>
            <div className="form-group mt-3">
              <label>Bureau Type <span className="stardesign">*</span></label>
              <select
                id="bureauType"
                name="bureauType"
                className="form-control movevalue"
                value={bureauType}
                onChange={(e) => setBureauType(e.target.value)}
                required
              >
                <option value="">Select Bureau Type</option>
                <option value="1">Cibil</option>
                <option value="2">Eqafax</option>
                <option value="3">Experien</option>
                <option value="4">Crif</option>
              </select>
            </div>
            <div className="form-group mt-1">
              <label>Bureau Score <span className="stardesign">*</span></label>
              <input
                type="text"
                id="bureauScore"
                name="bureauScore"
                className="form-control movevalue"
                value={bureauScore}
                onChange={(e) => setBureauScore(e.target.value)}
                required
              />
            </div>
            <div className="form-group mt-1">
              <label>Other Details <span className="stardesign">*</span></label>
              <input
                type="text"
                id="otherDetails"
                name="otherDetails"
                className="form-control movevalue"
                value={otherDetails}
                onChange={(e) => setOtherDetails(e.target.value)}
                required
              />
            </div>
            <div className="loginbutton mt-3 mb-3">
              <button type="button" className="btn btn-primary" onClick={BureauDetailSubmit}>
                Proceed
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4"></div>
      </div>

      {/* Success Modal */}
      <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)} backdrop="static" keyboard={false}>
        <Modal.Body>
          <div className='text-center'>
            <strong>Bureau details sent successfully!</strong>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className='proceedbtn' onClick={() => navigate(`/DocumentUpload?applicationId=${applicationId}`)}>
            Proceed
          </button>
        </Modal.Footer>
      </Modal>

      {/* Error Modal */}
      <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)} backdrop="static" keyboard={false}>
        <Modal.Body>
          <div className='text-center'>
            <strong>{errorMessage}</strong>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className='proceedbtn' onClick={() => setShowErrorModal(false)}>Close</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default BureauDetail;
