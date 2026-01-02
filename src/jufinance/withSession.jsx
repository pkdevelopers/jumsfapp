    // withSession.js
import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';

const withSession = (WrappedComponent) => {
    const WithSession = (props) => {
        const [isAuthenticated, setIsAuthenticated] = useState(false);

        // Function to check if the user is authenticated
        const checkAuth = () => {
            // Implement your authentication logic here
            // For example, check if the user is logged in or has a valid session
            return isAuthenticated;
        };

        // If user is not authenticated, redirect to login page
        if (!checkAuth()) {
            return <Navigate to="/login" />;
        }

        // If user is authenticated, render the wrapped component
        return <WrappedComponent setIsAuthenticated={setIsAuthenticated} {...props} />;
    };

    return WithSession;
};

export default withSession;
