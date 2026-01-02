// import React, { useState, useEffect } from 'react';
// import base_url from './api/Config';
// import { Circles } from 'react-loader-spinner'; // Add a spinner loader
// import { FaArrowLeft } from "react-icons/fa";
// import Modal from 'react-bootstrap/Modal';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useNavigate, useLocation } from 'react-router-dom';
// import Cookies from 'js-cookie';
// import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';  // Import icons for success/error

// const ProductTypes = () => {
//     const [products, setProducts] = useState([]);
//     const [selectedProduct, setSelectedProduct] = useState(null);
//     const [isLoading, setIsLoading] = useState(false);  // Loading state for the API calls
//     const [error, setError] = useState(null);  // To track errors
//     const [showSuccessModal, setShowSuccessModal] = useState(false);
//     const [showErrorModal, setShowErrorModal] = useState(false);
//     const [errorMessage, setErrorMessage] = useState('');

//     const token = Cookies.get('authToken');
//     const navigate = useNavigate();
//     const location = useLocation();
//     const queryParams = new URLSearchParams(location.search);
//     const applicationId = queryParams.get('applicationId');

//     useEffect(() => {
//         setIsLoading(true);
//         fetch(`${base_url}/api/product/all`, {
//             method: 'GET',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${token}`,
//             },
//         })
//             .then(response => response.json())
//             .then(data => {
//                 setIsLoading(false);
//                 setProducts(data);
//             })
//             .catch(error => {
//                 setIsLoading(false);
//                 setError('Error fetching products');
//                 console.error('Error fetching products:', error);
//             });
//     }, [token]);

//     const handleProductClick = (product) => {
//         if (!token) {
//             setErrorMessage('Session expired! Please login again.');
//             setShowErrorModal(true);
//             return;
//         }

//         // Prepare the payload
//         const payload = {
//             interestRate: product.interestRate,
//             interestRateType: product.interestRateType, // Assuming 2 = reducing
//             processFee: product.processFee,
//             otherDeduction: product.otherDeduction,
//             loanAmount: product.loanAmount,
//             tenureInDays: product.tenureInDays, // Fixed as per your request
//             repaymentType: product.repaymentType, // Monthly repayment
//             numberOfEmi: product.numberOfEmi,
//             productId: product.id,
//             productName: product.productName,
//         };

//         // Start loading while sending the request
//         setIsLoading(true);

//         fetch(`${base_url}/api/productLogic/createByApplicationId?applicationId=${applicationId}`, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${token}`,
//             },
//             body: JSON.stringify(payload),
//         })
//             .then(response => {
//                 if (response.ok) {
//                     return response.json();  // Proceed with the success path if the response is OK
//                 } else {
//                     return response.json().then(errorData => {
//                         if (errorData.message) {
//                             throw new Error(errorData.message);
//                         } else {
//                             throw new Error('An error occurred while saving the product.');
//                         }
//                     });
//                 }
//             })
//             .then(data => {
//                 setIsLoading(false);  // End loading
//                 console.log('Saved successfully:', data);
//                 setShowSuccessModal(true);  // Show the success modal
//                 setSelectedProduct(product); // Mark the selected product
//             })
//             .catch(error => {
//                 setIsLoading(false);  // End loading
//                 setErrorMessage(error.message);  // Display the error message from the API or default
//                 setShowErrorModal(true);  // Show the error modal
//                 console.error('Error saving product:', error);  // Log the error to the console
//             });
//     };


//     return (
//         <div className="container">
//             <div className="row">
//                 <div className="col-md-4"></div>
//                 <div className="col-md-4">
//                     <div className="loginborder mt-5 mb-5">
//                         <div className="row">
//                             <div className="col-md-2 col-sm-2 col-2">
//                                 <div className="backarrow text-center mt-2">
//                                     <FaArrowLeft onClick={() => navigate('/DocumentUpload')} />
//                                 </div>
//                             </div>
//                             <div className="col-md-10 col-sm-10 col-10">
//                                 <div className="productheading text-left mt-2">
//                                     <span>Select a Loan Product</span>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="row mt-4">
//                             {isLoading ? (
//                                 <div className="text-center col-12">
//                                     <Circles
//                                         height="100"
//                                         width="100"
//                                         color="green"
//                                         ariaLabel="loading"
//                                         visible={isLoading}
//                                     />
//                                 </div>
//                             ) : (
//                                 products.map((product, index) => (
//                                     <div className="col-md-3 mb-3" key={index}>
//                                         <div
//                                             className={`card p-3 text-center shadow-sm ${selectedProduct?.loanAmount === product.loanAmount ? 'bg-success text-white' : ''}`}
//                                             style={{ cursor: 'pointer' }}
//                                             onClick={() => handleProductClick(product)}
//                                         >
//                                             <h5>₹ {product.loanAmount}</h5>
//                                             <p>{product.productName}</p>
//                                         </div>
//                                     </div>
//                                 ))
//                             )}
//                         </div>

//                         {selectedProduct && (
//                             <div className="mt-4 alert alert-success">
//                                 You selected: ₹ {selectedProduct.loanAmount}
//                             </div>
//                         )}

//                         {error && (
//                             <div className="mt-4 alert alert-danger">
//                                 {error}
//                             </div>
//                         )}
//                     </div>
//                 </div>
//                 <div className="col-md-4"></div>
//             </div>

//             {/* Success Modal */}
//             {/* Success Modal */}
//             <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)} backdrop="static" keyboard={false}>
//                 <Modal.Body>
//                     <div className="text-center">
//                         <FaCheckCircle size={50} color="green" />
//                         <h4 className="mt-3">Loan Created Successfully!</h4>
//                         <p>Your loan product has been selected and saved successfully. You can now proceed to your loan list.</p>
//                     </div>
//                 </Modal.Body>
//                 <Modal.Footer>
//                     <button className="btn btn-success" onClick={() => {
//                         setShowSuccessModal(false);  // Close the modal before navigating
//                         navigate('/LoanList');  // Navigate after success modal interaction
//                     }}>
//                         Proceed
//                     </button>
//                 </Modal.Footer>
//             </Modal>


