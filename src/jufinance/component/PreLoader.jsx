import React, { useState, useEffect } from 'react';
import Loader from './Loader'; 

const PreLoader = () => {
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
   
    setTimeout(() => {
      setLoading(false); 
    },);
  }, []);

  return (
    <div>
      {loading ? (
        <Loader showImg={loading} />
      ) : null}
    </div>
  );
};

export default PreLoader;