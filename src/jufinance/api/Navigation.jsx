// import React, { useState, useEffect } from 'react';
// import { FaRegBell } from "react-icons/fa";
// import { NavLink, useNavigate } from 'react-router-dom';
// import base_url from '../config/Config';

// const Navigation = () => {
//     const navigate = useNavigate();
//     const [showMenu, setShowMenu] = useState(false);

//     // ✅ Function to get token from cookies
//     const getCookie = (name) => {
//         const cookies = document.cookie.split("; ");
//         for (let cookie of cookies) {
//             const [key, value] = cookie.split("=");
//             if (key === name) return value;
//         }
//         return null;
//     };

//     // ✅ Redirect to login if no token found after refresh
//     useEffect(() => {
//         const token = getCookie("authToken") || localStorage.getItem("authToken");
//         if (!token) {
//             navigate('/');  // ✅ Redirect to login page
//         }
//     }, [navigate]); // ✅ Runs only on component mount

//     // ✅ Toggle profile menu
//     const toggleMenu = () => {
//         setShowMenu(prev => !prev);
//     };

//     // ✅ Logout function
//     const handleLogout = async () => {
//         try {
//             console.log("Logout initiated...");

//             let token = getCookie("authToken");
//             if (!token) {
//                 console.error("No token found in cookies! Cannot log out.");
//                 return;
//             }

//             console.log("Token found, making API request...");
//             const response = await fetch(`${base_url}/api1/admin/logout`, {
//                 method: "POST",
//                 headers: {
//                     "Authorization": `Bearer ${token}`,
//                     "Content-Type": "application/json",
//                 },
//                 credentials: "include",
//             });

//             if (response.ok) {
//                 console.log("Logout successful!");

//                 // ✅ Clear localStorage & sessionStorage
//                 localStorage.clear();
//                 sessionStorage.clear();

//                 // ✅ Remove authToken from cookies
//                 document.cookie = "authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

//                 setShowMenu(false);
//                 navigate('/');
//             } else {
//                 console.error("Logout failed!", await response.text());
//             }
//         } catch (error) {
//             console.error("Error during logout:", error);
//         }
//     };

//     return (
//         <div className='loginbackground'>
//             <div className="container-fluid">
//                 <div className="row align-items-center">
//                     {/* Logo */}
//                     <div className="col-md-3">
//                         <div className='logosc text-justify'>
//                             <NavLink to="/">
//                                 <img src="../assets/images/logo.png" alt="Logo" width={150} height={60} />
//                             </NavLink>
//                         </div>
//                     </div>

//                     {/* Company Name */}
//                     <div className="col-md-6 text-center">
//                         <h4>JUMSF</h4>
//                     </div>

//                     {/* User Profile Section */}
//                     <div className="col-md-3 text-center">
//                         <div className='userid'>
//                             <span className='usericon'><FaRegBell /></span>
//                             <span>
//                                 <img src="../assets/images/user.png" alt="User" width={50} height={50} onClick={toggleMenu} />
//                             </span>
//                             <span className='super' onClick={toggleMenu}>
//                                 Super Admin <span className='addd'>Administrator</span>
//                             </span>

//                             {showMenu && (
//                                 <div className='profile-menu'>
//                                     <button className='menu-item' onClick={handleLogout}>Logout</button>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Navigation;
