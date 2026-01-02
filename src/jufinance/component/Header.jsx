import { useNavigate, NavLink } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaFacebookSquare, FaInstagram, FaTimes } from "react-icons/fa";
import base_url from '../api/Config';
import PreLoader from './PreLoader';

const Header = () => {
    const [sidebarVisible, setSidebarVisible] = useState(false);
    const [iframeSrc, setIframeSrc] = useState('');
    const [error, setError] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(true); // Add loading state
    const navigate = useNavigate();

    const getToken = () => {
        const cookieToken = document.cookie.split("; ").find(row => row.startsWith('authToken='));
        return cookieToken ? cookieToken.split('=')[1] : localStorage.getItem("authToken");
    };

    useEffect(() => {
        const token = getToken();
        if (!token) {
            navigate('/');
        } else {
            const id = new URLSearchParams(window.location.search).get('id');
            if (id) {
                getUserDetails(id, token); // Pass token for potential authorization
            } else {
                setLoading(false); // No ID, not loading user details
            }
        }
    }, [navigate]);

    const getUserDetails = async (id, token) => {
        setLoading(true);
        try {
            const response = await axios.get(`${base_url}/api/user/getApplicationDetailsById`, {
                params: { id },
                // You might need to include the token in the headers for authorization
                // headers: { Authorization: `Bearer ${token}` }
            });
            const userData = response.data;
            setName(userData.name);
        } catch (error) {
            console.error("Error fetching Customer data:", error);
            setError("Error fetching Customer data");
            // Optionally, handle token invalidation here if the API returns an authentication error
            // if (error.response && error.response.status === 401) {
            //     handleLogout();
            // }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        sessionStorage.clear();
        localStorage.removeItem('authToken');
        document.cookie = "authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        navigate('/');
    };

    const w3_open = () => setSidebarVisible(true);
    const w3_close = () => setSidebarVisible(false);

    const handleIframeChange = (url) => setIframeSrc(url);
    const closeIframe = () => setIframeSrc('');
    const userId = new URLSearchParams(window.location.search).get('id');

    return (
        <>
            <PreLoader loading={loading} /> {/* Conditionally show PreLoader */}
            <div className="w3-teal mt-3 text-center">
                <button onClick={w3_open}>&#9776;</button>
            </div>

            <div id="mySidebar" style={{ display: sidebarVisible ? 'block' : 'none' }}>
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="mainboxxxshadow">
                                <div className="row">
                                    <div className="col-md-3">
                                        <div className="crossbutton text-left">
                                            <span onClick={w3_close} style={{ cursor: 'pointer' }}>&times;</span>
                                        </div>
                                    </div>
                                    <div className="col-md-9">
                                        <div className="clientimage text-center mt-3">
                                            <img src="../assets/images/client.jpg" alt="Client" />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="clientname text-left mt-3">
                                            {loading ? (
                                                'Fetching...'
                                            ) : (
                                                <input type="text" value={name || ''} readOnly />
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="detailsboxx text-left mt-3">
                                            {userId && <NavLink to={`/Profile?id=${userId}`}><p>Profile</p></NavLink>}
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="detailsboxx text-left" onClick={() => handleIframeChange('https://jufinance.in/Grievances.php')}>
                                            <p>Grievance Officer</p>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="detailsboxx text-left" onClick={() => handleIframeChange('https://jufinance.in/term-condition.php')}>
                                            <p>Terms of Use</p>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="detailsboxx text-left" onClick={() => handleIframeChange('https://jufinance.in/privacy-policy.php')}>
                                            <p>Privacy Policy</p>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="detailsboxx text-left" onClick={() => handleIframeChange('https://jufinance.in/contact.php')}>
                                            <p>Contact Us</p>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="detailsboxx text-left">
                                            <button onClick={handleLogout} style={{ width: '100%' }}>Log-out</button>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="iconnn">
                                            <ul>
                                                <li className='facebookcolor'><FaFacebookSquare /></li>
                                                <li className='instacolor'><FaInstagram /></li>
                                                <li className='xcolor'><FaTimes /></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col-md-12 mt-4">
                                        {iframeSrc && (
                                            <div style={{ position: 'relative' }}>
                                                <iframe
                                                    src={iframeSrc}
                                                    title="External Content"
                                                    width='200%'
                                                    height="650px"
                                                    style={{ border: 'none', position: 'absolute', right: '-10px', top: '-647px' }}
                                                />
                                                <button
                                                    onClick={closeIframe}
                                                    style={{
                                                        position: 'absolute',
                                                        top: '-660px',
                                                        right: '15px',
                                                        color: '#ff9737',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        fontSize: '40px',
                                                        fontWeight: 700,
                                                        background: 'none',
                                                    }}
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {error && (
                <div className="col-md-12">
                    <div className="alert alert-danger">{error}</div>
                </div>
            )}
        </>
    );
};

export default Header;