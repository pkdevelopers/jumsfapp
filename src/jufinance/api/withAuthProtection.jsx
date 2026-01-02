import React from 'react';
import { Navigate } from 'react-router-dom';

const withAuthProtection = (Component) => {
    return (props) => {
        const isAuthenticated = localStorage.getItem('authToken') || document.cookie.split("; ").find(row => row.startsWith('authToken='))?.split('=')[1];

        if (!isAuthenticated) {
            return <Navigate to="/" />;
        }

        // Optionally, you could add token validation logic here before rendering the component
        // For example, decoding a JWT to check if it's expired.

        return <Component {...props} />;
    };
};

export default withAuthProtection;