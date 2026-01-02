import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // useNavigate hook for redirection
// import axios from 'axios';
import Cookies from "js-cookie"; // Import js-cookie
import base_url from './api/Config';

const Login = () => {
    const [mobileNo, setMobileNo] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate(); // useNavigate hook for redirection

    // Basic numeric input validation function
    const allowOnlyNumbers = (e) => {
        if (!/[0-9]/.test(e.key)) {
            e.preventDefault();
        }
    };

    // Handle form submit
    // const handleFormSubmit = async (e) => {
    //     e.preventDefault();
    //     console.log("Login attempt with:", { mobileNo, password });

    //     try {
    //         const response = await axios.post(`${base_url}/api/admin/login`, {
    //             adminId: mobileNo,
    //             adminPassword: password
    //         });

    //         const { token } = response.data; // Get the token from the response
    //         localStorage.setItem('token', token); // Save token to localStorage

    //         console.log('Login Successful, token saved.');

    //         // Redirect to the dashboard or home page after login
    //         navigate('/Register'); // Replace '/dashboard' with the correct route

    //     } catch (error) {
    //         console.error('Login Failed', error);
    //         // You can handle login failure logic here if needed (e.g., showing a simple alert or message)
    //     }
    // };
    const handleFormSubmit = async (e) => {
  e.preventDefault();
  console.log("Submitting login:", mobileNo);

  try {
    const res = await fetch(`${base_url}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminId: mobileNo, adminPassword: password }),
    });

    console.log("Fetch completed. status:", res.status, "ok:", res.ok);

    const text = await res.text(); // read raw body
    let body;
    try { body = JSON.parse(text); } catch (err) { body = text; }
    console.log("Response body:", body);

    if (res.ok) {
      const token = body.token || body?.data?.token;
      if (token) {
        Cookies.set("authToken", token, { expires: 1 });
        localStorage.setItem("adminId", mobileNo);
        alert("Login Successfully");
        navigate("/CustomerList");
        //  navigate("/Attendance");

      } else {
        console.warn("No token in response body:", body);
        alert("Login succeeded but token missing");
      }
    } else {
      console.error("Login failed. status:", res.status, "body:", body);
      alert("Login failed — check console for details");
    }
  } catch (err) {
    console.error("Fetch error:", err);
    alert("Network error — check console");
  }
};


    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5 col-xl-4 col-12">
                    <form onSubmit={handleFormSubmit}>
                        <div className="loginborder mt-5 mb-5">
                            <div className="col-md-12 p-3">
                                <div className="login text-center mb-3">
                                    <span>Login</span>
                                </div>

                                <div className="notregistered text-center mt-2 mb-4">
                                    {/* Optional for Sign-Up Link */}
                                </div>

                                {/* Mobile Number Input */}
                                <div className="mobilenum mb-3">
                                    <label htmlFor="mobileno">Mobile Number<span className='stardesign'>*</span></label> <br />
                                    <input
                                        type="tel"
                                        id="mobileno"
                                        name="mobileno"
                                        className="form-control"
                                        maxLength={10}
                                        value={mobileNo}
                                        onChange={(e) => setMobileNo(e.target.value)}
                                        onKeyPress={allowOnlyNumbers}
                                        required
                                    />
                                </div>

                                {/* Password Input */}
                                <div className="mobilenum mb-4">
                                    <label htmlFor="password">Password<span className='stardesign'>*</span></label> <br />
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        className="form-control"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="loginbutton mb-3">
                                    <button type="submit" className='btn btn-primary w-100'>
                                        Login
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