//             {/* Error Modal */}
//             <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)} backdrop="static" keyboard={false}>
//                 <Modal.Body>
//                     <div className="text-center">
//                         <FaTimesCircle size={50} color="red" />
//                         <h4 className="mt-3">Error</h4>
//                         <p>{errorMessage || "An unexpected error occurred. Please try again later."}</p>
//                     </div>
//                 </Modal.Body>
//                 <Modal.Footer>
//                     <button className="btn btn-danger" onClick={() => setShowErrorModal(false)}>
//                         Close
//                     </button>
//                 </Modal.Footer>
//             </Modal>
//         </div>
//     );
// };

// export default ProductTypes;
import React, { useState, useEffect } from 'react';
import base_url from './api/Config';
import { Circles } from 'react-loader-spinner';
import { FaArrowLeft, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';

const ProductTypes = () => {
    const [products, setProducts] = useState([]); // always an array
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const token = Cookies.get('authToken');
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const applicationId = queryParams.get('applicationId');

    useEffect(() => {
        if (!applicationId) {
            setError('Missing application ID.');
            return;
        }

        setIsLoading(true);
        fetch(`${base_url}/api/product/track?applicationId=${applicationId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        })
            .then(async (response) => {
                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(errorText || 'Failed to fetch products');
                }
                return response.json();
            })
            .then((data) => {
                setIsLoading(false);
                if (Array.isArray(data)) {
                    setProducts(data);
                } else if (data) {
                    setProducts([data]); // ✅ handle single object response
                } else {
                    setProducts([]);
                }
            })
            .catch((error) => {
                setIsLoading(false);
                setError('Error fetching products');
                console.error('Error fetching products:', error);
            });
    }, [token, applicationId]);

    const handleProductClick = (product) => {
        if (!token) {
            setErrorMessage('Session expired! Please login again.');
            setShowErrorModal(true);
            return;
        }

        const payload = {
            interestRate: product.interestRate,
            interestRateType: product.interestRateType,
            processFee: product.processFee,
            otherDeduction: product.otherDeduction,
            loanAmount: product.loanAmount,
            tenureInDays: product.tenureInDays,
            repaymentType: product.repaymentType,
            numberOfEmi: product.numberOfEmi,
            productId: product.id,
            productName: product.productName,
        };

        setIsLoading(true);

        fetch(`${base_url}/api/productLogic/createByApplicationId?applicationId=${applicationId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        })
            .then(async (response) => {
                if (!response.ok) {
                    const errData = await response.json();
                    throw new Error(errData.message || 'Error saving product.');
                }
                return response.json();
            })
            .then(() => {
                setIsLoading(false);
                setSelectedProduct(product);
                setShowSuccessModal(true);
            })
            .catch((err) => {
                setIsLoading(false);
                setErrorMessage(err.message);
                setShowErrorModal(true);
            });
    };

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="loginborder mt-5 mb-5 p-4 shadow-sm rounded bg-white">
                        <div className="d-flex align-items-center mb-3">
                            <FaArrowLeft
                                onClick={() => navigate('/DocumentUpload')}
                                style={{ cursor: 'pointer', fontSize: '20px', marginRight: '10px' }}
                            />
                            <h5 className="mt-1 mb-0">Select a Loan Product</h5>
                        </div>

                        {isLoading ? (
                            <div className="text-center mt-5">
                                <Circles height="80" width="80" color="green" ariaLabel="loading" />
                            </div>
                        ) : error ? (
                            <div className="alert alert-danger mt-4">{error}</div>
                        ) : (
                            <div className="row mt-3">
                                {products.length > 0 ? (
                                    products.map((product, index) => (
                                        <div className="col-md-6 mb-3" key={index}>
                                            <div
                                                className={`card p-3 text-center border-0 shadow-sm ${selectedProduct?.id === product.id ? 'bg-success text-white' : ''}`}
                                                style={{ cursor: 'pointer', borderRadius: '10px' }}
                                                onClick={() => handleProductClick(product)}
                                            >
                                                <h5 className="fw-bold">₹ {product.loanAmount}</h5>
                                                <p className="mb-1">{product.productName}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center mt-4">
                                        <p>No products available for this customer.</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {selectedProduct && (
                            <div className="mt-4 alert alert-success text-center">
                                You selected: ₹ {selectedProduct.loanAmount} ({selectedProduct.productName})
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ✅ Success Modal */}
            <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)} centered backdrop="static">
                <Modal.Body className="text-center">
                    <FaCheckCircle size={50} color="green" />
                    <h4 className="mt-3">Loan Created Successfully!</h4>
                    <p>Your loan product has been selected and saved successfully.</p>
                </Modal.Body>
                <Modal.Footer className="justify-content-center">
                    <button className="btn btn-success" onClick={() => { setShowSuccessModal(false); navigate('/LoanList'); }}>Proceed</button>
                </Modal.Footer>
            </Modal>

            {/* ❌ Error Modal */}
            <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)} centered backdrop="static">
                <Modal.Body className="text-center">
                    <FaTimesCircle size={50} color="red" />
                    <h4 className="mt-3">Error</h4>
                    <p>{errorMessage || "An unexpected error occurred."}</p>
                </Modal.Body>
                <Modal.Footer className="justify-content-center">
                    <button className="btn btn-danger" onClick={() => setShowErrorModal(false)}>Close</button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default ProductTypes;
