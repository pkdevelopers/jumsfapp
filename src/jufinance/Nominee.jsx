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

const Nominee = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);

  const [nomineeName, setNomineeName] = useState('');
  const [nomineeGender, setNomineeGender] = useState('');
  const [nomineeDob, setNomineeDob] = useState('');

  const token = Cookies.get('authToken');
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const applicationId = queryParams.get('applicationId');

  const NomineeDetailSubmit = async () => {
    if (!nomineeName || !nomineeGender || !nomineeDob) {
      setShowErrorModal(true);
      return;
    }

    if (!token) {
      alert('Session expired! Please login again.');
      return;
    }

    try {
      const response = await axios.post(
        `${base_url}/api/nominee/updateNominee?applicationId=${applicationId}`,
        {
          nomineeName,
          nomineeGender,
          nomineeDob,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
        }
      );
      setShowSuccessModal(true);
      console.log('Response:', response.data);
      alert('Nominee Detail successfully!');
      navigate(`/Reference?applicationId=${applicationId}`);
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
                {/* <NavLink to={`/Employmentdetails?applicationId=${applicationId}`} className="backarrow">
                  <FaArrowLeft />
                </NavLink> */}
                 <NavLink to={`/CustomerList`}><FaArrowLeft /></NavLink>
              </div>
              <div className="col-8 text-center mt-2">
                <div className="professionalheading">
                  <span>Nominee <span className='veryy'>Details</span></span>
                </div>
              </div>
              <div className="col-2 text-end mt-2">
                <Header />
              </div>
            </div>

            <div className="col-md-12">
              <div className="employmentdetail mt-4">
                <label>Nominee Name<span className='stardesign'>*</span></label>
                <input
                  type="text"
                  className="movevalue"
                  value={nomineeName}
                  onChange={(e) => setNomineeName(e.target.value)}
                  required
                />
              </div>

              {/* <div className="employmentdetail mt-1">
                <label>Nominee Gender<span className='stardesign'>*</span></label>
                <input
                  type="text"
                  className="movevalue"
                  value={nomineeGender}
                  onChange={(e) => setNomineeGender(e.target.value)}
                  required
                />
              </div> */}
              <div className="employmentdetail mt-1">
                <label htmlFor="gender">Nominee Gender<span className='stardesign'>*</span></label> <br />
                <select
                  id="nomineeGender"
                  name="nomineeGender"
                  className='mobilenumregisterr selectallfield'
                  value={nomineeGender}
                  onChange={(e) => setNomineeGender(e.target.value)}
                  required
                >
                  <option value="" disabled hidden>Select Gender</option>
                  <option value="1">Male</option>
                  <option value="2">Female</option>
                  <option value="3">Other</option>
                </select>
              </div>

              <div className="employmentdetail mt-1">
                <label>Nominee DOB<span className='stardesign'>*</span></label>
                <input
                  type="date"
                  className="movevalue"
                  value={nomineeDob}
                  onChange={(e) => setNomineeDob(e.target.value)}
                  required
                />
              </div>

              <div className="loginbutton mt-3 mb-3">
                <button type="button" onClick={NomineeDetailSubmit}>Proceed</button>
              </div>
            </div>

          </div>
        </div>
        <div className="col-md-4"></div>
      </div>

      {/* Success Modal */}
      <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)} backdrop="static" keyboard={false}>
        <Modal.Body className="text-center">
          <strong>Nominee details sent successfully!</strong>
        </Modal.Body>
        <Modal.Footer>
          <button className='proceedbtn' onClick={() => navigate(`/Reference?applicationId=${applicationId}`)}>Proceed</button>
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

export default Nominee;
