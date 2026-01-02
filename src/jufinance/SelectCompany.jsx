import React, { useState, useEffect } from 'react';
import { Modal } from 'react-bootstrap';
import { useNavigate, useLocation, NavLink } from 'react-router-dom';
import base_url from './api/Config';
import Header from './component/Header';
import axios from 'axios';
import { FaArrowLeft } from "react-icons/fa";

const SelectCompany = () => {
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [modalMessage, setModalMessage] = useState('');
    const [company, setCompany] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    const useQuery = () => new URLSearchParams(location.search);
    const queryParams = useQuery();
    const id = queryParams.get('id'); // Encrypted ID from URL

    useEffect(() => {
        if (!id) return;

        const getSelectCompany = async () => {
            try {
                const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById?id=${id}`);
                console.log(response.data);
            } catch (error) {
                console.error("Error fetching Customer data:", error);
                setModalMessage('Error fetching Customer data');
                setShowErrorModal(true);
            }
        };

        getSelectCompany();
    }, [id]);

    const handleCompanyChange = (e) => {
        setCompany(e.target.value);
    };

    const handleNext = (e) => {
        e.preventDefault();
        if (!company) {
            setModalMessage("Please select a company");
            setShowErrorModal(true);
        } else if (company !== "Other") {
            setModalMessage("Please select a valid address");
            setShowErrorModal(true);
        } else {
            navigate(`/PanVerifecation?id=${id}`);
        }
    };

    return (
        <div className="container">
            <div className='row'>
                <div className='col-md-12'>
                    <div className='loginborder mt-5'>
                        <div className="row pl-2 pr-2 pb-5">
                            <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                <div className='backarrow mt-2'>
                                    <NavLink to={`/Permission?id=${id}`}><FaArrowLeft /></NavLink>
                                </div>
                            </div>
                            <div className="col-lg-8 col-md-8 col-sm-8 col-8">
                                <div className="productheading headingweb text-justify mt-2">
                                    <span><b>Select Company</b></span>
                                </div>
                            </div>
                            <div className="col-lg-2 col-md-2 col-sm-2 col-2">
                                <div className='headermenu mt-2'>
                                    <Header />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className='companynamee mt-5'>
                                    <label htmlFor="company_name">Name of your company</label>
                                    <select 
                                        name="company_name" 
                                        id="company_name" 
                                        value={company} 
                                        onChange={handleCompanyChange} 
                                        required
                                    >
                                        <option value="">Select Company</option>
                                        <option value="Ju Micro Solution Foundation">Ju Micro Solution Foundation</option>
                                        <option value="Peday Fintech">Peday Fintech</option>
                                        <option value="JUMSF">JUMSF</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className='loantypesbuttons'>
                                    <div className="loginbutton mb-5">
                                        <button 
                                            className='companyselct' 
                                            onClick={handleNext}
                                        >
                                            NEXT
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Error Modal */}
            <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)}>
                <Modal.Body className='text-center'>
                    {modalMessage}
                </Modal.Body>
                <Modal.Footer>
                    <button id='closebutton' onClick={() => setShowErrorModal(false)}>
                        Close
                    </button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default SelectCompany;
