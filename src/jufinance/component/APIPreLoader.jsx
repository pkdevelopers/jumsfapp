import React, { useState, useEffect } from 'react';
import APILoader from './APILoader';

const APIPreLoader = ({ apiCallInProgress }) => {

  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    if (apiCallInProgress) {
     
      setLoading(true); 
      
      setTimeout(() => {
        setLoading(false);
      },); 
    } else {
      setLoading(false);
    }
  }, [apiCallInProgress]);

  return (
    <div>
      {loading ? (
        // Show loader while content is loading
        <APILoader showImg={loading} />
      ) : null}
    </div>
  );
};

export default APIPreLoader;
